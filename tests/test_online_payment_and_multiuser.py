"""End-to-end tests for Savitha Canteen online payment verification, SMS/WhatsApp OTP, and multi-user isolation."""

import base64
import hashlib
import hmac
import json
import os
import re
import sqlite3
import tempfile
import unittest
import urllib.parse
from unittest.mock import patch

import backend.app as bapp


class _FakeHttpResponse:
    def __init__(self, body="{}"):
        self._body = body.encode("utf-8")
        self.status = 200

    def read(self):
        return self._body

    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False


class OnlinePaymentAndMultiUserTests(unittest.TestCase):
    def setUp(self):
        self._orig_db_path = bapp.DB_PATH
        self._tmp_dir = tempfile.TemporaryDirectory()
        bapp.DB_PATH = os.path.join(self._tmp_dir.name, "test_canteen.db")
        bapp.init_db()
        self.client = bapp.app.test_client()

    def tearDown(self):
        bapp.DB_PATH = self._orig_db_path
        self._tmp_dir.cleanup()

    def _register_student(self, name, phone, password):
        res = self.client.post("/api/auth/register", json={
            "name": name,
            "phone": phone,
            "year": "Sem 6",
            "password": password,
        })
        self.assertEqual(res.status_code, 201, res.get_json())
        return res.get_json()["user"]

    def test_unconfigured_gateway_never_fakes_payment_or_otp(self):
        self._register_student("Test Student", "9800011223", "pass1234")
        with patch.dict(os.environ, {}, clear=True):
            cfg = self.client.get("/api/razorpay/config").get_json()
            self.assertEqual(cfg["mode"], "unconfigured")
            self.assertFalse(cfg["configured"])
            self.assertFalse(cfg["sms_gateway_configured"])

            sbx = self.client.post("/api/razorpay/sandbox-complete", json={"order_id": "ord_fake"})
            self.assertEqual(sbx.status_code, 403)

            cr = self.client.post("/api/razorpay/create-order", json={
                "userId": "usr_9800011223",
                "username": "9800011223",
                "customerName": "Test Student",
                "customerPhone": "9800011223",
                "items": [{"id": "masala_dosa", "name": "Masala Dosa", "qty": 1, "price": 80}],
            })
            self.assertEqual(cr.status_code, 201, cr.get_json())
            order_id = cr.get_json()["order_id"]

            chk = self.client.post("/api/payments/check-and-send-otp", json={"order_id": order_id})
            self.assertEqual(chk.status_code, 503)

            confirm = self.client.post("/api/payments/confirm-otp", json={"order_id": order_id, "otp": "1234"})
            self.assertEqual(confirm.status_code, 503)

    def test_phonepe_qr_autopoll_whatsapp_otp_and_user_isolation(self):
        user_a = self._register_student("User Alpha", "9800044556", "alpha123")
        user_b = self._register_student("User Beta", "9800077889", "beta123")

        sent_messages = []
        payment_state = {"paid": False}

        def fake_pp(method, endpoint, payload, salt, idx, base_url):
            if method == "POST" and endpoint == "/pg/v1/pay":
                return {
                    "success": True,
                    "data": {
                        "instrumentResponse": {
                            "qrData": f"upi://pay?pa=SAVITHA@ybl&pn=Savitha&am=80.00&tr={payload['merchantTransactionId']}"
                        }
                    },
                }
            tx = endpoint.rsplit("/", 1)[-1]
            if payment_state["paid"]:
                return {
                    "success": True,
                    "code": "PAYMENT_SUCCESS",
                    "data": {
                        "merchantTransactionId": tx,
                        "transactionId": f"T_PP_{tx}",
                        "amount": 8000,
                        "state": "COMPLETED",
                    },
                }
            return {"success": False, "code": "PAYMENT_PENDING", "data": {"state": "PENDING"}}

        def fake_urlopen(req, timeout=10):
            body = (req.data or b"").decode("utf-8", errors="ignore")
            sent_messages.append((getattr(req, "full_url", ""), body))
            return _FakeHttpResponse("{}")

        env_pp_wa = {
            "PHONEPE_MERCHANT_ID": "PGTESTPAYUAT",
            "PHONEPE_SALT_KEY": "pp_test_salt_key",
            "PHONEPE_SALT_INDEX": "1",
            "TWILIO_ACCOUNT_SID": "AC_TEST_123",
            "TWILIO_AUTH_TOKEN": "TOK_TEST_456",
            "TWILIO_WHATSAPP_FROM": "whatsapp:+14155238886",
        }

        with patch.dict(os.environ, env_pp_wa, clear=True), \
             patch.object(bapp, "_phonepe_api_request", side_effect=fake_pp), \
             patch.object(bapp.urllib.request, "urlopen", side_effect=fake_urlopen):
            cr = self.client.post("/api/razorpay/create-order", json={
                "userId": user_a["id"],
                "username": user_a["username"],
                "customerName": user_a["name"],
                "customerPhone": user_a["phone"],
                "items": [{"id": "masala_dosa", "name": "Masala Dosa", "qty": 1, "price": 999}],  # tampered price must be ignored
            })
            self.assertEqual(cr.status_code, 201, cr.get_json())
            cr_j = cr.get_json()
            self.assertEqual(cr_j["checkout_mode"], "phonepe")
            self.assertEqual(cr_j["total"], 80)  # authoritative server-side menu price
            self.assertTrue(cr_j["qr_data"].startswith("upi://pay?"))
            order_id = cr_j["order_id"]

            # Before payment clears, auto_poll returns 402 and sends zero OTPs
            pre_poll = self.client.post("/api/payments/check-and-send-otp", json={"order_id": order_id, "auto_poll": True})
            self.assertEqual(pre_poll.status_code, 402)
            self.assertEqual(len(sent_messages), 0)

            # Payment completes on PhonePe -> next poll verifies & sends WhatsApp OTP
            payment_state["paid"] = True
            poll_ok = self.client.post("/api/payments/check-and-send-otp", json={"order_id": order_id, "auto_poll": True})
            self.assertEqual(poll_ok.status_code, 200, poll_ok.get_json())
            poll_j = poll_ok.get_json()
            self.assertEqual(poll_j["status"], "otp_sent")
            self.assertTrue(poll_j["gateway_verified"])
            self.assertEqual(len(sent_messages), 1)

            qs = urllib.parse.parse_qs(sent_messages[-1][1])
            otp_code = re.search(r"\b(\d{4})\b", qs["Body"][0]).group(1)
            self.assertNotIn(otp_code, str(poll_j))

            # Subsequent poll does NOT resend duplicate message
            poll_repeat = self.client.post("/api/payments/check-and-send-otp", json={"order_id": order_id, "auto_poll": True})
            self.assertEqual(poll_repeat.status_code, 200)
            self.assertTrue(poll_repeat.get_json()["already_dispatched"])
            self.assertEqual(len(sent_messages), 1)

            # Wrong OTP rejected
            wrong = "0000" if otp_code != "0000" else "9999"
            bad_otp = self.client.post("/api/payments/confirm-otp", json={"order_id": order_id, "otp": wrong})
            self.assertEqual(bad_otp.status_code, 400)
            self.assertIn("Invalid OTP. Please try again.", bad_otp.get_json()["error"])

            # Valid OTP confirms payment and issues Pickup Token
            ok = self.client.post("/api/payments/confirm-otp", json={"order_id": order_id, "otp": otp_code})
            self.assertEqual(ok.status_code, 200, ok.get_json())
            ok_j = ok.get_json()
            self.assertTrue(ok_j["verified"])
            self.assertEqual(ok_j["payment_status"], "PAID")
            self.assertEqual(ok_j["order_status"], "CONFIRMED")
            self.assertTrue(ok_j["order"]["token"].startswith("#"))

            # OTP reuse blocked
            reuse = self.client.post("/api/payments/confirm-otp", json={"order_id": order_id, "otp": otp_code})
            self.assertEqual(reuse.status_code, 409)

            # Order visible ONLY to User Alpha, not User Beta
            orders_a = self.client.get(f"/api/orders?user_id={user_a['id']}&phone={user_a['phone']}").get_json()["orders"]
            orders_b = self.client.get(f"/api/orders?user_id={user_b['id']}&phone={user_b['phone']}").get_json()["orders"]
            self.assertEqual(len(orders_a), 1)
            self.assertEqual(len(orders_b), 0)

    def test_razorpay_qr_webhook_expiry_cooldown_and_lockout(self):
        user = self._register_student("Razor Student", "9800099112", "rzp1234")
        sent_sms = []

        def fake_rzp(method, path, payload, kid, ksec):
            if method == "POST" and path == "/orders":
                return {"id": "order_rzp_t01"}
            if method == "POST" and path == "/payments/qr_codes":
                return {"id": "qr_rzp_t01", "image_url": "https://rzp.io/i/qr_rzp_t01.png"}
            return {"items": []}

        def fake_sms_urlopen(req, timeout=10):
            sent_sms.append(json.loads((req.data or b"{}").decode("utf-8")))
            return _FakeHttpResponse(json.dumps({"return": True}))

        env_rzp = {
            "RAZORPAY_KEY_ID": "rzp_test_abc",
            "RAZORPAY_KEY_SECRET": "rzp_sec_xyz",
            "RAZORPAY_WEBHOOK_SECRET": "wh_sec_test",
            "FAST2SMS_API_KEY": "fast2sms_test_key",
        }

        with patch.dict(os.environ, env_rzp, clear=True), \
             patch.object(bapp, "_razorpay_api_request", side_effect=fake_rzp), \
             patch.object(bapp.urllib.request, "urlopen", side_effect=fake_sms_urlopen):
            cr = self.client.post("/api/razorpay/create-order", json={
                "userId": user["id"],
                "username": user["username"],
                "customerName": user["name"],
                "customerPhone": user["phone"],
                "items": [{"id": "veg_biryani", "name": "Veg Biryani", "qty": 1, "price": 110}],
            })
            self.assertEqual(cr.status_code, 201)
            order_id = cr.get_json()["order_id"]

            # Tampered signature rejected
            bad_sig = self.client.post("/api/razorpay/verify", json={
                "order_id": order_id,
                "razorpay_order_id": "order_rzp_t01",
                "razorpay_payment_id": "pay_tamper",
                "razorpay_signature": "0000",
            })
            self.assertEqual(bad_sig.status_code, 400)

            # Signed qr_code.credited webhook marks gateway_verified & sends SMS OTP
            wh_body = json.dumps({
                "event": "qr_code.credited",
                "payload": {
                    "qr_code": {"entity": {"id": "qr_rzp_t01", "notes": {"order_id": order_id}}},
                    "payment": {"entity": {"id": "pay_qr_ok_1", "amount": 11000, "method": "upi", "notes": {"order_id": order_id}}},
                },
            }).encode("utf-8")
            wh_sig = hmac.new(b"wh_sec_test", wh_body, hashlib.sha256).hexdigest()
            wh_res = self.client.post("/api/razorpay/webhook", data=wh_body, headers={"X-Razorpay-Signature": wh_sig}, content_type="application/json")
            self.assertEqual(wh_res.status_code, 200)
            self.assertEqual(len(sent_sms), 1)
            otp = re.search(r"\b(\d{4})\b", sent_sms[-1]["message"]).group(1)

            # 30s cooldown on immediate resend
            cd = self.client.post(f"/api/orders/{order_id}/resend-otp", json={})
            self.assertEqual(cd.status_code, 429)
            self.assertEqual(cd.get_json()["code"], "OTP_COOLDOWN")

            # Simulated expiry (> 5 mins) returns 410
            conn = sqlite3.connect(bapp.DB_PATH)
            conn.execute("UPDATE live_orders SET otp_expires_at = 1000 WHERE id=?", (order_id,))
            conn.commit()
            conn.close()
            exp = self.client.post("/api/payments/confirm-otp", json={"order_id": order_id, "otp": otp})
            self.assertEqual(exp.status_code, 410)

            # Max 3 resends then 429 limit
            for _ in range(3):
                conn = sqlite3.connect(bapp.DB_PATH)
                conn.execute("UPDATE live_orders SET otp_last_sent_at = 1000 WHERE id=?", (order_id,))
                conn.commit()
                conn.close()
                rs = self.client.post(f"/api/orders/{order_id}/resend-otp", json={})
                self.assertEqual(rs.status_code, 200)
                otp = re.search(r"\b(\d{4})\b", sent_sms[-1]["message"]).group(1)

            conn = sqlite3.connect(bapp.DB_PATH)
            conn.execute("UPDATE live_orders SET otp_last_sent_at = 1000 WHERE id=?", (order_id,))
            conn.commit()
            conn.close()
            lim = self.client.post(f"/api/orders/{order_id}/resend-otp", json={})
            self.assertEqual(lim.status_code, 429)
            self.assertEqual(lim.get_json()["code"], "OTP_RESEND_LIMIT")

            # 5 invalid attempts lock out the 6th call
            for _ in range(5):
                wrong = "1111" if otp != "1111" else "2222"
                r = self.client.post("/api/payments/confirm-otp", json={"order_id": order_id, "otp": wrong})
                self.assertEqual(r.status_code, 400)
            locked = self.client.post("/api/payments/confirm-otp", json={"order_id": order_id, "otp": otp})
            self.assertEqual(locked.status_code, 429)
            self.assertEqual(locked.get_json()["code"], "OTP_ATTEMPTS_EXCEEDED")

    def test_staff_live_orders_feed_shows_all_student_orders_and_excludes_unpaid(self):
        user_a = self._register_student("Riya Test", "9811100221", "riya123")
        user_b = self._register_student("Arjun Test", "9811100222", "arjun123")

        # 1. Student A places Pay at Counter order
        res_a = self.client.post("/api/orders", json={
            "id": "ord_live_test_a",
            "token": "#A-41",
            "userId": user_a["id"],
            "username": user_a["username"],
            "customer": user_a["name"],
            "customerPhone": user_a["phone"],
            "items": [{"dishId": "masala_dosa", "name": "Masala Dosa", "qty": 1, "price": 80}],
            "total": 80,
            "paymentMethod": "Pay at Counter",
            "paymentStatus": "Pay at Counter",
            "status": "Cooking",
            "timestamp": 1796905000001,
        })
        self.assertEqual(res_a.status_code, 201)

        # 2. Student B places Meal Credit order
        res_b = self.client.post("/api/orders", json={
            "id": "ord_live_test_b",
            "token": "#B-42",
            "userId": user_b["id"],
            "username": user_b["username"],
            "customer": user_b["name"],
            "customerPhone": user_b["phone"],
            "items": [{"dishId": "veg_biryani", "name": "Veg Biryani", "qty": 1, "price": 110}],
            "total": 110,
            "paymentMethod": "Meal Credit",
            "paymentStatus": "PAID",
            "status": "Cooking",
            "timestamp": 1796905000002,
        })
        self.assertEqual(res_b.status_code, 201)

        # 3. Unpaid online PAYMENT_PENDING order must stay hidden from Kitchen Staff feed
        with patch.dict(os.environ, {}, clear=True):
            res_pending = self.client.post("/api/razorpay/create-order", json={
                "userId": user_a["id"],
                "username": user_a["username"],
                "customerName": user_a["name"],
                "customerPhone": user_a["phone"],
                "items": [{"id": "masala_dosa", "name": "Masala Dosa", "qty": 1, "price": 80}],
            })
            self.assertEqual(res_pending.status_code, 201)
            pending_id = res_pending.get_json()["order_id"]

        # Staff GET /api/orders returns ALL confirmed/cooking orders from ALL students, newest first
        staff_orders = self.client.get("/api/orders").get_json()["orders"]
        staff_ids = [o["id"] for o in staff_orders]
        self.assertEqual(staff_ids, ["ord_live_test_b", "ord_live_test_a"])
        self.assertNotIn(pending_id, staff_ids)

    def test_live_order_ready_and_scoped_clear_endpoints(self):
        user_a = self._register_student("Kiran Test", "9811100331", "kiran123")
        for oid, tok in [("ord_scope_1", "#A-11"), ("ord_scope_2", "#B-22")]:
            res = self.client.post("/api/orders", json={
                "id": oid,
                "token": tok,
                "userId": user_a["id"],
                "username": user_a["username"],
                "customer": user_a["name"],
                "customerPhone": user_a["phone"],
                "items": [{"dishId": "masala_dosa", "name": "Masala Dosa", "qty": 1, "price": 80}],
                "total": 80,
                "paymentMethod": "Pay at Counter",
                "paymentStatus": "Pay at Counter",
                "status": "Cooking",
                "timestamp": 1796906000001,
            })
            self.assertEqual(res.status_code, 201)

        # Empty POST body to /ready must succeed (200) and mark Ready
        r_ready = self.client.post("/api/orders/ord_scope_1/ready")
        self.assertEqual(r_ready.status_code, 200)
        self.assertEqual(r_ready.get_json()["new_status"], "Ready")

        # Scoped clear on "ready" must clear ONLY ord_scope_1 and leave ord_scope_2 Cooking
        r_clear_ready = self.client.post("/api/orders/clear", json={"scope": "ready"})
        self.assertEqual(r_clear_ready.status_code, 200)
        self.assertEqual(r_clear_ready.get_json()["cleared"], 1)

        orders_map = {o["id"]: o["status"] for o in self.client.get("/api/orders").get_json()["orders"]}
        self.assertEqual(orders_map["ord_scope_1"], "Cleared")
        self.assertEqual(orders_map["ord_scope_2"], "Cooking")

        # Empty-body clear defaults to scope="all" and clears remaining Cooking order
        r_clear_all = self.client.post("/api/orders/clear")
        self.assertEqual(r_clear_all.status_code, 200)
        self.assertEqual(r_clear_all.get_json()["cleared"], 1)
        orders_map2 = {o["id"]: o["status"] for o in self.client.get("/api/orders").get_json()["orders"]}
        self.assertEqual(orders_map2["ord_scope_2"], "Cleared")


if __name__ == "__main__":
    unittest.main()
