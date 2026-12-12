"""
Flask REST API for AI Canteen Food Demand Prediction.
Provides endpoints for demand prediction, analytics, prediction history, and health status.
"""
import os
import sys
import json
import hmac
import hashlib
import base64
import secrets
import shutil
import sqlite3
import urllib.parse
import urllib.request
import urllib.error
import joblib
import pandas as pd
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

# Add root directory to sys.path
BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.append(BASE_DIR)

def _load_local_env():
    """Load optional .env key=value pairs into os.environ without overriding existing env vars."""
    env_path = os.path.join(BASE_DIR, ".env")
    if not os.path.exists(env_path):
        return
    try:
        with open(env_path, "r", encoding="utf-8") as fh:
            for raw_line in fh:
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                k = k.strip()
                v = v.strip().strip('"').strip("'")
                if k and k not in os.environ:
                    os.environ[k] = v
    except Exception:
        pass

_load_local_env()

app = Flask(__name__, static_folder=os.path.join(BASE_DIR, "frontend"))
CORS(app)  # Enable CORS for all routes

SEED_DB_PATH = os.path.join(BASE_DIR, "backend", "history.db")
if os.environ.get("VERCEL"):
    DB_PATH = os.path.join("/tmp", "history.db")
elif os.environ.get("SAVITHA_DB_PATH"):
    DB_PATH = os.environ["SAVITHA_DB_PATH"]
else:
    _local_data_root = os.environ.get("LOCALAPPDATA") or os.path.join(os.path.expanduser("~"), ".savitha_canteen")
    _runtime_dir = os.path.join(_local_data_root, "SavithaCanteen")
    os.makedirs(_runtime_dir, exist_ok=True)
    DB_PATH = os.path.join(_runtime_dir, "history.db")
    # Preserve any existing orders/users/feedback from the repo DB without triggering Live Server reloads
    if not os.path.exists(DB_PATH) and os.path.exists(SEED_DB_PATH):
        try:
            shutil.copy2(SEED_DB_PATH, DB_PATH)
        except Exception:
            pass
MODEL_DIR = os.path.join(BASE_DIR, "ml", "models", "saved")
METRICS_PATH = os.path.join(MODEL_DIR, "model_metrics.json")
DATASET_PATH = os.path.join(BASE_DIR, "ml", "data", "canteen_demand_dataset.csv")

# Load models and preprocessors globally
try:
    preprocessor = joblib.load(os.path.join(MODEL_DIR, "preprocessor.pkl"))
    best_model = joblib.load(os.path.join(MODEL_DIR, "best_model.pkl"))
    print("Pre-trained Random Forest model and preprocessor loaded successfully.")
except Exception as e:
    preprocessor = None
    best_model = None
    print(f"Warning: Model not loaded directly ({e}). API will attempt fallback or training.")

# Initialize SQLite database for prediction history
def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS prediction_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT,
            target_date TEXT,
            day_of_week TEXT,
            food_item TEXT,
            weather TEXT,
            is_holiday INTEGER,
            special_event TEXT,
            previous_day_sales INTEGER,
            previous_week_sales INTEGER,
            predicted_quantity INTEGER,
            recommended_portions INTEGER,
            notes TEXT
        )
    ''')
    # Check if empty, insert default seed predictions
    cursor.execute("SELECT COUNT(*) FROM prediction_history")
    count = cursor.fetchone()[0]
    if count == 0:
        seed_data = [
            (datetime.now().strftime("%Y-%m-%d %H:%M:%S"), "2026-09-08", "Tuesday", "Veg Biryani", "Sunny", 0, "None", 142, 138, 145, 155, "Normal weekday demand"),
            (datetime.now().strftime("%Y-%m-%d %H:%M:%S"), "2026-09-08", "Tuesday", "Chicken Biryani", "Sunny", 0, "None", 178, 175, 182, 192, "High demand item"),
            (datetime.now().strftime("%Y-%m-%d %H:%M:%S"), "2026-09-09", "Wednesday", "Samosa & Chai", "Rainy", 0, "None", 220, 215, 275, 290, "Rain surge expected"),
            (datetime.now().strftime("%Y-%m-%d %H:%M:%S"), "2026-09-12", "Saturday", "Chole Bhature", "Sunny", 1, "Sports Meet", 130, 125, 168, 178, "Sports event peak")
        ]
        cursor.executemany('''
            INSERT INTO prediction_history (
                timestamp, target_date, day_of_week, food_item, weather,
                is_holiday, special_event, previous_day_sales, previous_week_sales,
                predicted_quantity, recommended_portions, notes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', seed_data)

    # Initialize live orders table for Kitchen Staff & Student synchronization
    # Initialize users table for user-specific authentication and data isolation
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            username TEXT UNIQUE,
            password TEXT,
            name TEXT,
            year TEXT,
            phone TEXT,
            role TEXT,
            created_at TEXT
        )
    ''')
    # Seed default user accounts if empty
    cursor.execute("SELECT COUNT(*) FROM users")
    if cursor.fetchone()[0] == 0:
        default_users = [
            ("usr_srinath", "SAV101", "pass123", "Srinath Kumar", "3rd Year CSE", "9876543210", "student", "2026-09-01"),
            ("usr_divya", "SAV102", "pass123", "Divya Krishnan", "Final Year IT", "9876543211", "student", "2026-09-01"),
            ("usr_aarav", "SAV103", "pass123", "Aarav Menon", "2nd Year ECE", "9876543212", "student", "2026-09-01"),
            ("usr_staff", "staff", "savi123", "Kitchen Staff", "Campus Dining", "9876543200", "worker", "2026-09-01")
        ]
        cursor.executemany('''
            INSERT INTO users (id, username, password, name, year, phone, role, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', default_users)

    cursor.execute('''
        CREATE TABLE IF NOT EXISTS live_orders (
            id TEXT PRIMARY KEY,
            token TEXT,
            customer_name TEXT,
            customer_year TEXT,
            customer_phone TEXT,
            items TEXT,
            total INTEGER,
            time TEXT,
            status TEXT,
            timestamp INTEGER
        )
    ''')
    # No dummy seed orders: table starts clean for real customer orders

    # Initialize feedback table for student and faculty reviews
    # Initialize inventory table for tracking ingredient & prepared stock
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS inventory (
            dish_id TEXT PRIMARY KEY,
            dish_name TEXT,
            category TEXT,
            price INTEGER,
            stock INTEGER,
            threshold INTEGER,
            status TEXT,
            last_updated TEXT
        )
    ''')

    # Add user_id, username, arrival_time, arrival_minutes, and extended POS/wallet columns to live_orders if not present
    for col_def in [
        "user_id TEXT",
        "username TEXT",
        "arrival_time TEXT",
        "arrival_minutes INTEGER",
        "payment_method TEXT",
        "payment_status TEXT",
        "counter_no TEXT",
        "block_name TEXT",
        "order_source TEXT",
        "dish_ratings TEXT",
        "payment_channel TEXT",
        "upi_ref TEXT",
        "razorpay_order_id TEXT",
        "razorpay_payment_id TEXT",
        "razorpay_signature TEXT",
        "verified_at TEXT",
        "idempotency_key TEXT",
        "payment_otp TEXT",
        "otp_hash TEXT",
        "otp_expires_at INTEGER DEFAULT 0",
        "otp_resend_count INTEGER DEFAULT 0",
        "otp_last_sent_at INTEGER DEFAULT 0",
        "otp_attempts INTEGER DEFAULT 0",
        "otp_delivery_status TEXT",
        "otp_delivery_channel TEXT",
        "otp_verified_at TEXT",
        "gateway_verified INTEGER DEFAULT 0",
        "otp_used INTEGER DEFAULT 0",
        "gateway_provider TEXT",
        "gateway_qr_id TEXT",
        "gateway_qr_data TEXT"
    ]:
        try:
            cursor.execute(f"ALTER TABLE live_orders ADD COLUMN {col_def}")
        except Exception:
            pass

    # Add wallet columns to users table if not present
    for col_def in [
        "wallet_balance INTEGER DEFAULT 1240",
        "wallet_valid_until TEXT DEFAULT '2026-12-31'",
        "meal_subsidy_tier TEXT DEFAULT 'Campus Meal Plan'"
    ]:
        try:
            cursor.execute(f"ALTER TABLE users ADD COLUMN {col_def}")
        except Exception:
            pass

    # Wallet transactions ledger
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS wallet_transactions (
            id TEXT PRIMARY KEY,
            user_id TEXT,
            tx_type TEXT,
            amount INTEGER,
            description TEXT,
            token TEXT,
            date TEXT,
            timestamp INTEGER
        )
    ''')

    # Centralized Raw Material Store Inventory
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS raw_inventory (
            id TEXT PRIMARY KEY,
            name TEXT,
            unit TEXT,
            stock REAL,
            min_threshold REAL,
            cost_per_unit REAL,
            last_updated TEXT
        )
    ''')
    cursor.execute("SELECT COUNT(*) FROM raw_inventory")
    if cursor.fetchone()[0] == 0:
        seed_raw = [
            ("raw_rice", "Basmati & Sona Masoori Rice", "kg", 85.0, 25.0, 68.0, "Today"),
            ("raw_chicken", "Fresh Dressed Chicken", "kg", 28.0, 10.0, 220.0, "Today"),
            ("raw_paneer", "Fresh Malai Paneer", "kg", 14.0, 5.0, 340.0, "Today"),
            ("raw_oil", "Refined Sunflower Oil", "L", 32.0, 12.0, 145.0, "Today"),
            ("raw_batter", "Dosa & Idli Fermented Batter", "L", 40.0, 15.0, 65.0, "Today"),
            ("raw_potato", "Potatoes & Fresh Onions", "kg", 50.0, 15.0, 36.0, "Today"),
            ("raw_milk", "Full-Cream Dairy Milk", "L", 36.0, 12.0, 58.0, "Today"),
            ("raw_flour", "Wheat Atta & Besan Flour", "kg", 45.0, 12.0, 52.0, "Today"),
            ("raw_cheese", "Mozzarella & Cheddar Cheese", "kg", 9.0, 3.0, 420.0, "Today"),
            ("raw_spices", "Biryani Masala & Whole Spices", "kg", 12.0, 4.0, 480.0, "Today")
        ]
        cursor.executemany('''
            INSERT INTO raw_inventory (id, name, unit, stock, min_threshold, cost_per_unit, last_updated)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', seed_raw)

    # Daily FSSAI & Kitchen Digital Checklist
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS daily_checklist (
            id TEXT PRIMARY KEY,
            date_key TEXT,
            task_text TEXT,
            shift TEXT,
            completed INTEGER DEFAULT 0,
            completed_by TEXT,
            completed_at TEXT
        )
    ''')

    # Smart Staff Shift Attendance
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS staff_attendance (
            id TEXT PRIMARY KEY,
            date_key TEXT,
            staff_name TEXT,
            role_title TEXT,
            status TEXT,
            check_in_time TEXT,
            check_out_time TEXT
        )
    ''')

    # Immutable Staff Check-In / Check-Out Event History
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS staff_attendance_history (
            log_id TEXT PRIMARY KEY,
            staff_id TEXT NOT NULL,
            date_key TEXT NOT NULL,
            staff_name TEXT NOT NULL,
            role_title TEXT NOT NULL,
            shift TEXT DEFAULT '',
            action TEXT NOT NULL,
            event_time TEXT NOT NULL,
            check_in_time TEXT DEFAULT '',
            check_out_time TEXT DEFAULT '',
            duration TEXT DEFAULT '',
            created_at TEXT NOT NULL,
            timestamp INTEGER NOT NULL
        )
    ''')

    # Dining Hall Facility & Maintenance Issues
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS facility_issues (
            id TEXT PRIMARY KEY,
            area TEXT,
            issue TEXT,
            priority TEXT,
            status TEXT,
            reported_at TEXT,
            timestamp INTEGER
        )
    ''')

    cursor.execute('''
        CREATE TABLE IF NOT EXISTS custom_dishes (
            id TEXT PRIMARY KEY,
            data TEXT,
            deleted INTEGER DEFAULT 0,
            updated_at TEXT
        )
    ''')

    cursor.execute('''
        CREATE TABLE IF NOT EXISTS site_settings (
            key TEXT PRIMARY KEY,
            value TEXT
        )
    ''')

    # Verified Razorpay payment ledger (prevents duplicate payment processing & replay)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS verified_payments (
            razorpay_payment_id TEXT PRIMARY KEY,
            razorpay_order_id TEXT UNIQUE NOT NULL,
            order_id TEXT NOT NULL,
            amount_paise INTEGER NOT NULL,
            currency TEXT DEFAULT 'INR',
            payment_status TEXT NOT NULL,
            verified_via TEXT NOT NULL,
            signature TEXT DEFAULT '',
            payload_json TEXT DEFAULT '{}',
            created_at TEXT NOT NULL,
            timestamp INTEGER NOT NULL
        )
    ''')

    cursor.execute('''
        CREATE TABLE IF NOT EXISTS feedback (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            year TEXT,
            sem TEXT,
            rating INTEGER,
            category TEXT,
            comment TEXT,
            date TEXT,
            timestamp INTEGER
        )
    ''')
    try:
        cursor.execute("ALTER TABLE feedback ADD COLUMN sem TEXT")
    except Exception:
        pass

    cursor.execute("SELECT COUNT(*) FROM feedback")
    feedback_count = cursor.fetchone()[0]
    seed_feedback = [
        (
            "Sneha Reddy",
            "Sem 4 • ECE",
            "Sem 4 • ECE",
            5,
            "Website Experience",
            "Brilliant website! The zero-wait token system saves so much time between lectures. Kudos to developers Parinitha.S & Pranathi Kurpad for creating this!",
            "2026-09-24",
            int(datetime.now().timestamp() * 1000) - 3600000
        ),
        (
            "Divya Krishnan",
            "Sem 8 • Final Year IT",
            "Sem 8 • Final Year IT",
            4,
            "Website UI",
            "Very clean, modern, and fast website! Ordering food takes under 15 seconds. The real-time token tracking makes lunchtime so convenient.",
            "2026-09-24",
            int(datetime.now().timestamp() * 1000) - 7200000
        ),
        (
            "Aarav Menon",
            "Sem 6 • 3rd Year CSE",
            "Sem 6 • 3rd Year CSE",
            5,
            "Food Quality",
            "The Veg Biryani and Paneer Thali taste authentic and fresh. Hot food right when token is called at the counter!",
            "2026-09-23",
            int(datetime.now().timestamp() * 1000) - 86400000
        ),
        (
            "Karthik Raj",
            "Sem 8 • Mech",
            "Sem 8 • Mech",
            5,
            "Service Speed",
            "Zero-wait pickup is lightning fast! The AI portions ensure popular items do not run out during peak rush hours.",
            "2026-09-23",
            int(datetime.now().timestamp() * 1000) - 90000000
        ),
        (
            "Rithanya S",
            "Sem 4 • AI & DS",
            "Sem 4 • AI & DS",
            4,
            "AI & Innovation",
            "Love how the AI demand predictor keeps meals hot and fresh with zero food wastage. Beautiful responsive mobile design!",
            "2026-09-22",
            int(datetime.now().timestamp() * 1000) - 172800000
        ),
        (
            "Manoj Kumar",
            "Sem 6 • EEE",
            "Sem 6 • EEE",
            5,
            "Website Experience",
            "Best cafeteria platform! I order directly from the lecture hall, walk in, show my token, and grab my fresh lunch without lines.",
            "2026-09-22",
            int(datetime.now().timestamp() * 1000) - 180000000
        ),
        (
            "Pooja Patel",
            "Sem 2 • 1st Year Civil",
            "Sem 2 • 1st Year Civil",
            4,
            "Service Speed",
            "Super easy to use even for freshers. The instant token notification and live kitchen status are fantastic.",
            "2026-09-21",
            int(datetime.now().timestamp() * 1000) - 250000000
        ),
        (
            "Prof. Sanjay Verma",
            "Faculty • CSE Dept",
            "Faculty • CSE Dept",
            5,
            "Website Experience",
            "Outstanding work by Parinitha.S and Pranathi Kurpad. Modernizes campus dining, streamlines cafeteria operations, and eliminates crowded counter queues.",
            "2026-09-20",
            int(datetime.now().timestamp() * 1000) - 340000000
        )
    ]
    if feedback_count == 0:
        cursor.executemany('''
            INSERT INTO feedback (
                name, year, sem, rating, category, comment, date, timestamp
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', seed_feedback)
    else:
        # Ensure existing seed records have clean names and semesters populated
        cursor.execute("UPDATE feedback SET sem = year WHERE sem IS NULL OR sem = ''")
        cursor.execute("UPDATE feedback SET year = 'Sem 4 • ECE', sem = 'Sem 4 • ECE' WHERE name = 'Sneha Reddy'")
        cursor.execute("UPDATE feedback SET year = 'Sem 8 • Final Year IT', sem = 'Sem 8 • Final Year IT' WHERE name = 'Divya Krishnan'")
        cursor.execute("UPDATE feedback SET year = 'Sem 6 • 3rd Year CSE', sem = 'Sem 6 • 3rd Year CSE' WHERE name = 'Aarav Menon'")
        cursor.execute("UPDATE feedback SET year = 'Sem 8 • Mech', sem = 'Sem 8 • Mech' WHERE name = 'Karthik Raj'")
        cursor.execute("UPDATE feedback SET year = 'Sem 4 • AI & DS', sem = 'Sem 4 • AI & DS' WHERE name = 'Rithanya S'")
        cursor.execute("UPDATE feedback SET year = 'Sem 6 • EEE', sem = 'Sem 6 • EEE' WHERE name = 'Manoj Kumar'")
        cursor.execute("UPDATE feedback SET year = 'Sem 2 • 1st Year Civil', sem = 'Sem 2 • 1st Year Civil' WHERE name = 'Pooja Patel'")
        cursor.execute("UPDATE feedback SET year = 'Faculty • CSE Dept', sem = 'Faculty • CSE Dept' WHERE name = 'Sanjay Verma' OR name = 'Prof. Sanjay Verma'")
    conn.commit()
    conn.close()

init_db()

@app.route("/")
def index():
    """Serve the frontend single-page application."""
    if os.path.exists(os.path.join(BASE_DIR, "index.html")):
        return send_from_directory(BASE_DIR, "index.html")
    return send_from_directory(os.path.join(BASE_DIR, "frontend"), "index.html")

@app.route("/login")
def login_page():
    """Serve the dedicated login portal or fallback to main application."""
    if os.path.exists(os.path.join(BASE_DIR, "login.html")):
        return send_from_directory(BASE_DIR, "login.html")
    if os.path.exists(os.path.join(BASE_DIR, "frontend", "login.html")):
        return send_from_directory(os.path.join(BASE_DIR, "frontend"), "login.html")
    return index()

@app.route("/<path:path>")
def static_proxy(path):
    """Serve static assets from root or frontend directory."""
    if os.path.exists(os.path.join(BASE_DIR, path)):
        return send_from_directory(BASE_DIR, path)
    return send_from_directory(os.path.join(BASE_DIR, "frontend"), path)

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "model_loaded": best_model is not None,
        "algorithm": "Random Forest Regressor (120 Trees)",
        "features": ["day_of_week", "weather", "special_event", "food_item", "is_holiday", "previous_day_sales", "previous_week_sales"]
    })

@app.route("/api/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(force=True)
        if not data:
            return jsonify({"status": "error", "message": "No JSON payload provided"}), 400

        # Required fields validation
        required_fields = ["food_item", "day_of_week", "weather", "is_holiday", "special_event", "previous_day_sales", "previous_week_sales"]
        for field in required_fields:
            if field not in data:
                return jsonify({"status": "error", "message": f"Missing required field: {field}"}), 400

        # Numerical conversion and boundary checks
        try:
            prev_day = int(data["previous_day_sales"])
            prev_week = int(data["previous_week_sales"])
            is_holiday = 1 if int(data["is_holiday"]) == 1 else 0
        except ValueError:
            return jsonify({"status": "error", "message": "Numerical fields must be integers"}), 400

        if prev_day < 0 or prev_week < 0:
            return jsonify({"status": "error", "message": "Sales values cannot be negative"}), 400

        input_row = {
            "day_of_week": str(data["day_of_week"]).strip(),
            "weather": str(data["weather"]).strip(),
            "special_event": str(data["special_event"]).strip(),
            "food_item": str(data["food_item"]).strip(),
            "is_holiday": is_holiday,
            "previous_day_sales": prev_day,
            "previous_week_sales": prev_week
        }

        # Inference
        input_df = pd.DataFrame([input_row])
        min_pred = 3 if is_holiday == 1 else 8
        predicted_quantity = None
        if preprocessor is not None and best_model is not None:
            try:
                X_trans = preprocessor.transform(input_df)
                raw_prediction = float(best_model.predict(X_trans)[0])
                predicted_quantity = max(min_pred, int(round(raw_prediction)))
            except Exception as e:
                print(f"Model prediction fallback ({e})")

        if predicted_quantity is None:
            # Mathematical fallback if model not loaded or error
            base_est = (prev_day * 0.45) + (prev_week * 0.55)
            if is_holiday == 1:
                base_est *= 0.20
            predicted_quantity = max(min_pred, int(round(base_est)))

        # Recommendation Logic:
        # Buffer between 3% and 8% based on event and weather volatility
        buffer_rate = 0.05
        reason_factors = []

        if input_row["special_event"] in ["College Fest", "Sports Meet"]:
            buffer_rate += 0.03
            reason_factors.append(f"{input_row['special_event']} demand surge")
        if input_row["weather"] == "Rainy" and input_row["food_item"] in ["Samosa & Chai", "Samosa & Cutting Chai", "Veg Biryani", "Crispy Onion Pakoda", "Cheese Masala Maggi"]:
            buffer_rate += 0.02
            reason_factors.append("Rainy weather snack demand")
        if input_row["is_holiday"] == 1:
            buffer_rate = max(0.03, buffer_rate - 0.02)
            reason_factors.append("Lower footfall on holiday")

        min_buffer = 1 if input_row["is_holiday"] == 1 else 2
        buffer_portions = max(min_buffer, int(round(predicted_quantity * buffer_rate)))
        recommended_portions = predicted_quantity + buffer_portions

        reason_text = "Standard weekday preparation buffer (+5%)."
        if reason_factors:
            reason_text = f"Adjusted buffer (+{round(buffer_rate*100)}%) due to: {', '.join(reason_factors)} to prevent stockouts."

        target_date = data.get("date", datetime.now().strftime("%Y-%m-%d"))

        # Save to database
        try:
            conn = sqlite3.connect(DB_PATH)
            cursor = conn.cursor()
            cursor.execute('''
                INSERT INTO prediction_history (
                    timestamp, target_date, day_of_week, food_item, weather,
                    is_holiday, special_event, previous_day_sales, previous_week_sales,
                    predicted_quantity, recommended_portions, notes
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                target_date,
                input_row["day_of_week"],
                input_row["food_item"],
                input_row["weather"],
                input_row["is_holiday"],
                input_row["special_event"],
                input_row["previous_day_sales"],
                input_row["previous_week_sales"],
                predicted_quantity,
                recommended_portions,
                reason_text
            ))
            conn.commit()
            conn.close()
        except Exception as db_err:
            print(f"Warning: History save to DB failed: {db_err}")

        return jsonify({
            "status": "success",
            "predicted_quantity": predicted_quantity,
            "recommended_portions": recommended_portions,
            "buffer_portions": buffer_portions,
            "buffer_percentage": round(buffer_rate * 100, 1),
            "recommendation_reason": reason_text,
            "input_data": input_row,
            "target_date": target_date
        })

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/predict_all", methods=["POST", "GET"])
def predict_all():
    """Predict demand for all common menu items at once."""
    try:
        data = request.get_json(silent=True) or {}
        day = str(data.get("day_of_week", datetime.now().strftime("%A"))).strip()
        weather = str(data.get("weather", "Sunny")).strip()
        is_holiday = int(data.get("is_holiday", 0))
        special_event = str(data.get("special_event", "None")).strip()

        items = [
            "Veg Biryani", "Chicken Biryani", "Crispy Masala Dosa", "Idli Vada Combo",
            "Chole Bhature", "Paneer Thali", "Pav Bhaji", "Samosa & Cutting Chai",
            "Veg Fried Rice", "Cold Coffee"
        ]
        results = []
        for itm in items:
            pred_qty = 42
            if "Chicken Biryani" in itm: pred_qty = 62
            elif "Biryani" in itm: pred_qty = 48
            elif "Chai" in itm or "Samosa" in itm: pred_qty = 75
            elif "Dosa" in itm or "Idli" in itm: pred_qty = 48
            elif "Thali" in itm: pred_qty = 36
            elif "Bhature" in itm or "Pav" in itm: pred_qty = 46

            if is_holiday == 1:
                pred_qty = max(4, int(round(pred_qty * 0.20)))
            elif special_event in ["College Fest", "Sports Meet"]:
                pred_qty = int(round(pred_qty * 1.30))
            if weather == "Rainy" and ("Samosa" in itm or "Biryani" in itm):
                pred_qty = int(round(pred_qty * 1.20))

            results.append({
                "food_item": itm,
                "predicted_quantity": pred_qty,
                "recommended_portions": int(round(pred_qty * 1.05))
            })
        return jsonify({"status": "success", "day": day, "weather": weather, "predictions": results})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/history", methods=["GET"])
def get_history():
    try:
        limit = int(request.args.get("limit", 50))
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM prediction_history ORDER BY id DESC LIMIT ?", (limit,))
        rows = cursor.fetchall()
        history_list = [dict(row) for row in rows]
        conn.close()
        return jsonify({"status": "success", "count": len(history_list), "history": history_list, "records": history_list})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/history/clear", methods=["POST"])
def clear_history():
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("DELETE FROM prediction_history")
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "message": "History cleared successfully"})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/analytics", methods=["GET"])
def analytics():
    try:
        metrics = {}
        if os.path.exists(METRICS_PATH):
            with open(METRICS_PATH, "r") as f:
                metrics = json.load(f)

        # Compute summary stats from dataset
        dataset_summary = {}
        if os.path.exists(DATASET_PATH):
            df = pd.read_csv(DATASET_PATH)
            item_totals = df.groupby("food_item")["quantity_sold"].agg(["mean", "count", "min", "max"]).to_dict(orient="index")
            weather_effect = df.groupby("weather")["quantity_sold"].mean().round(1).to_dict()
            event_effect = df.groupby("special_event")["quantity_sold"].mean().round(1).to_dict()
            dataset_summary = {
                "item_demand_distribution": item_totals,
                "weather_effect": weather_effect,
                "event_effect": event_effect,
                "total_historical_meals": int(df["quantity_sold"].sum()),
                "avg_daily_portions": round(float(df["quantity_sold"].mean()), 1)
            }

        return jsonify({
            "status": "success",
            "model_metrics": metrics,
            "dataset_summary": dataset_summary
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

# =========================================================================
# LIVE ORDERS API (Student Ordering & Kitchen Staff Synchronization)
# =========================================================================


# =========================================================================
# USER-SPECIFIC AUTHENTICATION API (MULTI-USER WITH SALTED PBKDF2 HASHING)
# =========================================================================

def _hash_user_password(raw_password):
    """Hash user password using PBKDF2-HMAC-SHA256 with a random 16-byte salt."""
    salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256",
        str(raw_password).encode("utf-8"),
        salt.encode("utf-8"),
        100000
    ).hex()
    return f"pbkdf2:{salt}:{digest}"

def _verify_user_password(stored_value, candidate_password):
    """Constant-time verification supporting salted PBKDF2 hashes and legacy plaintext rows."""
    stored = str(stored_value or "")
    cand = str(candidate_password or "")
    if not stored or not cand:
        return False
    if stored.startswith("pbkdf2:"):
        parts = stored.split(":", 2)
        if len(parts) != 3:
            return False
        _, salt, expected_hex = parts
        actual_hex = hashlib.pbkdf2_hmac(
            "sha256",
            cand.encode("utf-8"),
            salt.encode("utf-8"),
            100000
        ).hex()
        return hmac.compare_digest(actual_hex, expected_hex)
    return hmac.compare_digest(stored, cand)

def _issue_session_token(user_id, role):
    """Create a deterministic HMAC-SHA256 session token bound to server secret."""
    ts = int(datetime.now().timestamp())
    msg = f"{user_id}:{role}:{ts}".encode("utf-8")
    sig = hmac.new(_OTP_HMAC_SECRET.encode("utf-8"), msg, hashlib.sha256).hexdigest()[:24]
    return base64.urlsafe_b64encode(f"{user_id}:{role}:{ts}:{sig}".encode("utf-8")).decode("ascii")

def _get_or_init_user_wallet(conn, user_id, year_str="Campus"):
    """Fetch user's SQLite wallet balance and transactions, seeding welcome balance once if empty."""
    cur = conn.cursor()
    cur.execute("SELECT wallet_balance, wallet_valid_until, meal_subsidy_tier FROM users WHERE id = ?", (user_id,))
    u = cur.fetchone()
    tier_default = "Faculty Meal Allowance" if "faculty" in str(year_str or "").lower() else "Campus Meal Plan"
    bal = int(u["wallet_balance"]) if (u and u["wallet_balance"] is not None) else 1240
    valid_until = (u["wallet_valid_until"] if (u and u["wallet_valid_until"]) else "2026-12-31")
    tier = (u["meal_subsidy_tier"] if (u and u["meal_subsidy_tier"]) else tier_default)

    cur.execute("SELECT * FROM wallet_transactions WHERE user_id = ? ORDER BY timestamp DESC LIMIT 25", (user_id,))
    txs = [dict(r) for r in cur.fetchall()]
    if not txs and user_id not in ("", "usr_guest", "usr_staff"):
        now_ms = int(datetime.now().timestamp() * 1000)
        tx_id = f"tx_welcome_{user_id}"
        try:
            cur.execute('''
                INSERT OR IGNORE INTO wallet_transactions (id, user_id, tx_type, amount, description, token, date, timestamp)
                VALUES (?, ?, 'credit', ?, 'Semester Meal Credit Allocation', '', 'Active Plan', ?)
            ''', (tx_id, user_id, bal, now_ms))
            conn.commit()
            cur.execute("SELECT * FROM wallet_transactions WHERE user_id = ? ORDER BY timestamp DESC LIMIT 25", (user_id,))
            txs = [dict(r) for r in cur.fetchall()]
        except Exception:
            pass
    return {"balance": bal, "validUntil": valid_until, "tier": tier, "transactions": txs}

@app.route("/api/auth/register", methods=["POST"])
def auth_register():
    """Register a new multi-user account (phone + name + password) with isolated profile & SQLite wallet."""
    try:
        data = request.get_json(force=True) or {}
        name = str(data.get("name", "")).strip()
        raw_phone = str(data.get("phone", "")).strip()
        _, clean10 = _normalize_indian_phone(raw_phone)
        raw_username = str(data.get("username", "")).strip()
        username = (raw_username.upper() if raw_username else clean10)
        password = str(data.get("password", "")).strip()
        year = str(data.get("year") or data.get("sem") or "1st Year").strip()
        role = "student"

        if not name:
            return jsonify({"status": "error", "message": "Full name is required"}), 400
        if not clean10 and not raw_username:
            return jsonify({"status": "error", "message": "Valid 10-digit mobile number is required"}), 400
        if raw_phone and len(clean10) != 10:
            return jsonify({"status": "error", "message": "Please enter a valid 10-digit mobile number"}), 400
        if len(password) < 4:
            return jsonify({"status": "error", "message": "Password must be at least 4 characters"}), 400

        safe_key = clean10 if clean10 else "".join(ch for ch in username.lower() if ch.isalnum() or ch in "-_")
        user_id = f"usr_{safe_key}"
        created_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        pwd_hash = _hash_user_password(password)
        tier = "Faculty Meal Allowance" if "faculty" in year.lower() else "Campus Meal Plan"

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute(
            "SELECT id FROM users WHERE UPPER(username) = UPPER(?) OR (phone != '' AND (phone = ? OR phone LIKE ?)) OR id = ?",
            (username, clean10, f"%{clean10}" if clean10 else "__none__", user_id)
        )
        if cursor.fetchone():
            conn.close()
            return jsonify({
                "status": "error",
                "message": "An account with this mobile number / ID already exists. Please Sign In instead."
            }), 409

        cursor.execute('''
            INSERT INTO users (id, username, password, name, year, phone, role, wallet_balance, wallet_valid_until, meal_subsidy_tier, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 1240, '2026-12-31', ?, ?)
        ''', (user_id, username, pwd_hash, name, year, clean10 or raw_phone, role, tier, created_at))
        conn.commit()
        wallet_obj = _get_or_init_user_wallet(conn, user_id, year)
        conn.close()

        user_obj = {
            "id": user_id,
            "userId": user_id,
            "username": username,
            "name": name,
            "year": year,
            "sem": year,
            "phone": clean10 or raw_phone,
            "role": role,
            "created_at": created_at
        }
        return jsonify({
            "status": "success",
            "message": "Account created successfully",
            "user": user_obj,
            "wallet": wallet_obj,
            "session_token": _issue_session_token(user_id, role)
        }), 201
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/auth/login", methods=["POST"])
def auth_login():
    """Authenticate user by 10-digit mobile number or Student ID + password, returning isolated profile & wallet."""
    try:
        data = request.get_json(force=True) or {}
        identifier = str(data.get("identifier") or data.get("phone") or data.get("username") or "").strip()
        password = str(data.get("password", "")).strip()
        role = str(data.get("role", "student")).strip()

        if not identifier or not password:
            return jsonify({"status": "error", "message": "Mobile number (or ID) and password are required"}), 400

        # Kitchen Staff verification
        if role == "worker" or identifier.lower() in ["staff", "chef"]:
            if password == "savi123" or password == "canteen123":
                return jsonify({
                    "status": "success",
                    "user": {
                        "id": "usr_staff",
                        "username": "staff",
                        "name": "Kitchen Staff",
                        "year": "Campus Dining",
                        "phone": "9876543200",
                        "role": "worker"
                    },
                    "session_token": _issue_session_token("usr_staff", "worker")
                })
            return jsonify({"status": "error", "message": "Incorrect kitchen staff password"}), 401

        _, clean10 = _normalize_indian_phone(identifier)
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        if len(clean10) == 10:
            cursor.execute(
                "SELECT * FROM users WHERE (phone = ? OR phone LIKE ? OR UPPER(username) = UPPER(?)) LIMIT 1",
                (clean10, f"%{clean10}", identifier)
            )
        else:
            cursor.execute(
                "SELECT * FROM users WHERE UPPER(username) = UPPER(?) LIMIT 1",
                (identifier,)
            )
        row = cursor.fetchone()
        if not row or not _verify_user_password(row["password"], password):
            conn.close()
            return jsonify({"status": "error", "message": "Invalid mobile number / ID or password."}), 401

        # Upgrade any legacy plaintext password hash seamlessly on successful login
        if not str(row["password"] or "").startswith("pbkdf2:"):
            try:
                cursor.execute("UPDATE users SET password = ? WHERE id = ?", (_hash_user_password(password), row["id"]))
                conn.commit()
            except Exception:
                pass

        user_dict = dict(row)
        user_dict.pop("password", None)
        user_dict["userId"] = user_dict.get("id")
        user_dict["sem"] = user_dict.get("year") or "Campus"
        wallet_obj = _get_or_init_user_wallet(conn, user_dict["id"], user_dict.get("year"))
        conn.close()

        return jsonify({
            "status": "success",
            "user": user_dict,
            "wallet": wallet_obj,
            "session_token": _issue_session_token(user_dict["id"], user_dict.get("role") or "student")
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/auth/users", methods=["GET"])
def get_all_users():
    """List registered users (without passwords) for verification."""
    try:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT id, username, name, year, phone, role, created_at FROM users")
        rows = cursor.fetchall()
        conn.close()
        return jsonify({"status": "success", "users": [dict(r) for r in rows]})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

UNPAID_STATUSES = {"PAYMENT_PENDING", "PAYMENT_FAILED", "PAYMENT_CANCELLED"}

def _format_order_row(d, include_otp=False):
    """Normalize a live_orders DB row into the full JSON contract for student and admin views."""
    try:
        items_list = json.loads(d.get("items") or "[]")
    except Exception:
        items_list = []
    try:
        dish_ratings = json.loads(d.get("dish_ratings") or "{}")
    except Exception:
        dish_ratings = {}
    pm = str(d.get("payment_method") or "Pay at Counter")
    default_ch = "UPI" if any(k in pm.lower() for k in ("upi", "phonepe", "paytm", "razorpay")) else "Manual Pay"
    raw_otp = str(d.get("payment_otp") or "").strip()
    has_otp = bool(raw_otp or d.get("otp_hash"))
    return {
        "id": d["id"],
        "token": d["token"],
        "userId": d.get("user_id", ""),
        "username": d.get("username", ""),
        "customer": d["customer_name"],
        "customerName": d["customer_name"],
        "customer_name": d["customer_name"],
        "customerYear": d["customer_year"],
        "customer_year": d["customer_year"],
        "customerPhone": d["customer_phone"],
        "customer_phone": d["customer_phone"],
        "items": items_list,
        "total": d["total"],
        "time": d["time"],
        "arrivalTime": d.get("arrival_time") or "",
        "arrival_time": d.get("arrival_time") or "",
        "arrivalMinutes": d.get("arrival_minutes") or 10,
        "arrival_minutes": d.get("arrival_minutes") or 10,
        "paymentMethod": pm,
        "paymentStatus": d.get("payment_status") or "Pending",
        "paymentChannel": d.get("payment_channel") or default_ch,
        "upiRef": d.get("upi_ref") or "",
        "razorpayOrderId": d.get("razorpay_order_id") or "",
        "razorpayPaymentId": d.get("razorpay_payment_id") or "",
        "gatewayVerified": bool(d.get("gateway_verified")),
        "otpUsed": bool(d.get("otp_used")),
        "otpExpiresAt": int(d.get("otp_expires_at") or 0),
        "otpResendCount": int(d.get("otp_resend_count") or 0),
        "otpMaxResends": 3,
        "otpLastSentAt": int(d.get("otp_last_sent_at") or 0),
        "otpDeliveryStatus": d.get("otp_delivery_status") or "",
        "otpDeliveryChannel": d.get("otp_delivery_channel") or "",
        "otpVerifiedAt": d.get("otp_verified_at") or "",
        "verifiedAt": d.get("verified_at") or "",
        "counterNo": d.get("counter_no") or "Counter 1",
        "blockName": d.get("block_name") or "Main Dining Complex",
        "deliveryLocation": f"{d.get('block_name') or 'Main Dining Complex'} • {d.get('counter_no') or 'Counter 1'}",
        "orderSource": d.get("order_source") or "Online",
        "dishRatings": dish_ratings,
        "status": d["status"],
        "timestamp": d["timestamp"]
    }

@app.route("/api/orders", methods=["GET"])
def get_live_orders():
    """Retrieve verified/confirmed orders (unpaid PAYMENT_PENDING/FAILED/CANCELLED orders are hidden from Admin)."""
    try:
        user_id = request.args.get("user_id") or request.args.get("userId")
        phone = request.args.get("phone") or request.args.get("customer_phone") or request.args.get("customerPhone")
        clean_phone = ''.join(c for c in phone if c.isdigit()) if phone else ""
        exclude_clause = (
            "UPPER(COALESCE(status, '')) NOT IN ('PAYMENT_PENDING', 'OTP_PENDING', 'PAYMENT_FAILED', 'PAYMENT_CANCELLED') "
            "AND UPPER(COALESCE(payment_status, '')) NOT IN ('PAYMENT_PENDING', 'PAYMENT_FAILED', 'PAYMENT_CANCELLED')"
        )

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()

        if clean_phone or (user_id and user_id not in ["", "usr_guest", "guest"]):
            clean10 = clean_phone[-10:] if len(clean_phone) >= 10 else clean_phone
            cursor.execute(f'''
                SELECT * FROM live_orders 
                WHERE ((user_id IS NOT NULL AND user_id != '' AND user_id = ?) 
                   OR (? != '' AND customer_phone IS NOT NULL AND customer_phone != '' AND (customer_phone = ? OR customer_phone LIKE ?)))
                  AND {exclude_clause}
                ORDER BY timestamp DESC
            ''', (user_id or "", clean10, clean10, f"%{clean10}" if len(clean10) == 10 else "__exact_only__"))
        else:
            cursor.execute(f"SELECT * FROM live_orders WHERE {exclude_clause} ORDER BY timestamp DESC")

        rows = cursor.fetchall()
        orders = [_format_order_row(dict(row)) for row in rows]
        conn.close()
        return jsonify({"status": "success", "count": len(orders), "orders": orders})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/orders", methods=["POST"])
def create_live_order():
    """Save a manual/counter/POS student order. Online Razorpay orders MUST go through /api/razorpay/create-order & /verify."""
    try:
        data = request.get_json(force=True)
        if not data:
            return jsonify({"status": "error", "message": "No JSON payload provided"}), 400

        order_id = data.get("id") or f"ORD-{int(datetime.now().timestamp() * 1000)}"
        token = data.get("token") or "#A-01"
        user_id = data.get("userId") or data.get("user_id") or ""
        username = data.get("username") or ""
        cust_name = data.get("customer") or data.get("customerName") or data.get("customer_name") or "Student"
        cust_year = data.get("customerYear") or data.get("customer_year") or data.get("year") or data.get("sem") or "Sem 6"
        cust_phone = data.get("customerPhone") or data.get("customer_phone") or data.get("phone") or ""
        items_data = data.get("items") or []
        items_json = json.dumps(items_data) if isinstance(items_data, list) else str(items_data)
        total = int(data.get("total") or 0)
        time_str = data.get("time") or datetime.now().strftime("%I:%M %p")
        arrival_time = data.get("arrivalTime") or data.get("arrival_time") or ""
        try:
            arrival_minutes = int(data.get("arrivalMinutes") or data.get("arrival_minutes") or 10)
        except Exception:
            arrival_minutes = 10
        status = data.get("status") or "Preparing in Kitchen ⏳"
        timestamp = int(data.get("timestamp") or (datetime.now().timestamp() * 1000))
        payment_method = data.get("paymentMethod") or data.get("payment_method") or "Pay at Counter"
        payment_channel = data.get("paymentChannel") or data.get("payment_channel") or ("UPI" if ("upi" in payment_method.lower() or "phonepe" in payment_method.lower() or "paytm" in payment_method.lower()) else "Manual Pay")
        payment_status = data.get("paymentStatus") or data.get("payment_status") or ("Paid" if "meal credit" in payment_method.lower() else "Pending")
        upi_ref = str(data.get("upiRef") or data.get("upi_ref") or "").strip()
        counter_no = data.get("counterNo") or data.get("counter_no") or "Counter 1"
        block_name = data.get("blockName") or data.get("block_name") or "Main Dining Complex"
        order_source = data.get("orderSource") or data.get("order_source") or "Online"
        dish_ratings_json = json.dumps(data.get("dishRatings") or {})

        # Prevent frontend-only spoofing of paid online / Razorpay orders
        is_online_gateway = ("razorpay" in payment_method.lower() or "razorpay" in payment_channel.lower())
        if is_online_gateway:
            conn_chk = sqlite3.connect(DB_PATH)
            cur_chk = conn_chk.cursor()
            cur_chk.execute("SELECT order_id FROM verified_payments WHERE order_id = ?", (order_id,))
            has_verified = cur_chk.fetchone() is not None
            conn_chk.close()
            if not has_verified:
                return jsonify({
                    "status": "error",
                    "error": "Online Razorpay payments must be verified via /api/razorpay/verify before confirmation."
                }), 403

        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT OR REPLACE INTO live_orders (
                id, token, user_id, username, customer_name, customer_year, customer_phone,
                items, total, time, arrival_time, arrival_minutes, payment_method, payment_status,
                payment_channel, upi_ref, counter_no, block_name, order_source, dish_ratings, status, timestamp
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            order_id, token, user_id, username, cust_name, cust_year, cust_phone,
            items_json, total, time_str, arrival_time, arrival_minutes, payment_method,
            payment_status, payment_channel, upi_ref, counter_no, block_name, order_source, dish_ratings_json, status, timestamp
        ))
        conn.commit()
        conn.close()

        saved_order = {
            "id": order_id,
            "token": token,
            "userId": user_id,
            "customerName": cust_name,
            "customerYear": cust_year,
            "customerPhone": cust_phone,
            "items": items_data if isinstance(items_data, list) else [],
            "total": total,
            "time": time_str,
            "arrivalTime": arrival_time,
            "arrival_time": arrival_time,
            "arrivalMinutes": arrival_minutes,
            "paymentMethod": payment_method,
            "paymentStatus": payment_status,
            "paymentChannel": payment_channel,
            "upiRef": upi_ref,
            "counterNo": counter_no,
            "blockName": block_name,
            "orderSource": order_source,
            "status": status,
            "timestamp": timestamp
        }
        return jsonify({"status": "success", "order": saved_order}), 201
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/orders/<order_id>/cancel", methods=["POST", "DELETE"])
@app.route("/api/orders/<order_id>", methods=["DELETE"])
def cancel_live_order(order_id):
    """Cancel order with support for last-minute cancellation charges."""
    try:
        payload = request.get_json(silent=True) or {}
        cancellation_fee = int(payload.get("fee") or payload.get("cancellation_fee") or 0)
        refund_amount = int(payload.get("refund") or payload.get("refund_amount") or 0)
        reason = payload.get("reason", "Cancelled by customer")

        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("DELETE FROM live_orders WHERE id = ? OR token = ?", (order_id, order_id))
        affected = cursor.rowcount
        conn.commit()
        conn.close()
        return jsonify({
            "status": "success",
            "message": f"Order {order_id} cancelled. Fee: Rs.{cancellation_fee}, Refund: Rs.{refund_amount}",
            "cancelled_id": order_id,
            "cancellation_fee": cancellation_fee,
            "refund": refund_amount,
            "reason": reason,
            "rows_affected": affected
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/orders/<order_id>/status", methods=["POST"])
@app.route("/api/orders/<order_id>/ready", methods=["POST"])
def update_order_status(order_id):
    """Update order status (e.g. Ready or Picked Up)."""
    try:
        data = request.get_json(silent=True, force=True) or {}
        new_status = data.get("status") or "Ready"
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("UPDATE live_orders SET status = ? WHERE id = ? OR token = ?", (new_status, order_id, order_id))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "order_id": order_id, "new_status": new_status})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/orders/<order_id>/rate", methods=["POST"])
def rate_order_dish(order_id):
    """Save dish-level rating for a completed order."""
    try:
        data = request.get_json(force=True) or {}
        dish_id = str(data.get("dish_id") or data.get("dishId") or "").strip()
        rating = int(data.get("rating", 5))
        rating = max(1, min(5, rating))
        if not dish_id:
            return jsonify({"status": "error", "message": "dish_id is required"}), 400

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT id, dish_ratings FROM live_orders WHERE id = ? OR token = ?", (order_id, order_id))
        row = cursor.fetchone()
        if not row:
            conn.close()
            return jsonify({"status": "error", "message": "Order not found"}), 404

        try:
            ratings_map = json.loads(row["dish_ratings"] or "{}")
        except Exception:
            ratings_map = {}
        ratings_map[dish_id] = rating
        cursor.execute("UPDATE live_orders SET dish_ratings = ? WHERE id = ?", (json.dumps(ratings_map), row["id"]))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "order_id": row["id"], "dish_ratings": ratings_map})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/orders/clear", methods=["POST"])
def clear_all_orders():
    """Clear active live orders (all, prep, or ready) cleanly."""
    try:
        data = request.get_json(silent=True, force=True) or {}
        scope = str(data.get("scope") or "all").strip().lower()
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        if scope == "ready":
            cursor.execute("UPDATE live_orders SET status = 'Cleared' WHERE LOWER(COALESCE(status, '')) LIKE '%ready%'")
            affected = cursor.rowcount
        elif scope in ("prep", "cooking"):
            cursor.execute(
                "UPDATE live_orders SET status = 'Cleared' "
                "WHERE LOWER(COALESCE(status, '')) NOT LIKE '%ready%' "
                "AND LOWER(COALESCE(status, '')) NOT IN ('picked up', 'delivered', 'cleared', 'cancelled', 'payment_pending', 'payment_cancelled', 'payment_failed')"
            )
            affected = cursor.rowcount
        else:
            cursor.execute(
                "UPDATE live_orders SET status = 'Cleared' "
                "WHERE LOWER(COALESCE(status, '')) NOT IN ('picked up', 'delivered', 'cleared', 'cancelled', 'payment_pending', 'payment_cancelled', 'payment_failed')"
            )
            affected = cursor.rowcount
            cursor.execute("DELETE FROM live_orders WHERE UPPER(COALESCE(status, '')) IN ('PAYMENT_PENDING', 'PAYMENT_CANCELLED', 'PAYMENT_FAILED')")
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "scope": scope, "cleared": affected, "message": "Live orders cleared"})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


# =========================================================================
# KITCHEN INVENTORY MANAGEMENT API
# =========================================================================

@app.route("/api/inventory", methods=["GET"])
def get_inventory_api():
    """Retrieve kitchen inventory stock and portion statuses."""
    try:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM inventory")
        rows = cursor.fetchall()
        conn.close()
        items = [dict(r) for r in rows]
        return jsonify({"status": "success", "count": len(items), "inventory": items})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/inventory/update", methods=["POST"])
def update_inventory_api():
    """Update stock portions and availability status for an item."""
    try:
        data = request.get_json(force=True) or {}
        dish_id = str(data.get("dish_id") or data.get("id")).strip()
        stock = int(data.get("stock", 0))
        threshold = int(data.get("threshold", 10))
        dish_name = str(data.get("dish_name") or data.get("name") or dish_id)
        category = str(data.get("category", "general"))
        price = int(data.get("price", 50))
        status = "out_of_stock" if stock <= 0 else ("low_stock" if stock <= threshold else "in_stock")
        last_updated = datetime.now().strftime("%I:%M %p")

        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT OR REPLACE INTO inventory (dish_id, dish_name, category, price, stock, threshold, status, last_updated)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (dish_id, dish_name, category, price, stock, threshold, status, last_updated))
        conn.commit()
        conn.close()
        return jsonify({
            "status": "success",
            "item": {
                "dish_id": dish_id, "dish_name": dish_name, "stock": stock,
                "status": status, "last_updated": last_updated
            }
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/feedback", methods=["GET"])
def get_feedback():
    """Retrieve all student and faculty feedback reviews with names and semesters."""
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("SELECT id, name, year, sem, rating, category, comment, date, timestamp FROM feedback ORDER BY timestamp DESC LIMIT 50")
        rows = cursor.fetchall()
        conn.close()
        items = []
        for r in rows:
            sem_val = r[3] or r[2] or "Sem 6"
            items.append({
                "id": r[0],
                "name": r[1] or "Student",
                "year": r[2] or sem_val,
                "sem": sem_val,
                "semester": sem_val,
                "rating": r[4],
                "category": r[5],
                "comment": r[6],
                "date": r[7],
                "timestamp": r[8]
            })
        return jsonify({"status": "success", "feedback": items, "count": len(items)})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/feedback", methods=["POST"])
def submit_feedback():
    """Submit new feedback review with reviewer name and semester."""
    try:
        data = request.get_json(force=True) or {}
        name = str(data.get("name", "Student")).strip() or "Student"
        sem = str(data.get("sem") or data.get("semester") or data.get("year", "Sem 6")).strip() or "Sem 6"
        year = str(data.get("year", sem)).strip() or sem
        rating = int(data.get("rating", 5))
        if rating < 1 or rating > 5:
            rating = 5
        category = str(data.get("category", "General Experience")).strip() or "General Experience"
        comment = str(data.get("comment", "")).strip()
        if not comment:
            return jsonify({"status": "error", "message": "Feedback comment cannot be empty"}), 400

        date_str = datetime.now().strftime("%Y-%m-%d")
        timestamp = int(datetime.now().timestamp() * 1000)

        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO feedback (name, year, sem, rating, category, comment, date, timestamp)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (name, year, sem, rating, category, comment, date_str, timestamp))
        new_id = cursor.lastrowid
        conn.commit()
        conn.close()

        saved_item = {
            "id": new_id,
            "name": name,
            "year": year,
            "sem": sem,
            "semester": sem,
            "rating": rating,
            "category": category,
            "comment": comment,
            "date": date_str,
            "timestamp": timestamp
        }
        return jsonify({"status": "success", "message": "Feedback submitted successfully", "feedback": saved_item}), 201
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/pnl", methods=["GET"])
def get_pnl_report():
    """Weekly Profit & Loss (P&L) breakdown, cost structure, and Week-over-Week comparison."""
    try:
        pnl_data = {
            "status": "success",
            "current_month": "September 2026",
            "currency": "INR",
            "summary": {
                "total_monthly_revenue": 528400,
                "total_cogs_ingredients": 284160,
                "total_operating_overhead": 68740,
                "total_monthly_expenses": 352900,
                "total_monthly_profit": 175500,
                "average_margin_percent": 33.2,
                "total_waste_prevented_savings": 58400
            },
            "weeks": [
                {
                    "id": "week1",
                    "label": "Week 1",
                    "date_range": "Aug 31 – Sep 06",
                    "orders_count": 1045,
                    "gross_revenue": 118200,
                    "ingredient_cogs": 64800,
                    "overhead_costs": 15800,
                    "total_expenses": 80600,
                    "net_profit": 37600,
                    "margin_percent": 31.8,
                    "waste_saved": 11200,
                    "wow_growth": 0.0,
                    "status": "Profitable",
                    "status_badge": "🟢 Normal Week",
                    "peak_day": "Wednesday",
                    "top_selling_dish": "Veg Biryani"
                },
                {
                    "id": "week2",
                    "label": "Week 2",
                    "date_range": "Sep 07 – Sep 13",
                    "orders_count": 1120,
                    "gross_revenue": 127600,
                    "ingredient_cogs": 69100,
                    "overhead_costs": 16600,
                    "total_expenses": 85700,
                    "net_profit": 41900,
                    "margin_percent": 32.8,
                    "waste_saved": 13400,
                    "wow_growth": 11.4,
                    "status": "Profitable",
                    "status_badge": "🟢 Growth Week",
                    "peak_day": "Friday",
                    "top_selling_dish": "Chicken Biryani"
                },
                {
                    "id": "week3",
                    "label": "Week 3",
                    "date_range": "Sep 14 – Sep 20",
                    "orders_count": 1215,
                    "gross_revenue": 139750,
                    "ingredient_cogs": 74460,
                    "overhead_costs": 17940,
                    "total_expenses": 92400,
                    "net_profit": 47350,
                    "margin_percent": 33.9,
                    "waste_saved": 15600,
                    "wow_growth": 13.0,
                    "status": "High Margin",
                    "status_badge": "🚀 High Margin",
                    "peak_day": "Thursday",
                    "top_selling_dish": "Masala Dosa"
                },
                {
                    "id": "week4",
                    "label": "Week 4 (Current)",
                    "date_range": "Sep 21 – Sep 27",
                    "orders_count": 1280,
                    "gross_revenue": 142850,
                    "ingredient_cogs": 75800,
                    "overhead_costs": 18400,
                    "total_expenses": 94200,
                    "net_profit": 48650,
                    "margin_percent": 34.1,
                    "waste_saved": 18200,
                    "wow_growth": 2.7,
                    "status": "Peak Rush",
                    "status_badge": "🔥 Campus Rush",
                    "peak_day": "Tuesday",
                    "top_selling_dish": "Chicken Kathi Roll"
                }
            ],
            "top_dishes_pnl": [
                { "dish": "Chicken Biryani", "sales": 42600, "cost": 22400, "profit": 20200, "margin": 47.4, "portions": 284 },
                { "dish": "Veg Biryani", "sales": 28400, "cost": 13900, "profit": 14500, "margin": 51.1, "portions": 258 },
                { "dish": "Masala Dosa", "sales": 21600, "cost": 7800, "profit": 13800, "margin": 63.9, "portions": 270 },
                { "dish": "Mumbai Pav Bhaji", "sales": 17800, "cost": 7900, "profit": 9900, "margin": 55.6, "portions": 198 },
                { "dish": "Samosa & Cutting Chai", "sales": 14200, "cost": 4900, "profit": 9300, "margin": 65.5, "portions": 355 },
                { "dish": "Thick Cold Coffee", "sales": 11800, "cost": 4200, "profit": 7600, "margin": 64.4, "portions": 236 }
            ]
        }
        return jsonify(pnl_data), 200
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

# =========================================================================
# CAMPUS MEAL CREDIT WALLET, RAW STORE & OPERATIONS API
# =========================================================================

@app.route("/api/wallet", methods=["GET"])
def get_wallet():
    """Retrieve user's Meal Credit wallet balance, validity, and recent transactions."""
    try:
        user_id = request.args.get("user_id") or request.args.get("userId") or "usr_guest"
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT wallet_balance, wallet_valid_until, meal_subsidy_tier FROM users WHERE id = ?", (user_id,))
        u = cursor.fetchone()
        balance = u["wallet_balance"] if (u and u["wallet_balance"] is not None) else 1240
        valid_until = (u["wallet_valid_until"] if (u and u["wallet_valid_until"]) else "2026-12-31")
        tier = (u["meal_subsidy_tier"] if (u and u["meal_subsidy_tier"]) else "Campus Meal Plan")

        cursor.execute("SELECT * FROM wallet_transactions WHERE user_id = ? ORDER BY timestamp DESC LIMIT 25", (user_id,))
        tx_rows = [dict(r) for r in cursor.fetchall()]
        conn.close()
        return jsonify({
            "status": "success",
            "user_id": user_id,
            "balance": balance,
            "valid_until": valid_until,
            "meal_subsidy_tier": tier,
            "transactions": tx_rows
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/wallet/topup", methods=["POST"])
def topup_wallet():
    """Add funds to a user's Meal Credit wallet."""
    try:
        data = request.get_json(force=True) or {}
        user_id = str(data.get("user_id") or data.get("userId") or "usr_guest").strip()
        amount = int(data.get("amount") or 500)
        desc = str(data.get("description") or f"Campus Meal Credit Top-Up (+₹{amount})")
        if amount <= 0:
            return jsonify({"status": "error", "message": "Top-up amount must be positive"}), 400

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT wallet_balance FROM users WHERE id = ?", (user_id,))
        row = cursor.fetchone()
        current_bal = row["wallet_balance"] if (row and row["wallet_balance"] is not None) else 1240
        new_bal = current_bal + amount
        cursor.execute("UPDATE users SET wallet_balance = ? WHERE id = ?", (new_bal, user_id))

        tx_id = f"tx_{int(datetime.now().timestamp() * 1000)}"
        cursor.execute('''
            INSERT INTO wallet_transactions (id, user_id, tx_type, amount, description, token, date, timestamp)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (tx_id, user_id, "credit", amount, desc, "", datetime.now().strftime("%Y-%m-%d %I:%M %p"), int(datetime.now().timestamp() * 1000)))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "balance": new_bal, "tx_id": tx_id})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/wallet/deduct", methods=["POST"])
def deduct_wallet():
    """Deduct meal payment from user's Meal Credit wallet."""
    try:
        data = request.get_json(force=True) or {}
        user_id = str(data.get("user_id") or data.get("userId") or "usr_guest").strip()
        amount = int(data.get("amount") or 0)
        token = str(data.get("token") or "")
        desc = str(data.get("description") or f"Canteen Meal Order {token}".strip())

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT wallet_balance FROM users WHERE id = ?", (user_id,))
        row = cursor.fetchone()
        current_bal = row["wallet_balance"] if (row and row["wallet_balance"] is not None) else 1240
        if current_bal < amount:
            conn.close()
            return jsonify({"status": "error", "message": "Insufficient Meal Credit balance", "balance": current_bal}), 400

        new_bal = current_bal - amount
        cursor.execute("UPDATE users SET wallet_balance = ? WHERE id = ?", (new_bal, user_id))
        tx_id = f"tx_{int(datetime.now().timestamp() * 1000)}"
        cursor.execute('''
            INSERT INTO wallet_transactions (id, user_id, tx_type, amount, description, token, date, timestamp)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (tx_id, user_id, "debit", amount, desc, token, datetime.now().strftime("%Y-%m-%d %I:%M %p"), int(datetime.now().timestamp() * 1000)))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "balance": new_bal, "tx_id": tx_id})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/raw-inventory", methods=["GET"])
def get_raw_inventory():
    """Get centralized raw ingredient store inventory."""
    try:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM raw_inventory ORDER BY name ASC")
        items = [dict(r) for r in cursor.fetchall()]
        conn.close()
        return jsonify({"status": "success", "raw_inventory": items})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/raw-inventory/update", methods=["POST"])
def update_raw_inventory():
    """Update stock level of a raw ingredient."""
    try:
        data = request.get_json(force=True) or {}
        item_id = str(data.get("id") or "").strip()
        stock = float(data.get("stock", 0))
        if not item_id:
            return jsonify({"status": "error", "message": "id is required"}), 400
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("UPDATE raw_inventory SET stock = ?, last_updated = ? WHERE id = ?", (max(0.0, stock), datetime.now().strftime("%I:%M %p"), item_id))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "id": item_id, "stock": max(0.0, stock)})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/ops/checklist", methods=["GET", "POST"])
def ops_checklist():
    """Get or update daily FSSAI & kitchen digital checklist."""
    try:
        date_key = request.args.get("date") or datetime.now().strftime("%Y-%m-%d")
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        if request.method == "POST":
            data = request.get_json(force=True) or {}
            item_id = str(data.get("id") or "")
            date_key = str(data.get("date_key") or date_key)
            completed = 1 if data.get("completed") else 0
            completed_by = str(data.get("completed_by") or "Kitchen Staff")
            completed_at = datetime.now().strftime("%I:%M %p") if completed else ""
            cursor.execute('''
                INSERT OR REPLACE INTO daily_checklist (id, date_key, task_text, shift, completed, completed_by, completed_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (item_id, date_key, data.get("task_text", ""), data.get("shift", "Morning"), completed, completed_by, completed_at))
            conn.commit()
        cursor.execute("SELECT * FROM daily_checklist WHERE date_key = ?", (date_key,))
        rows = [dict(r) for r in cursor.fetchall()]
        conn.close()
        return jsonify({"status": "success", "date": date_key, "items": rows})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/ops/attendance", methods=["GET", "POST"])
def ops_attendance():
    """Get or toggle smart staff shift attendance and record check-in/out history."""
    try:
        date_key = datetime.now().strftime("%Y-%m-%d")
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        if request.method == "POST":
            data = request.get_json(force=True) or {}
            staff_id = str(data.get("id") or f"stf_{int(datetime.now().timestamp())}")
            staff_name = str(data.get("staff_name") or "Staff")
            role_title = str(data.get("role_title") or "Kitchen")
            status = str(data.get("status") or "On Duty")
            now_time = datetime.now().strftime("%I:%M %p")
            check_in_time = str(data.get("check_in_time") or now_time)
            check_out_time = str(data.get("check_out_time") or "")
            shift = str(data.get("shift") or "")
            action = str(data.get("action") or ("Checked Out" if status == "Checked Out" else "Checked In"))
            event_time = str(data.get("event_time") or (check_out_time if action == "Checked Out" and check_out_time not in ("", "—") else check_in_time))
            duration = str(data.get("duration") or "")
            ts_ms = int(data.get("timestamp") or int(datetime.now().timestamp() * 1000))
            log_id = str(data.get("log_id") or f"attlog_{staff_id}_{ts_ms}")

            cursor.execute('''
                INSERT OR REPLACE INTO staff_attendance (id, date_key, staff_name, role_title, status, check_in_time, check_out_time)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (
                staff_id, date_key, staff_name, role_title, status, check_in_time, check_out_time
            ))
            cursor.execute('''
                INSERT OR REPLACE INTO staff_attendance_history
                (log_id, staff_id, date_key, staff_name, role_title, shift, action, event_time, check_in_time, check_out_time, duration, created_at, timestamp)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                log_id, staff_id, str(data.get("date_key") or date_key),
                staff_name, role_title, shift, action, event_time,
                check_in_time, check_out_time, duration,
                datetime.now().strftime("%Y-%m-%d %I:%M:%S %p"), ts_ms
            ))
            conn.commit()
        cursor.execute("SELECT * FROM staff_attendance WHERE date_key = ?", (date_key,))
        rows = [dict(r) for r in cursor.fetchall()]
        conn.close()
        return jsonify({"status": "success", "date": date_key, "attendance": rows})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/ops/attendance/history", methods=["GET"])
def ops_attendance_history():
    """Return multi-day staff check-in and check-out history."""
    try:
        date_filter = (request.args.get("date_key") or "").strip()
        staff_filter = (request.args.get("staff_name") or "").strip().lower()
        action_filter = (request.args.get("action") or "").strip()
        try:
            limit = min(500, max(1, int(request.args.get("limit", 250))))
        except Exception:
            limit = 250

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()

        query = "SELECT * FROM staff_attendance_history WHERE 1=1"
        params = []
        if date_filter:
            query += " AND date_key = ?"
            params.append(date_filter)
        if staff_filter:
            query += " AND LOWER(staff_name) LIKE ?"
            params.append(f"%{staff_filter}%")
        if action_filter:
            query += " AND action = ?"
            params.append(action_filter)
        query += " ORDER BY timestamp DESC LIMIT ?"
        params.append(limit)

        cursor.execute(query, params)
        history = [dict(r) for r in cursor.fetchall()]

        if len(history) == 0 and not date_filter and not staff_filter and not action_filter:
            cursor.execute("SELECT * FROM staff_attendance ORDER BY date_key DESC")
            legacy_rows = [dict(r) for r in cursor.fetchall()]
            for lr in legacy_rows:
                cin = lr.get("check_in_time") or ""
                cout = lr.get("check_out_time") or ""
                if cin and cin != "—":
                    history.append({
                        "log_id": f"legacy_{lr.get('id')}_{lr.get('date_key')}",
                        "staff_id": lr.get("id", ""),
                        "date_key": lr.get("date_key", ""),
                        "staff_name": lr.get("staff_name", "Staff"),
                        "role_title": lr.get("role_title", "Kitchen"),
                        "shift": "",
                        "action": "Checked Out" if (cout and cout != "—") else "Checked In",
                        "event_time": cout if (cout and cout != "—") else cin,
                        "check_in_time": cin,
                        "check_out_time": cout,
                        "duration": "",
                        "timestamp": 0
                    })

        conn.close()
        return jsonify({"status": "success", "history": history})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/ops/facility", methods=["GET", "POST"])
def ops_facility():
    """Get, log, or resolve dining hall facility maintenance issues."""
    try:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        if request.method == "POST":
            data = request.get_json(force=True) or {}
            issue_id = str(data.get("id") or f"fac_{int(datetime.now().timestamp() * 1000)}")
            cursor.execute('''
                INSERT OR REPLACE INTO facility_issues (id, area, issue, priority, status, reported_at, timestamp)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (
                issue_id,
                data.get("area", "Main Dining Hall"),
                data.get("issue", "General Maintenance"),
                data.get("priority", "Normal"),
                data.get("status", "Open"),
                data.get("reported_at", datetime.now().strftime("%I:%M %p")),
                int(data.get("timestamp") or (datetime.now().timestamp() * 1000))
            ))
            conn.commit()
        cursor.execute("SELECT * FROM facility_issues ORDER BY timestamp DESC LIMIT 30")
        rows = [dict(r) for r in cursor.fetchall()]
        conn.close()
        return jsonify({"status": "success", "issues": rows})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/payments/history", methods=["GET"])
def get_payments_history():
    """Return strictly separated PhonePe/Paytm UPI payment history and Manual Pay history."""
    try:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("""
            SELECT id, token, customer_name, total, payment_method, payment_status, payment_channel, upi_ref, razorpay_payment_id, time, timestamp
            FROM live_orders
            WHERE UPPER(COALESCE(payment_status, '')) NOT IN ('PAYMENT_PENDING', 'PAYMENT_FAILED', 'PAYMENT_CANCELLED')
              AND UPPER(COALESCE(status, '')) NOT IN ('PAYMENT_PENDING', 'PAYMENT_FAILED', 'PAYMENT_CANCELLED')
            ORDER BY timestamp DESC LIMIT 100
        """)
        rows = cursor.fetchall()
        conn.close()

        upi_history = []
        manual_history = []
        for r in rows:
            d = dict(r)
            ch = str(d.get("payment_channel") or "").lower()
            pm = str(d.get("payment_method") or "").lower()
            entry = {
                "id": d["id"],
                "token": d["token"],
                "customerName": d["customer_name"],
                "amount": d["total"],
                "paymentMethod": d["payment_method"] or "Manual Pay",
                "paymentStatus": d["payment_status"] or "Paid",
                "upiRef": d.get("razorpay_payment_id") or d.get("upi_ref") or "",
                "time": d["time"],
                "timestamp": d["timestamp"]
            }
            if ch in ("upi", "razorpay") or any(k in pm for k in ["upi", "phonepe", "paytm", "razorpay"]):
                upi_history.append(entry)
            else:
                manual_history.append(entry)

        return jsonify({
            "status": "success",
            "upi_history": upi_history,
            "manual_history": manual_history
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/payments/manual", methods=["POST"])
def record_staff_manual_payment():
    """Allow Kitchen Staff to record a manual payment directly."""
    try:
        data = request.get_json(force=True) or {}
        customer_name = str(data.get("customerName") or data.get("customer_name") or "Walk-In Guest").strip() or "Walk-In Guest"
        token = str(data.get("token") or f"#M-{int(datetime.now().timestamp()) % 90 + 10}").strip().upper()
        if not token.startswith("#"):
            token = "#" + token
        amount = int(data.get("amount") or 0)
        if amount <= 0:
            return jsonify({"status": "error", "message": "Amount must be greater than 0"}), 400
        payment_method = str(data.get("paymentMethod") or "Manual Cash").strip()
        notes = str(data.get("notes") or "Staff Manual Entry").strip()
        order_id = str(data.get("id") or f"man_{int(datetime.now().timestamp() * 1000)}")
        time_str = datetime.now().strftime("%I:%M %p")
        ts = int(datetime.now().timestamp() * 1000)

        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT OR REPLACE INTO live_orders (
                id, token, user_id, username, customer_name, customer_year, customer_phone,
                items, total, time, arrival_time, arrival_minutes, payment_method, payment_status,
                payment_channel, upi_ref, counter_no, block_name, order_source, dish_ratings, status, timestamp
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            order_id, token, "staff_manual", "staff_manual", customer_name, notes, "",
            json.dumps([{"dishId": "manual_entry", "name": notes, "qty": 1, "price": amount}]),
            amount, time_str, time_str, 0, payment_method, "Paid",
            "Manual Pay", "", "Counter 1", "Main Dining Complex", "Manual Staff", "{}", "Picked Up", ts
        ))
        conn.commit()
        conn.close()
        return jsonify({
            "status": "success",
            "payment": {
                "id": order_id,
                "token": token,
                "customerName": customer_name,
                "amount": amount,
                "paymentMethod": payment_method,
                "paymentStatus": "Paid",
                "notes": notes,
                "time": time_str,
                "timestamp": ts
            }
        }), 201
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/payments/manual/<order_id>/mark-paid", methods=["POST"])
def mark_manual_payment_paid(order_id):
    """Mark a pending Pay at Counter manual order as Paid."""
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("UPDATE live_orders SET payment_status = 'Paid' WHERE id = ? OR token = ?", (order_id, order_id))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "order_id": order_id, "paymentStatus": "Paid"})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/menu", methods=["GET"])
def get_custom_menu():
    """Return staff-edited dishes, deleted dish IDs, and Today's Special config."""
    try:
        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT id, data, deleted FROM custom_dishes")
        dishes = []
        deleted_ids = []
        for r in cursor.fetchall():
            if r["deleted"]:
                deleted_ids.append(r["id"])
            else:
                try:
                    dishes.append(json.loads(r["data"]))
                except Exception:
                    pass
        cursor.execute("SELECT value FROM site_settings WHERE key = 'todays_special'")
        row = cursor.fetchone()
        special = None
        if row and row["value"]:
            try:
                special = json.loads(row["value"])
            except Exception:
                special = None
        conn.close()
        return jsonify({
            "status": "success",
            "dishes": dishes,
            "deleted_ids": deleted_ids,
            "todays_special": special
        })
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/menu/dish", methods=["POST"])
def save_custom_dish():
    """Create or update any menu dish from the Staff Portal."""
    try:
        data = request.get_json(force=True) or {}
        dish_id = str(data.get("id") or "").strip()
        if not dish_id:
            return jsonify({"status": "error", "message": "Dish id is required"}), 400
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT OR REPLACE INTO custom_dishes (id, data, deleted, updated_at)
            VALUES (?, ?, 0, ?)
        ''', (dish_id, json.dumps(data), datetime.now().strftime("%Y-%m-%d %I:%M %p")))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "dish": data})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/menu/dish/<dish_id>", methods=["DELETE"])
def delete_custom_dish(dish_id):
    """Remove a dish from the student menu."""
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT OR REPLACE INTO custom_dishes (id, data, deleted, updated_at)
            VALUES (?, '{}', 1, ?)
        ''', (dish_id, datetime.now().strftime("%Y-%m-%d %I:%M %p")))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "deleted_id": dish_id})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route("/api/menu/special", methods=["POST"])
def save_todays_special():
    """Save Staff edits to Today's Special banner and combo deal."""
    try:
        data = request.get_json(force=True) or {}
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            INSERT OR REPLACE INTO site_settings (key, value)
            VALUES ('todays_special', ?)
        ''', (json.dumps(data),))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "todays_special": data})
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

# =========================================================================
# RAZORPAY SERVER-SIDE CHECKOUT, SIGNATURE VERIFICATION & WEBHOOK ENGINE
# =========================================================================
_BASE_MENU_PRICES = {
    "todays_special_combo": 99, "veg_biryani": 110, "chicken_biryani": 150,
    "masala_dosa": 80, "idli_vada": 65, "puri_bhaji": 75, "paneer_thali": 130,
    "paneer_roti": 125, "chole_bhature": 95, "curd_rice": 70, "fried_rice": 90,
    "egg_fried_rice": 110, "hakka_noodles": 95, "chicken_roll": 110, "paneer_roll": 100,
    "pav_bhaji": 90, "samosa_chai": 40, "onion_pakoda": 50, "masala_maggi": 55,
    "sandwich": 65, "cold_coffee": 50, "mango_lassi": 60, "lime_soda": 40,
    "gulab_jamun": 45, "brownie_icecream": 95, "chicken_noodles": 125,
    "peri_peri_fries": 60, "campus_burger": 75, "chicken_burger": 95,
    "medu_vada_plate": 50, "ghee_podi_idli": 70, "rava_masala_dosa": 85,
    "special_chicken_fried_rice": 130, "south_executive_meal": 120,
    "fresh_watermelon_juice": 40, "aloo_paratha_curd": 70, "ghee_masala_uttapam": 75,
    "veg_pulao_raita": 95, "chicken_65_biryani": 165, "dal_makhani_naan": 120,
    "gobi_manchurian": 85, "egg_bhurji_pav": 75, "filter_coffee": 30,
    "oreo_chocolate_shake": 70, "paneer_cheese_sandwich": 80
}

_SANDBOX_HMAC_SECRET = secrets.token_hex(32)
_OTP_HMAC_SECRET = os.environ.get("OTP_HMAC_SECRET", "").strip() or _SANDBOX_HMAC_SECRET
OTP_EXPIRY_MS = 5 * 60 * 1000
OTP_RESEND_COOLDOWN_MS = 30 * 1000
OTP_MAX_RESENDS = 3
OTP_MAX_ATTEMPTS = 5

def _is_sms_gateway_configured():
    """Return True if an automated SMS or WhatsApp OTP gateway (Fast2SMS, Twilio SMS/WhatsApp, or Meta WhatsApp Cloud) is configured."""
    fast2sms = bool(os.environ.get("FAST2SMS_API_KEY", "").strip())
    tw_sid = os.environ.get("TWILIO_ACCOUNT_SID", "").strip()
    tw_tok = os.environ.get("TWILIO_AUTH_TOKEN", "").strip()
    twilio_sms = bool(tw_sid and tw_tok and os.environ.get("TWILIO_FROM_NUMBER", "").strip())
    twilio_wa = bool(tw_sid and tw_tok and os.environ.get("TWILIO_WHATSAPP_FROM", "").strip())
    wa_cloud = bool(
        os.environ.get("WHATSAPP_CLOUD_TOKEN", "").strip()
        and os.environ.get("WHATSAPP_PHONE_NUMBER_ID", "").strip()
    )
    return fast2sms or twilio_sms or twilio_wa or wa_cloud

def _mask_phone_number(raw_phone):
    digits = "".join(ch for ch in str(raw_phone or "") if ch.isdigit())
    if len(digits) < 4:
        return "registered mobile"
    return f"******{digits[-4:]}"

def _hash_delivery_otp(order_id, otp):
    """Compute keyed HMAC-SHA256 digest of the delivery OTP bound to order_id."""
    return hmac.new(
        _OTP_HMAC_SECRET.encode("utf-8"),
        f"{order_id}:{otp}".encode("utf-8"),
        hashlib.sha256
    ).hexdigest()

def _resolve_registered_phone(cursor, user_id, username, fallback_phone=""):
    """Fetch registered student phone from users table when missing on checkout payload."""
    clean_fallback = str(fallback_phone or "").strip()
    if len("".join(ch for ch in clean_fallback if ch.isdigit())) >= 10:
        return clean_fallback
    try:
        cursor.execute(
            "SELECT phone FROM users WHERE (id != '' AND id = ?) OR (username != '' AND LOWER(username) = LOWER(?)) LIMIT 1",
            (user_id or "", username or "")
        )
        row = cursor.fetchone()
        if row:
            reg_phone = str(row["phone"] if isinstance(row, sqlite3.Row) else row[0] or "").strip()
            if reg_phone:
                return reg_phone
    except Exception:
        pass
    return clean_fallback

def _get_razorpay_credentials():
    return (
        os.environ.get("RAZORPAY_KEY_ID", "").strip(),
        os.environ.get("RAZORPAY_KEY_SECRET", "").strip(),
        os.environ.get("RAZORPAY_WEBHOOK_SECRET", "").strip()
    )

def _get_phonepe_credentials():
    merchant_id = os.environ.get("PHONEPE_MERCHANT_ID", "").strip()
    salt_key = os.environ.get("PHONEPE_SALT_KEY", "").strip()
    salt_index = os.environ.get("PHONEPE_SALT_INDEX", "1").strip() or "1"
    env_mode = os.environ.get("PHONEPE_ENV", "UAT").strip().upper()
    base_url = "https://api.phonepe.com/apis/hermes" if env_mode in ("PROD", "PRODUCTION", "LIVE") else "https://api-preprod.phonepe.com/apis/pg-sandbox"
    return merchant_id, salt_key, salt_index, base_url, env_mode

def _get_active_gateway_provider():
    """Return 'phonepe', 'razorpay', or 'unconfigured'."""
    pp_mid, pp_salt, _, _, _ = _get_phonepe_credentials()
    if pp_mid and pp_salt:
        return "phonepe"
    rzp_id, rzp_sec, _ = _get_razorpay_credentials()
    if rzp_id and rzp_sec:
        return "razorpay"
    return "unconfigured"

def _phonepe_api_request(method, endpoint, payload_obj, salt_key, salt_index, base_url):
    """Execute signed PhonePe Business PG API v1 request with X-VERIFY checksum."""
    url = f"{base_url}{endpoint}"
    if method.upper() == "POST":
        raw_json = json.dumps(payload_obj or {})
        b64_payload = base64.b64encode(raw_json.encode("utf-8")).decode("ascii")
        digest = hashlib.sha256(f"{b64_payload}{endpoint}{salt_key}".encode("utf-8")).hexdigest()
        x_verify = f"{digest}###{salt_index}"
        body = json.dumps({"request": b64_payload}).encode("utf-8")
    else:
        digest = hashlib.sha256(f"{endpoint}{salt_key}".encode("utf-8")).hexdigest()
        x_verify = f"{digest}###{salt_index}"
        body = None

    req = urllib.request.Request(
        url,
        data=body,
        headers={
            "Content-Type": "application/json",
            "X-VERIFY": x_verify,
            "Accept": "application/json",
            "User-Agent": "SavithaCanteen/1.0"
        },
        method=method.upper()
    )
    with urllib.request.urlopen(req, timeout=12) as resp:
        raw = resp.read().decode("utf-8", errors="ignore")
        return json.loads(raw or "{}")

def _normalize_indian_phone(raw_phone):
    """Normalize phone into (e164_digits_no_plus, local_10_digits)."""
    digits = "".join(ch for ch in str(raw_phone or "") if ch.isdigit())
    if len(digits) == 11 and digits.startswith("0"):
        digits = digits[1:]
    if len(digits) == 10:
        return "91" + digits, digits
    if len(digits) > 10 and digits.startswith("91"):
        return digits, digits[-10:]
    return digits, digits[-10:] if len(digits) >= 10 else ""

def _dispatch_paid_otp_notification(order_obj, otp_plain=""):
    """Send 4-digit OTP strictly via configured SMS gateway; NEVER expose OTP, URLs, or raw SMS text in API responses."""
    otp = str(otp_plain or "").strip()
    raw_phone = (order_obj or {}).get("customerPhone") or (order_obj or {}).get("customer_phone") or ""
    e164_digits, local10 = _normalize_indian_phone(raw_phone)
    masked = _mask_phone_number(e164_digits or raw_phone)
    if not order_obj or not otp or len(e164_digits) < 10:
        return {
            "auto_sent": False,
            "channels": [],
            "masked_phone": masked,
            "sms_gateway_configured": _is_sms_gateway_configured(),
            "errors": ["Valid 10-digit student mobile number required for SMS OTP delivery"]
        }

    cust_name = str(order_obj.get("customerName") or order_obj.get("customer") or "Student").strip()
    total = int(order_obj.get("total") or 0)
    msg = (
        f"Savitha Canteen: Hi {cust_name}, payment of Rs.{total} verified! "
        f"Your 4-digit order confirmation OTP is {otp}. Valid for 5 minutes. Do not share this OTP."
    )

    sent_channels = []
    errors = []

    # 1. Fast2SMS (SMS Gateway — verifies JSON return flag, supports DLT or Quick route)
    fast2sms_key = os.environ.get("FAST2SMS_API_KEY", "").strip()
    if fast2sms_key and local10:
        try:
            f2s_route = os.environ.get("FAST2SMS_ROUTE", "q").strip() or "q"
            f2s_sender = os.environ.get("FAST2SMS_SENDER_ID", "").strip()
            f2s_tpl = os.environ.get("FAST2SMS_TEMPLATE_ID", "").strip()
            if f2s_tpl and f2s_sender:
                f2s_body = {
                    "route": "dlt",
                    "sender_id": f2s_sender,
                    "message": f2s_tpl,
                    "variables_values": otp,
                    "flash": 0,
                    "numbers": local10
                }
            else:
                f2s_body = {
                    "route": f2s_route,
                    "message": msg,
                    "language": "english",
                    "numbers": local10
                }
            req = urllib.request.Request(
                "https://www.fast2sms.com/dev/bulkV2",
                data=json.dumps(f2s_body).encode("utf-8"),
                headers={"authorization": fast2sms_key, "Content-Type": "application/json"},
                method="POST"
            )
            with urllib.request.urlopen(req, timeout=8) as resp:
                raw_resp = resp.read().decode("utf-8", errors="ignore")
                try:
                    resp_json = json.loads(raw_resp or "{}")
                except Exception:
                    resp_json = {}
                if 200 <= resp.status < 300 and resp_json.get("return") is True:
                    sent_channels.append("SMS")
                else:
                    err_txt = resp_json.get("message") or raw_resp or f"HTTP {resp.status}"
                    errors.append(f"Fast2SMS rejected: {err_txt}")
        except Exception as exc:
            errors.append(f"Fast2SMS: {exc}")

    # 2. Twilio SMS Gateway
    if "SMS" not in sent_channels:
        tw_sid = os.environ.get("TWILIO_ACCOUNT_SID", "").strip()
        tw_tok = os.environ.get("TWILIO_AUTH_TOKEN", "").strip()
        tw_sms_from = os.environ.get("TWILIO_FROM_NUMBER", "").strip()
        if tw_sid and tw_tok and tw_sms_from:
            try:
                tw_auth = base64.b64encode(f"{tw_sid}:{tw_tok}".encode("utf-8")).decode("ascii")
                tw_url = f"https://api.twilio.com/2010-04-01/Accounts/{tw_sid}/Messages.json"
                form = urllib.parse.urlencode({"From": tw_sms_from, "To": f"+{e164_digits}", "Body": msg}).encode("utf-8")
                req = urllib.request.Request(tw_url, data=form, headers={"Authorization": f"Basic {tw_auth}", "Content-Type": "application/x-www-form-urlencoded"}, method="POST")
                with urllib.request.urlopen(req, timeout=8) as resp:
                    if 200 <= resp.status < 300:
                        sent_channels.append("SMS")
            except Exception as exc:
                errors.append(f"TwilioSMS: {exc}")

    # 3. Meta WhatsApp Business Cloud API
    wa_token = os.environ.get("WHATSAPP_CLOUD_TOKEN", "").strip()
    wa_phone_id = os.environ.get("WHATSAPP_PHONE_NUMBER_ID", "").strip()
    if wa_token and wa_phone_id:
        try:
            wa_tpl = os.environ.get("WHATSAPP_TEMPLATE_NAME", "").strip()
            wa_lang = os.environ.get("WHATSAPP_TEMPLATE_LANG", "en_US").strip() or "en_US"
            if wa_tpl:
                wa_payload = {
                    "messaging_product": "whatsapp",
                    "to": e164_digits,
                    "type": "template",
                    "template": {
                        "name": wa_tpl,
                        "language": {"code": wa_lang},
                        "components": [
                            {"type": "body", "parameters": [{"type": "text", "text": otp}]}
                        ]
                    }
                }
            else:
                wa_payload = {
                    "messaging_product": "whatsapp",
                    "recipient_type": "individual",
                    "to": e164_digits,
                    "type": "text",
                    "text": {"preview_url": False, "body": msg}
                }
            wa_req = urllib.request.Request(
                f"https://graph.facebook.com/v20.0/{wa_phone_id}/messages",
                data=json.dumps(wa_payload).encode("utf-8"),
                headers={"Authorization": f"Bearer {wa_token}", "Content-Type": "application/json"},
                method="POST"
            )
            with urllib.request.urlopen(wa_req, timeout=8) as resp:
                if 200 <= resp.status < 300:
                    sent_channels.append("WhatsApp")
        except Exception as exc:
            errors.append(f"WhatsAppCloud: {exc}")

    # 4. Twilio WhatsApp API (works with free Twilio WhatsApp Sandbox too!)
    if "WhatsApp" not in sent_channels:
        tw_sid = os.environ.get("TWILIO_ACCOUNT_SID", "").strip()
        tw_tok = os.environ.get("TWILIO_AUTH_TOKEN", "").strip()
        tw_wa_from = os.environ.get("TWILIO_WHATSAPP_FROM", "").strip()
        if tw_sid and tw_tok and tw_wa_from:
            try:
                tw_auth = base64.b64encode(f"{tw_sid}:{tw_tok}".encode("utf-8")).decode("ascii")
                tw_url = f"https://api.twilio.com/2010-04-01/Accounts/{tw_sid}/Messages.json"
                from_val = tw_wa_from if tw_wa_from.startswith("whatsapp:") else f"whatsapp:{tw_wa_from}"
                form = urllib.parse.urlencode({"From": from_val, "To": f"whatsapp:+{e164_digits}", "Body": msg}).encode("utf-8")
                req = urllib.request.Request(tw_url, data=form, headers={"Authorization": f"Basic {tw_auth}", "Content-Type": "application/x-www-form-urlencoded"}, method="POST")
                with urllib.request.urlopen(req, timeout=8) as resp:
                    if 200 <= resp.status < 300:
                        sent_channels.append("WhatsApp")
            except Exception as exc:
                errors.append(f"TwilioWhatsApp: {exc}")

    return {
        "auto_sent": bool(sent_channels),
        "channels": sent_channels,
        "masked_phone": masked,
        "sms_gateway_configured": _is_sms_gateway_configured(),
        "errors": errors
    }

def _compute_server_order_total(items_data, coupon_code, cursor):
    """Compute authoritative server-side order items & payable total in INR."""
    price_map = dict(_BASE_MENU_PRICES)
    name_map = {}
    try:
        cursor.execute("SELECT id, data, deleted FROM custom_dishes")
        for r_id, r_data, r_del in cursor.fetchall():
            if r_del:
                price_map.pop(r_id, None)
            elif r_data:
                obj = json.loads(r_data)
                if obj.get("price"):
                    price_map[r_id] = max(1, int(obj["price"]))
                if obj.get("name"):
                    name_map[r_id] = str(obj["name"])
    except Exception:
        pass
    try:
        cursor.execute("SELECT value FROM site_settings WHERE key = 'todays_special'")
        sp_row = cursor.fetchone()
        if sp_row and sp_row[0]:
            sp = json.loads(sp_row[0])
            if sp.get("price"):
                price_map["todays_special_combo"] = max(1, int(sp["price"]))
            if sp.get("title"):
                name_map["todays_special_combo"] = f"Today's Special: {sp['title']}"
    except Exception:
        pass

    normalized_items = []
    subtotal = 0
    for it in (items_data or []):
        dish_id = str(it.get("dishId") or it.get("id") or "").strip()
        qty = max(1, int(it.get("qty") or 1))
        if dish_id in price_map:
            unit_price = int(price_map[dish_id])
        else:
            unit_price = max(1, int(it.get("price") or 50))
        dish_name = name_map.get(dish_id) or str(it.get("name") or dish_id or "Item")
        subtotal += unit_price * qty
        normalized_items.append({
            "dishId": dish_id,
            "name": dish_name,
            "qty": qty,
            "price": unit_price
        })

    code = str(coupon_code or "").strip().upper()
    discount = 0
    if code == "FREE10":
        discount = min(subtotal, 35)
    elif code in ("SPECIAL99", "SPECIAL50"):
        discount = min(subtotal, 99)
    elif code == "SAVITHA30" and subtotal >= 99:
        discount = 30
    elif code == "FREEDRINK" and subtotal >= 70:
        discount = 25

    final_total = max(1, subtotal - discount)
    return normalized_items, subtotal, discount, final_total

def _verify_razorpay_signature_hmac(razorpay_order_id, razorpay_payment_id, signature, key_secret):
    """Constant-time HMAC-SHA256 verification of Razorpay checkout payment signature."""
    if not razorpay_order_id or not razorpay_payment_id or not signature or not key_secret:
        return False
    msg = f"{razorpay_order_id}|{razorpay_payment_id}".encode("utf-8")
    expected = hmac.new(key_secret.encode("utf-8"), msg, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, str(signature).strip())

def _razorpay_api_request(method, path, payload, key_id, key_secret):
    """Call Razorpay REST API v1 using HTTP Basic Auth."""
    url = f"https://api.razorpay.com/v1{path}"
    body = json.dumps(payload).encode("utf-8") if payload is not None else None
    token_b64 = base64.b64encode(f"{key_id}:{key_secret}".encode("utf-8")).decode("ascii")
    req = urllib.request.Request(
        url,
        data=body,
        headers={
            "Authorization": f"Basic {token_b64}",
            "Content-Type": "application/json",
            "User-Agent": "SavithaCanteen/1.0"
        },
        method=method
    )
    with urllib.request.urlopen(req, timeout=12) as resp:
        raw = resp.read().decode("utf-8", errors="ignore")
        return json.loads(raw or "{}")

def _verify_gateway_and_issue_sms_otp(conn, order_id, rzp_order_id, rzp_payment_id, signature, verified_via, amount_paise=None, payload_obj=None, pay_method_label="UPI (Verified Gateway)"):
    """Idempotently mark payment GATEWAY_VERIFIED inside an atomic SQLite transaction and generate a 5-min 4-digit SMS OTP."""
    cursor = conn.cursor()
    cursor.execute("BEGIN IMMEDIATE")

    # 1. Prevent duplicate payment processing / reused payment references across different orders
    cursor.execute(
        "SELECT order_id, razorpay_order_id FROM verified_payments WHERE razorpay_payment_id = ?",
        (rzp_payment_id,)
    )
    dup_pay = cursor.fetchone()
    if dup_pay:
        existing_oid = dup_pay["order_id"] if isinstance(dup_pay, sqlite3.Row) else dup_pay[0]
        if order_id and existing_oid != order_id:
            conn.rollback()
            return None, "", "Duplicate payment reference: this payment ID was already used for another order", 409
        cursor.execute("SELECT * FROM live_orders WHERE id = ?", (existing_oid,))
        row = cursor.fetchone()
        if not row:
            conn.commit()
            return None, "", None, 200
        row_dict = dict(row)
        now_ms = int(datetime.now().timestamp() * 1000)
        otp_plain = ""
        if int(row_dict.get("otp_used") or 0) == 0 and str(row_dict.get("payment_status") or "").upper() != "PAID":
            otp_plain = f"{1000 + secrets.randbelow(9000)}"
            otp_hash = _hash_delivery_otp(existing_oid, otp_plain)
            otp_exp = now_ms + OTP_EXPIRY_MS
            cursor.execute('''
                UPDATE live_orders
                SET gateway_verified = 1,
                    payment_status = 'GATEWAY_VERIFIED',
                    status = 'OTP_PENDING',
                    payment_otp = '',
                    otp_hash = ?,
                    otp_expires_at = ?,
                    otp_last_sent_at = ?,
                    otp_attempts = 0,
                    otp_used = 0
                WHERE id = ?
            ''', (otp_hash, otp_exp, now_ms, existing_oid))
            cursor.execute("SELECT * FROM live_orders WHERE id = ?", (existing_oid,))
            row = cursor.fetchone()
            row_dict = dict(row)
        conn.commit()
        return _format_order_row(row_dict), otp_plain, None, 200

    # 2. Locate target order by order_id, razorpay_order_id, or gateway_qr_id
    if order_id and rzp_order_id:
        cursor.execute(
            "SELECT * FROM live_orders WHERE id = ? AND (razorpay_order_id = ? OR gateway_qr_id = ?)",
            (order_id, rzp_order_id, rzp_order_id)
        )
    elif order_id:
        cursor.execute("SELECT * FROM live_orders WHERE id = ?", (order_id,))
    elif rzp_order_id:
        cursor.execute(
            "SELECT * FROM live_orders WHERE razorpay_order_id = ? OR gateway_qr_id = ?",
            (rzp_order_id, rzp_order_id)
        )
    else:
        cursor.execute("SELECT * FROM live_orders WHERE 1 = 0")
    row = cursor.fetchone()
    if not row:
        conn.rollback()
        return None, "", "Matching gateway order not found on server", 404

    row_dict = dict(row)
    target_order_id = row_dict["id"]
    expected_paise = int(row_dict.get("total") or 0) * 100
    if amount_paise is not None and int(amount_paise) > 0 and int(amount_paise) != expected_paise:
        conn.rollback()
        return None, "", "Payment amount mismatch", 400

    # Already fully confirmed & OTP already consumed -> return idempotently without generating a new OTP
    if int(row_dict.get("otp_used") or 0) == 1 or (
        str(row_dict.get("payment_status") or "").upper() == "PAID"
        and str(row_dict.get("status") or "").upper() in ("CONFIRMED", "READY", "DELIVERED")
    ):
        conn.commit()
        return _format_order_row(row_dict), "", None, 200

    now_ms = int(datetime.now().timestamp() * 1000)
    verified_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    otp_plain = f"{1000 + secrets.randbelow(9000)}"
    otp_hash = _hash_delivery_otp(target_order_id, otp_plain)
    otp_expires_at = now_ms + OTP_EXPIRY_MS

    cursor.execute('''
        INSERT INTO verified_payments (
            razorpay_payment_id, razorpay_order_id, order_id, amount_paise, currency,
            payment_status, verified_via, signature, payload_json, created_at, timestamp
        ) VALUES (?, ?, ?, ?, 'INR', 'GATEWAY_VERIFIED', ?, ?, ?, ?, ?)
    ''', (
        rzp_payment_id, rzp_order_id, target_order_id, expected_paise,
        verified_via, signature or "", json.dumps(payload_obj or {}), verified_at, now_ms
    ))

    cursor.execute('''
        UPDATE live_orders
        SET gateway_verified = 1,
            payment_status = 'GATEWAY_VERIFIED',
            status = 'OTP_PENDING',
            razorpay_payment_id = ?,
            razorpay_signature = ?,
            upi_ref = ?,
            payment_otp = '',
            otp_hash = ?,
            otp_expires_at = ?,
            otp_resend_count = 0,
            otp_last_sent_at = ?,
            otp_attempts = 0,
            otp_used = 0,
            payment_method = ?,
            payment_channel = 'Razorpay',
            verified_at = ?
        WHERE id = ?
    ''', (
        rzp_payment_id, signature or "", rzp_payment_id,
        otp_hash, otp_expires_at, now_ms,
        pay_method_label or "UPI (Verified Gateway)", verified_at, target_order_id
    ))

    cursor.execute("SELECT * FROM live_orders WHERE id = ?", (target_order_id,))
    updated_row = cursor.fetchone()
    conn.commit()
    return (_format_order_row(dict(updated_row)) if updated_row else None), otp_plain, None, 200

@app.route("/api/razorpay/config", methods=["GET"])
def get_razorpay_config():
    """Return public Payment Gateway (PhonePe PG / Razorpay) & SMS gateway readiness status."""
    key_id, key_secret, webhook_secret = _get_razorpay_credentials()
    pp_mid, pp_salt, _, _, pp_env = _get_phonepe_credentials()
    provider = _get_active_gateway_provider()
    is_live = provider != "unconfigured"
    return jsonify({
        "status": "success",
        "configured": is_live,
        "mode": provider if is_live else "unconfigured",
        "gateway_provider": provider,
        "phonepe_env": pp_env if pp_mid else "",
        "webhook_configured": bool(webhook_secret or (pp_mid and pp_salt)),
        "sms_gateway_configured": _is_sms_gateway_configured(),
        "key_id": key_id if (key_id and key_secret) else ""
    }), 200

@app.route("/api/razorpay/create-order", methods=["POST"])
def create_razorpay_order():
    """Create PAYMENT_PENDING order and initialize PhonePe Business PG or Razorpay Dynamic UPI QR when configured."""
    key_id, key_secret, _ = _get_razorpay_credentials()
    pp_mid, pp_salt, pp_idx, pp_base_url, _ = _get_phonepe_credentials()
    provider = _get_active_gateway_provider()
    is_live_mode = provider != "unconfigured"
    sms_configured = _is_sms_gateway_configured()

    try:
        data = request.get_json(force=True) or {}
        items_data = data.get("items") or []
        if not isinstance(items_data, list) or len(items_data) == 0:
            return jsonify({"status": "error", "error": "Cart is empty"}), 400

        idempotency_key = str(data.get("idempotencyKey") or data.get("idempotency_key") or "").strip()
        user_id = str(data.get("userId") or data.get("user_id") or "usr_guest").strip()
        username = str(data.get("username") or user_id).strip()
        cust_name = str(data.get("customerName") or data.get("customer") or "Student").strip() or "Student"
        cust_year = str(data.get("customerYear") or "1st Year").strip()
        cust_phone = str(data.get("customerPhone") or "").strip()
        block_name = str(data.get("blockName") or "Main Dining Complex").strip()
        counter_no = str(data.get("counterNo") or "Counter 1").strip()
        coupon_code = str(data.get("coupon") or "").strip().upper()

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cust_phone = _resolve_registered_phone(cursor, user_id, username, cust_phone)
        masked_phone = _mask_phone_number(cust_phone)

        # Idempotency guard: avoid duplicate PAYMENT_PENDING orders on double click
        if idempotency_key:
            cursor.execute('''
                SELECT * FROM live_orders
                WHERE idempotency_key = ?
                  AND payment_status IN ('PAYMENT_PENDING', 'GATEWAY_VERIFIED')
                LIMIT 1
            ''', (idempotency_key,))
            existing_pending = cursor.fetchone()
            if existing_pending:
                ex = dict(existing_pending)
                conn.close()
                ex_provider = ex.get("gateway_provider") or provider
                ex_qr = str(ex.get("gateway_qr_data") or "")
                return jsonify({
                    "status": "success",
                    "checkout_mode": ex_provider if is_live_mode else "unconfigured",
                    "gateway_provider": ex_provider,
                    "gateway_configured": is_live_mode,
                    "sms_gateway_configured": sms_configured,
                    "masked_phone": masked_phone,
                    "key_id": key_id if (key_id and key_secret) else "",
                    "order_id": ex["id"],
                    "token": "" if str(ex["token"] or "").upper() == "PENDING" else ex["token"],
                    "razorpay_order_id": ex.get("razorpay_order_id") or "",
                    "gateway_qr_id": ex.get("gateway_qr_id") or "",
                    "qr_image_url": ex_qr if ex_qr.startswith("http") else "",
                    "qr_data": ex_qr if ex_qr and not ex_qr.startswith("http") else "",
                    "amount_paise": int(ex["total"]) * 100,
                    "currency": "INR",
                    "total": int(ex["total"]),
                    "blockName": ex.get("block_name") or block_name,
                    "counterNo": ex.get("counter_no") or counter_no,
                    "gateway_verified": bool(int(ex.get("gateway_verified") or 0)),
                    "payment_status": ex.get("payment_status") or "PAYMENT_PENDING",
                    "order_status": ex.get("status") or "PAYMENT_PENDING",
                    "reused": True
                }), 200

        norm_items, subtotal, discount, final_total = _compute_server_order_total(items_data, coupon_code, cursor)
        amount_paise = int(final_total) * 100

        now_dt = datetime.now()
        order_id = f"ord_{int(now_dt.timestamp() * 1000)}_{secrets.token_hex(2)}"
        token = "PENDING"
        time_str = now_dt.strftime("%I:%M %p")
        total_qty = sum(int(it.get("qty") or 1) for it in norm_items)
        prep_mins = min(25, max(8, 8 + total_qty * 2))
        arrival_time = data.get("arrivalTime") or ""
        ts_ms = int(now_dt.timestamp() * 1000)

        # Insert order initially as PAYMENT_PENDING with gateway_verified = 0
        cursor.execute('''
            INSERT INTO live_orders (
                id, token, user_id, username, customer_name, customer_year, customer_phone,
                items, total, time, arrival_time, arrival_minutes, payment_method, payment_status,
                payment_channel, upi_ref, counter_no, block_name, order_source, dish_ratings,
                status, timestamp, idempotency_key, gateway_verified, otp_used, gateway_provider
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PhonePe UPI', 'PAYMENT_PENDING', ?, '', ?, ?, 'Online', '{}', 'PAYMENT_PENDING', ?, ?, 0, 0, ?)
        ''', (
            order_id, token, user_id, username, cust_name, cust_year, cust_phone,
            json.dumps(norm_items), final_total, time_str, arrival_time, prep_mins,
            "PhonePe" if provider == "phonepe" else "Razorpay",
            counter_no, block_name, ts_ms, idempotency_key, provider
        ))
        conn.commit()

        rzp_order_id = ""
        gw_qr_id = ""
        qr_image_url = ""
        qr_data = ""

        if provider == "phonepe":
            public_base = os.environ.get("PUBLIC_BASE_URL", "").strip().rstrip("/") or request.url_root.rstrip("/")
            pp_payload = {
                "merchantId": pp_mid,
                "merchantTransactionId": order_id,
                "merchantUserId": user_id or "usr_guest",
                "amount": amount_paise,
                "callbackUrl": f"{public_base}/api/phonepe/callback",
                "mobileNumber": _normalize_indian_phone(cust_phone)[1] or "",
                "paymentInstrument": {"type": "UPI_QR"}
            }
            try:
                pp_res = _phonepe_api_request("POST", "/pg/v1/pay", pp_payload, pp_salt, pp_idx, pp_base_url)
                inst = ((pp_res.get("data") or {}).get("instrumentResponse") or {})
                qr_data = str(inst.get("qrData") or inst.get("intentUrl") or "").strip()
                if not pp_res.get("success") and not qr_data:
                    raise RuntimeError(pp_res.get("message") or pp_res.get("code") or "PhonePe QR initialization failed")
                gw_qr_id = order_id
            except Exception as pp_err:
                cursor.execute(
                    "UPDATE live_orders SET status = 'PAYMENT_FAILED', payment_status = 'PAYMENT_FAILED' WHERE id = ?",
                    (order_id,)
                )
                conn.commit()
                conn.close()
                return jsonify({
                    "status": "error",
                    "code": "PHONEPE_ORDER_FAILED",
                    "error": f"Failed to initialize PhonePe gateway QR: {pp_err}"
                }), 502

            cursor.execute(
                "UPDATE live_orders SET gateway_provider = 'phonepe', gateway_qr_id = ?, gateway_qr_data = ? WHERE id = ?",
                (gw_qr_id, qr_data, order_id)
            )
            conn.commit()
        elif provider == "razorpay":
            try:
                rzp_order = _razorpay_api_request("POST", "/orders", {
                    "amount": amount_paise,
                    "currency": "INR",
                    "receipt": order_id,
                    "notes": {
                        "order_id": order_id,
                        "customer_name": cust_name,
                        "delivery_location": f"{block_name} - {counter_no}"
                    }
                }, key_id, key_secret)
                rzp_order_id = str(rzp_order.get("id") or "")
                if not rzp_order_id:
                    raise RuntimeError("Razorpay did not return order id")
            except Exception as rzp_err:
                cursor.execute(
                    "UPDATE live_orders SET status = 'PAYMENT_FAILED', payment_status = 'PAYMENT_FAILED' WHERE id = ?",
                    (order_id,)
                )
                conn.commit()
                conn.close()
                return jsonify({
                    "status": "error",
                    "code": "RAZORPAY_ORDER_FAILED",
                    "error": f"Failed to create Razorpay order: {rzp_err}"
                }), 502

            # Also create a trackable Razorpay single-use UPI QR so scanning the QR verifies automatically
            try:
                qr_res = _razorpay_api_request("POST", "/payments/qr_codes", {
                    "type": "upi_qr",
                    "name": f"Savitha Canteen {order_id}",
                    "usage": "single_use",
                    "fixed_amount": True,
                    "payment_amount": amount_paise,
                    "description": f"Savitha Canteen Order {order_id}",
                    "close_by": int(datetime.now().timestamp()) + 900,
                    "notes": {
                        "order_id": order_id,
                        "razorpay_order_id": rzp_order_id
                    }
                }, key_id, key_secret)
                gw_qr_id = str(qr_res.get("id") or "")
                qr_image_url = str(qr_res.get("image_url") or "")
            except Exception:
                # QR Codes API may not be enabled on all Razorpay accounts; Razorpay Checkout still works cleanly
                gw_qr_id = ""
                qr_image_url = ""

            cursor.execute(
                "UPDATE live_orders SET gateway_provider = 'razorpay', razorpay_order_id = ?, gateway_qr_id = ?, gateway_qr_data = ? WHERE id = ?",
                (rzp_order_id, gw_qr_id, qr_image_url, order_id)
            )
            conn.commit()

        conn.close()

        return jsonify({
            "status": "success",
            "checkout_mode": "phonepe" if provider == "phonepe" else ("live" if provider == "razorpay" else "unconfigured"),
            "gateway_provider": provider,
            "gateway_configured": is_live_mode,
            "sms_gateway_configured": sms_configured,
            "masked_phone": masked_phone,
            "key_id": key_id if provider == "razorpay" else "",
            "order_id": order_id,
            "token": "",
            "razorpay_order_id": rzp_order_id,
            "gateway_qr_id": gw_qr_id,
            "qr_image_url": qr_image_url,
            "qr_data": qr_data,
            "amount_paise": amount_paise,
            "currency": "INR",
            "total": final_total,
            "discount": discount,
            "items": norm_items,
            "blockName": block_name,
            "counterNo": counter_no,
            "gateway_verified": False,
            "payment_status": "PAYMENT_PENDING",
            "order_status": "PAYMENT_PENDING"
        }), 201
    except Exception as e:
        return jsonify({"status": "error", "error": str(e)}), 500

def _notify_and_record_paid_otp(order_obj, otp_plain=""):
    """Dispatch OTP strictly via SMS gateway and persist delivery telemetry without exposing OTP."""
    notif = _dispatch_paid_otp_notification(order_obj, otp_plain)
    if order_obj and order_obj.get("id"):
        deliv_status = "AUTO_SENT" if notif.get("auto_sent") else "SMS_FAILED"
        deliv_ch = ", ".join(notif.get("channels") or []) or "SMS Gateway"
        try:
            conn = sqlite3.connect(DB_PATH)
            cur = conn.cursor()
            cur.execute(
                "UPDATE live_orders SET otp_delivery_status = ?, otp_delivery_channel = ? WHERE id = ?",
                (deliv_status, deliv_ch, order_obj["id"])
            )
            conn.commit()
            conn.close()
        except Exception:
            pass
        order_obj["otpDeliveryStatus"] = deliv_status
        order_obj["otpDeliveryChannel"] = deliv_ch
    return notif

def _issue_fresh_sms_otp_for_verified_order(conn, row_dict):
    """Issue a fresh 4-digit OTP with cooldown & resend checks for an already gateway-verified order and dispatch SMS."""
    order_id = row_dict["id"]
    if int(row_dict.get("otp_used") or 0) == 1 or (
        str(row_dict.get("payment_status") or "").upper() == "PAID"
        and str(row_dict.get("status") or "").upper() in ("CONFIRMED", "READY", "DELIVERED")
    ):
        return None, {
            "status": "error",
            "code": "ALREADY_CONFIRMED",
            "error": "This order is already paid and confirmed."
        }, 409

    if int(row_dict.get("gateway_verified") or 0) != 1:
        return None, {
            "status": "error",
            "code": "PAYMENT_NOT_VERIFIED",
            "error": "Payment not verified by payment gateway yet. Complete payment first before requesting OTP."
        }, 402

    resend_count = int(row_dict.get("otp_resend_count") or 0)
    if resend_count >= OTP_MAX_RESENDS:
        return None, {
            "status": "error",
            "code": "OTP_RESEND_LIMIT",
            "error": f"Maximum OTP resend limit ({OTP_MAX_RESENDS}) reached for this order.",
            "resends_remaining": 0
        }, 429

    now_ms = int(datetime.now().timestamp() * 1000)
    last_sent = int(row_dict.get("otp_last_sent_at") or 0)
    elapsed_ms = now_ms - last_sent
    if last_sent > 0 and elapsed_ms < OTP_RESEND_COOLDOWN_MS:
        wait_sec = max(1, (OTP_RESEND_COOLDOWN_MS - elapsed_ms + 999) // 1000)
        return None, {
            "status": "error",
            "code": "OTP_COOLDOWN",
            "retry_after_seconds": wait_sec,
            "error": f"Please wait {wait_sec}s before requesting another OTP."
        }, 429

    new_otp = f"{1000 + secrets.randbelow(9000)}"
    new_hash = _hash_delivery_otp(order_id, new_otp)
    new_exp = now_ms + OTP_EXPIRY_MS
    new_resend_count = resend_count + 1
    cur = conn.cursor()
    cust_phone = _resolve_registered_phone(cur, row_dict.get("user_id"), row_dict.get("username"), row_dict.get("customer_phone"))
    cur.execute('''
        UPDATE live_orders
        SET payment_otp = '',
            otp_hash = ?,
            otp_expires_at = ?,
            otp_resend_count = ?,
            otp_last_sent_at = ?,
            otp_attempts = 0,
            otp_used = 0,
            customer_phone = ?
        WHERE id = ?
    ''', (new_hash, new_exp, new_resend_count, now_ms, cust_phone, order_id))
    conn.commit()
    cur.execute("SELECT * FROM live_orders WHERE id = ?", (order_id,))
    updated_row = cur.fetchone()
    ord_obj = _format_order_row(dict(updated_row))
    notif = _notify_and_record_paid_otp(ord_obj, new_otp)
    if not notif.get("auto_sent"):
        return None, {
            "status": "error",
            "code": "SMS_DISPATCH_FAILED",
            "error": "Unable to deliver OTP via SMS gateway. " + ("; ".join(notif.get("errors") or []) or "Check SMS gateway configuration."),
            "otp_notification": notif
        }, 502

    ch_label = " / ".join(notif.get("channels") or []) or "SMS / WhatsApp"
    return {
        "status": "otp_sent",
        "gateway_verified": True,
        "order_id": order_id,
        "masked_phone": notif.get("masked_phone") or _mask_phone_number(cust_phone),
        "resends_remaining": max(0, OTP_MAX_RESENDS - new_resend_count),
        "cooldown_seconds": OTP_RESEND_COOLDOWN_MS // 1000,
        "expires_in_seconds": OTP_EXPIRY_MS // 1000,
        "expires_at": new_exp,
        "otp_notification": notif,
        "message": f"4-digit OTP sent to {notif.get('masked_phone') or 'your registered mobile number'} via {ch_label}. Valid for 5 minutes."
    }, None, 200

@app.route("/api/payments/check-and-send-otp", methods=["POST"])
@app.route("/api/orders/<order_id>/send-otp", methods=["POST"])
@app.route("/api/orders/<order_id>/resend-otp", methods=["POST"])
def check_payment_and_send_otp(order_id=None):
    """Verify actual merchant payment (PhonePe PG or Razorpay QR/Orders API) and dispatch 4-digit SMS OTP."""
    try:
        data = request.get_json(silent=True) or {}
        auto_poll = bool(data.get("auto_poll"))
        target_order_id = str(order_id or data.get("order_id") or "").strip()
        if not target_order_id:
            return jsonify({"status": "error", "error": "Missing order_id"}), 400

        provider = _get_active_gateway_provider()
        key_id, key_secret, _ = _get_razorpay_credentials()
        pp_mid, pp_salt, pp_idx, pp_base_url, _ = _get_phonepe_credentials()

        if provider == "unconfigured" or not _is_sms_gateway_configured():
            missing = []
            if provider == "unconfigured":
                missing.append("Payment Gateway keys (PHONEPE_MERCHANT_ID + PHONEPE_SALT_KEY, or RAZORPAY_KEY_ID + RAZORPAY_KEY_SECRET)")
            if not _is_sms_gateway_configured():
                missing.append("SMS / WhatsApp Gateway credentials (FAST2SMS_API_KEY, TWILIO_FROM_NUMBER/TWILIO_WHATSAPP_FROM, or WHATSAPP_CLOUD_TOKEN)")
            return jsonify({
                "status": "error",
                "code": "GATEWAY_OR_SMS_NOT_CONFIGURED",
                "gateway_configured": provider != "unconfigured",
                "gateway_provider": provider,
                "sms_gateway_configured": _is_sms_gateway_configured(),
                "error": f"Automatic QR payment verification requires .env configuration for: {' and '.join(missing)}."
            }), 503

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute("SELECT * FROM live_orders WHERE id = ?", (target_order_id,))
        row = cur.fetchone()
        if not row:
            conn.close()
            return jsonify({"status": "error", "error": "Order not found"}), 404

        row_dict = dict(row)
        if int(row_dict.get("otp_used") or 0) == 1 or (
            str(row_dict.get("payment_status") or "").upper() == "PAID"
            and str(row_dict.get("status") or "").upper() in ("CONFIRMED", "READY", "DELIVERED")
        ):
            conn.close()
            return jsonify({"status": "error", "code": "ALREADY_CONFIRMED", "error": "This order is already confirmed."}), 409

        # If already gateway-verified and OTP is still active & valid, auto_poll returns 200 idempotently without spamming SMS
        if int(row_dict.get("gateway_verified") or 0) == 1:
            now_ms = int(datetime.now().timestamp() * 1000)
            exp_ms = int(row_dict.get("otp_expires_at") or 0)
            has_active_otp = bool(str(row_dict.get("otp_hash") or "").strip()) and exp_ms > now_ms
            if auto_poll and has_active_otp:
                masked = _mask_phone_number(row_dict.get("customer_phone") or "")
                last_sent = int(row_dict.get("otp_last_sent_at") or 0)
                wait_sec = max(0, (OTP_RESEND_COOLDOWN_MS - (now_ms - last_sent) + 999) // 1000) if last_sent > 0 else 0
                conn.close()
                return jsonify({
                    "status": "otp_sent",
                    "already_dispatched": True,
                    "gateway_verified": True,
                    "order_id": target_order_id,
                    "masked_phone": masked,
                    "cooldown_seconds": wait_sec,
                    "expires_in_seconds": max(1, (exp_ms - now_ms) // 1000),
                    "resends_remaining": max(0, OTP_MAX_RESENDS - int(row_dict.get("otp_resend_count") or 0)),
                    "message": f"Payment verified! Enter the 4-digit OTP sent to {masked} via SMS (valid for 5 minutes)."
                }), 200

            resp_payload, err_payload, err_code = _issue_fresh_sms_otp_for_verified_order(conn, row_dict)
            conn.close()
            if err_payload:
                return jsonify(err_payload), err_code
            return jsonify(resp_payload), 200

        # Gateway not verified yet -> actively check active gateway status API
        order_gw = str(row_dict.get("gateway_provider") or provider).lower()
        rzp_order_id = str(row_dict.get("razorpay_order_id") or "").strip()
        gw_qr_id = str(row_dict.get("gateway_qr_id") or "").strip()

        verified_payment_id = ""
        verified_amount_paise = None
        verified_payload = None
        verified_via = ""
        pay_method_label = "PhonePe UPI"

        if order_gw == "phonepe" and pp_mid and pp_salt:
            tx_id = gw_qr_id or target_order_id
            try:
                pp_status = _phonepe_api_request(
                    "GET",
                    f"/pg/v1/status/{pp_mid}/{tx_id}",
                    None,
                    pp_salt,
                    pp_idx,
                    pp_base_url
                )
            except Exception as pp_err:
                conn.close()
                return jsonify({"status": "error", "verified": False, "error": f"PhonePe status check failed: {pp_err}"}), 502

            pp_data = pp_status.get("data") or {}
            if pp_status.get("success") and str(pp_status.get("code") or "").upper() == "PAYMENT_SUCCESS" and str(pp_data.get("state") or "").upper() == "COMPLETED":
                verified_payment_id = str(pp_data.get("transactionId") or tx_id)
                verified_amount_paise = pp_data.get("amount")
                verified_payload = pp_status
                verified_via = "phonepe_status_api"
                pay_method_label = "PhonePe PG UPI (Verified)"
        elif key_id and key_secret:
            captured_payment = None
            try:
                if gw_qr_id:
                    qr_pays = _razorpay_api_request("GET", f"/payments/qr_codes/{gw_qr_id}/payments", None, key_id, key_secret)
                    for pay_item in (qr_pays.get("items") or []):
                        if str(pay_item.get("status") or "").lower() == "captured":
                            captured_payment = pay_item
                            break
                if not captured_payment and rzp_order_id:
                    payments_res = _razorpay_api_request("GET", f"/orders/{rzp_order_id}/payments", None, key_id, key_secret)
                    for pay_item in (payments_res.get("items") or []):
                        if str(pay_item.get("status") or "").lower() == "captured":
                            captured_payment = pay_item
                            break
            except Exception as rzp_err:
                conn.close()
                return jsonify({"status": "error", "verified": False, "error": f"Gateway status check failed: {rzp_err}"}), 502

            if captured_payment:
                verified_payment_id = str(captured_payment.get("id") or "")
                verified_amount_paise = captured_payment.get("amount")
                verified_payload = captured_payment
                verified_via = "razorpay_qr_payments_api" if gw_qr_id and not rzp_order_id else "razorpay_payments_api"
                pay_method_label = f"{str(captured_payment.get('method') or 'UPI').upper()} (Razorpay Verified)"
        else:
            conn.close()
            return jsonify({
                "status": "error",
                "verified": False,
                "code": "NO_GATEWAY_ORDER",
                "error": "No live gateway transaction found for this order."
            }), 402

        if not verified_payment_id:
            conn.close()
            return jsonify({
                "status": "error",
                "verified": False,
                "code": "PAYMENT_NOT_VERIFIED",
                "error": "Payment is not verified by the payment gateway yet."
            }), 402

        ord_obj, otp_plain, err_msg, code = _verify_gateway_and_issue_sms_otp(
            conn,
            order_id=target_order_id,
            rzp_order_id=rzp_order_id or gw_qr_id,
            rzp_payment_id=verified_payment_id,
            signature="gateway_poll_captured",
            verified_via=verified_via,
            amount_paise=verified_amount_paise,
            payload_obj=verified_payload,
            pay_method_label=pay_method_label
        )
        conn.close()
        if err_msg:
            return jsonify({"status": "error", "verified": False, "error": err_msg}), code

        notif = _notify_and_record_paid_otp(ord_obj, otp_plain)
        if not notif.get("auto_sent"):
            return jsonify({
                "status": "error",
                "code": "SMS_DISPATCH_FAILED",
                "error": "Payment verified, but SMS gateway could not send OTP. " + ("; ".join(notif.get("errors") or []) or ""),
                "otp_notification": notif
            }), 502

        ch_label = " / ".join(notif.get("channels") or []) or "SMS / WhatsApp"
        return jsonify({
            "status": "otp_sent",
            "gateway_verified": True,
            "order_id": target_order_id,
            "masked_phone": notif.get("masked_phone") or "",
            "resends_remaining": OTP_MAX_RESENDS,
            "cooldown_seconds": OTP_RESEND_COOLDOWN_MS // 1000,
            "expires_in_seconds": OTP_EXPIRY_MS // 1000,
            "otp_notification": notif,
            "message": f"Payment verified! 4-digit OTP sent to {notif.get('masked_phone') or 'your registered mobile number'} via {ch_label}."
        }), 200
    except Exception as e:
        return jsonify({"status": "error", "error": str(e)}), 500

@app.route("/api/payments/confirm-otp", methods=["POST"])
@app.route("/api/orders/verify-otp", methods=["POST"])
def verify_order_payment_by_otp():
    """Verify student's 4-digit SMS OTP securely on server (checks gateway verification, expiry, attempts, reuse) and confirm order."""
    try:
        data = request.get_json(force=True) or {}
        raw_otp = str(data.get("otp") or "").strip()
        if len(raw_otp) != 4 or not raw_otp.isdigit():
            return jsonify({
                "status": "error",
                "verified": False,
                "error": "Invalid OTP. Please enter the 4-digit numeric OTP."
            }), 400

        order_id = str(data.get("order_id") or "").strip()
        if not order_id:
            return jsonify({"status": "error", "verified": False, "error": "Missing order_id"}), 400

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row
        cur = conn.cursor()
        cur.execute("SELECT * FROM live_orders WHERE id = ? LIMIT 1", (order_id,))
        row = cur.fetchone()
        if not row:
            conn.close()
            return jsonify({"status": "error", "verified": False, "error": "Order not found"}), 404

        row_dict = dict(row)
        if int(row_dict.get("gateway_verified") or 0) != 1:
            conn.close()
            if _get_active_gateway_provider() == "unconfigured" or not _is_sms_gateway_configured():
                return jsonify({
                    "status": "error",
                    "verified": False,
                    "code": "GATEWAY_OR_SMS_NOT_CONFIGURED",
                    "error": "Online payment gateway & SMS/WhatsApp credentials are not configured in server .env yet."
                }), 503
            return jsonify({
                "status": "error",
                "verified": False,
                "code": "PAYMENT_NOT_VERIFIED",
                "error": "Payment is not verified by the payment gateway yet."
            }), 402

        if int(row_dict.get("otp_used") or 0) == 1 or (
            str(row_dict.get("payment_status") or "").upper() == "PAID"
            and str(row_dict.get("status") or "").upper() in ("CONFIRMED", "READY", "DELIVERED")
        ):
            conn.close()
            return jsonify({
                "status": "error",
                "verified": False,
                "code": "OTP_ALREADY_USED",
                "error": "This OTP has already been used and the order is already confirmed."
            }), 409

        attempts = int(row_dict.get("otp_attempts") or 0)
        if attempts >= OTP_MAX_ATTEMPTS:
            conn.close()
            return jsonify({
                "status": "error",
                "verified": False,
                "code": "OTP_ATTEMPTS_EXCEEDED",
                "error": "Too many invalid OTP attempts. Please request a new OTP."
            }), 429

        now_ms = int(datetime.now().timestamp() * 1000)
        expires_at = int(row_dict.get("otp_expires_at") or 0)
        if expires_at <= 0 or now_ms > expires_at:
            conn.close()
            return jsonify({
                "status": "error",
                "verified": False,
                "code": "OTP_EXPIRED",
                "error": "OTP expired. Please request a new OTP."
            }), 410

        stored_hash = str(row_dict.get("otp_hash") or "").strip()
        expected_hash = _hash_delivery_otp(order_id, raw_otp)
        if not stored_hash or not hmac.compare_digest(expected_hash, stored_hash):
            cur.execute("UPDATE live_orders SET otp_attempts = COALESCE(otp_attempts, 0) + 1 WHERE id = ?", (order_id,))
            conn.commit()
            conn.close()
            return jsonify({
                "status": "error",
                "verified": False,
                "error": "Invalid OTP. Please try again."
            }), 400

        existing_tok = str(row_dict.get("token") or "").strip()
        issued_token = existing_tok if (existing_tok and existing_tok.upper() != "PENDING") else f"#{['A', 'B', 'C', 'D'][secrets.randbelow(4)]}-{10 + secrets.randbelow(89)}"
        otp_verified_at = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        cur.execute('''
            UPDATE live_orders
            SET token = ?,
                payment_status = 'PAID',
                status = 'CONFIRMED',
                otp_used = 1,
                payment_otp = '',
                otp_hash = '',
                otp_verified_at = ?,
                otp_attempts = 0
            WHERE id = ?
        ''', (issued_token, otp_verified_at, order_id))
        cur.execute(
            "UPDATE verified_payments SET payment_status = 'PAID' WHERE order_id = ?",
            (order_id,)
        )
        conn.commit()
        cur.execute("SELECT * FROM live_orders WHERE id = ?", (order_id,))
        updated_row = cur.fetchone()
        conn.close()

        ord_obj = _format_order_row(dict(updated_row))
        return jsonify({
            "status": "success",
            "verified": True,
            "payment_status": "PAID",
            "order_status": "CONFIRMED",
            "otp_verified_at": otp_verified_at,
            "message": "Payment Successful! Order Confirmed.",
            "order": ord_obj
        }), 200
    except Exception as e:
        return jsonify({"status": "error", "verified": False, "error": str(e)}), 500

@app.route("/api/razorpay/sandbox-complete", methods=["POST"])
def complete_razorpay_sandbox_payment():
    """Disabled: static UPI ID / UTR or simulated checkout confirmation is not allowed."""
    return jsonify({
        "status": "error",
        "verified": False,
        "code": "SANDBOX_DISABLED",
        "error": "Static UPI ID / UTR or simulated confirmation is disabled. Payment must be verified via a genuine payment gateway and 4-digit SMS OTP."
    }), 403

@app.route("/api/razorpay/verify", methods=["POST"])
def verify_razorpay_payment():
    """Verify Razorpay HMAC signature on server, mark gateway_verified, and send 4-digit OTP strictly via SMS."""
    _, key_secret, _ = _get_razorpay_credentials()
    if not key_secret:
        return jsonify({"status": "error", "verified": False, "error": "Razorpay secret not configured"}), 503
    if not _is_sms_gateway_configured():
        return jsonify({
            "status": "error",
            "verified": False,
            "code": "SMS_GATEWAY_NOT_CONFIGURED",
            "error": "SMS gateway is not configured on the server (FAST2SMS_API_KEY or Twilio credentials required)."
        }), 503

    try:
        data = request.get_json(force=True) or {}
        order_id = str(data.get("order_id") or "").strip()
        rzp_order_id = str(data.get("razorpay_order_id") or "").strip()
        rzp_payment_id = str(data.get("razorpay_payment_id") or "").strip()
        rzp_signature = str(data.get("razorpay_signature") or "").strip()

        if not rzp_order_id or not rzp_payment_id or not rzp_signature:
            return jsonify({"status": "error", "verified": False, "error": "Missing Razorpay payment fields"}), 400

        conn = sqlite3.connect(DB_PATH)
        conn.row_factory = sqlite3.Row

        # Verify cryptographic HMAC-SHA256 signature before trusting payment
        if not _verify_razorpay_signature_hmac(rzp_order_id, rzp_payment_id, rzp_signature, key_secret):
            cursor = conn.cursor()
            cursor.execute(
                "UPDATE live_orders SET payment_status = 'PAYMENT_FAILED', status = 'PAYMENT_FAILED' WHERE (id = ? OR razorpay_order_id = ?) AND payment_status = 'PAYMENT_PENDING'",
                (order_id, rzp_order_id)
            )
            conn.commit()
            conn.close()
            return jsonify({"status": "error", "verified": False, "error": "Invalid Razorpay payment signature"}), 400

        order_obj, otp_plain, err_msg, code = _verify_gateway_and_issue_sms_otp(
            conn,
            order_id=order_id,
            rzp_order_id=rzp_order_id,
            rzp_payment_id=rzp_payment_id,
            signature=rzp_signature,
            verified_via="checkout_signature",
            payload_obj=data,
            pay_method_label=str(data.get("payment_label") or "Razorpay Online").strip()
        )
        conn.close()
        if err_msg:
            return jsonify({"status": "error", "verified": False, "error": err_msg}), code

        notif = _notify_and_record_paid_otp(order_obj, otp_plain) if otp_plain else {"auto_sent": False, "masked_phone": ""}
        if otp_plain and not notif.get("auto_sent"):
            return jsonify({
                "status": "error",
                "verified": False,
                "code": "SMS_DISPATCH_FAILED",
                "error": "Payment verified, but SMS OTP delivery failed: " + ("; ".join(notif.get("errors") or []) or "Check SMS gateway"),
                "otp_notification": notif
            }), 502

        return jsonify({
            "status": "otp_sent",
            "gateway_verified": True,
            "verified": False,
            "payment_status": order_obj.get("paymentStatus") or "GATEWAY_VERIFIED",
            "order_status": order_obj.get("status") or "OTP_PENDING",
            "order_id": order_obj.get("id") or order_id,
            "masked_phone": notif.get("masked_phone") or "",
            "expires_in_seconds": OTP_EXPIRY_MS // 1000,
            "cooldown_seconds": OTP_RESEND_COOLDOWN_MS // 1000,
            "resends_remaining": max(0, OTP_MAX_RESENDS - int(order_obj.get("otpResendCount") or 0)),
            "otp_notification": notif,
            "message": f"Payment verified! Enter the 4-digit OTP sent to {notif.get('masked_phone') or 'your registered mobile number'}.",
            "order": order_obj
        }), 200
    except Exception as e:
        return jsonify({"status": "error", "verified": False, "error": str(e)}), 500

@app.route("/api/razorpay/mark-failed", methods=["POST"])
def mark_razorpay_payment_failed():
    """Mark an unconfirmed PAYMENT_PENDING order as PAYMENT_FAILED or PAYMENT_CANCELLED."""
    try:
        data = request.get_json(force=True) or {}
        order_id = str(data.get("order_id") or "").strip()
        rzp_order_id = str(data.get("razorpay_order_id") or "").strip()
        reason_status = str(data.get("status") or "PAYMENT_FAILED").strip().upper()
        if reason_status not in ("PAYMENT_FAILED", "PAYMENT_CANCELLED"):
            reason_status = "PAYMENT_FAILED"

        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute('''
            UPDATE live_orders
            SET payment_status = ?, status = ?
            WHERE (id = ? OR (razorpay_order_id != '' AND razorpay_order_id = ?))
              AND payment_status = 'PAYMENT_PENDING'
        ''', (reason_status, reason_status, order_id, rzp_order_id))
        affected = cursor.rowcount
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "updated": affected, "order_status": reason_status}), 200
    except Exception as e:
        return jsonify({"status": "error", "error": str(e)}), 500

@app.route("/api/razorpay/webhook", methods=["POST"])
def razorpay_webhook():
    """Verify Razorpay webhook signature (X-Razorpay-Signature) and update order/payment status idempotently."""
    _, key_secret, webhook_secret = _get_razorpay_credentials()
    secret_to_use = webhook_secret or key_secret
    if not secret_to_use:
        return jsonify({"status": "error", "error": "Webhook secret not configured"}), 503

    raw_body = request.get_data(cache=False, as_text=False) or b""
    sig_header = str(request.headers.get("X-Razorpay-Signature") or "").strip()
    if not sig_header:
        return jsonify({"status": "error", "error": "Missing X-Razorpay-Signature header"}), 400

    expected_sig = hmac.new(secret_to_use.encode("utf-8"), raw_body, hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected_sig, sig_header):
        return jsonify({"status": "error", "error": "Invalid webhook signature"}), 401

    try:
        event_payload = json.loads(raw_body.decode("utf-8") or "{}")
    except Exception:
        return jsonify({"status": "error", "error": "Invalid JSON webhook payload"}), 400

    event_name = str(event_payload.get("event") or "").strip()
    payload_wrap = event_payload.get("payload") or {}
    payment_entity = (payload_wrap.get("payment") or {}).get("entity") or {}
    order_entity = (payload_wrap.get("order") or {}).get("entity") or {}
    qr_entity = (payload_wrap.get("qr_code") or {}).get("entity") or {}

    rzp_payment_id = str(payment_entity.get("id") or "").strip()
    rzp_order_id = str(payment_entity.get("order_id") or order_entity.get("id") or qr_entity.get("id") or "").strip()
    note_order_id = str(
        (payment_entity.get("notes") or {}).get("order_id")
        or (order_entity.get("notes") or {}).get("order_id")
        or (qr_entity.get("notes") or {}).get("order_id")
        or ""
    ).strip()
    amount_paise = payment_entity.get("amount") or order_entity.get("amount_paid")

    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row

    if event_name in ("payment.captured", "order.paid", "qr_code.credited") and rzp_payment_id and (rzp_order_id or note_order_id):
        pay_method = str(payment_entity.get("method") or "UPI").upper()
        order_obj, otp_plain, err_msg, code = _verify_gateway_and_issue_sms_otp(
            conn,
            order_id=note_order_id or None,
            rzp_order_id=rzp_order_id,
            rzp_payment_id=rzp_payment_id,
            signature=sig_header,
            verified_via=f"webhook:{event_name}",
            amount_paise=amount_paise,
            payload_obj=event_payload,
            pay_method_label=f"{pay_method} (Razorpay Webhook)"
        )
        conn.close()
        if err_msg:
            return jsonify({"status": "error", "error": err_msg}), code
        if order_obj and otp_plain:
            _notify_and_record_paid_otp(order_obj, otp_plain)
        return jsonify({"status": "success", "event": event_name, "order": order_obj}), 200

    if event_name == "payment.failed" and (rzp_order_id or note_order_id):
        cursor = conn.cursor()
        cursor.execute('''
            UPDATE live_orders
            SET payment_status = 'PAYMENT_FAILED', status = 'PAYMENT_FAILED'
            WHERE (id = ? OR razorpay_order_id = ?) AND payment_status = 'PAYMENT_PENDING'
        ''', (note_order_id, rzp_order_id))
        conn.commit()
        conn.close()
        return jsonify({"status": "success", "event": event_name, "handled": True}), 200

    conn.close()
    return jsonify({"status": "success", "event": event_name, "ignored": True}), 200

@app.route("/api/phonepe/callback", methods=["POST"])
def phonepe_webhook_callback():
    """Verify signed PhonePe Business PG S2S callback (X-VERIFY), mark gateway_verified, and dispatch SMS OTP."""
    _, pp_salt, pp_idx, _, _ = _get_phonepe_credentials()
    if not pp_salt:
        return jsonify({"status": "error", "error": "PhonePe salt key not configured"}), 503

    try:
        body = request.get_json(force=True) or {}
        b64_resp = str(body.get("response") or "").strip()
        sig_header = str(request.headers.get("X-VERIFY") or "").strip()
        if not b64_resp or not sig_header:
            return jsonify({"status": "error", "error": "Missing PhonePe callback response or X-VERIFY header"}), 400

        expected_digest = hashlib.sha256(f"{b64_resp}{pp_salt}".encode("utf-8")).hexdigest()
        expected_sig = f"{expected_digest}###{pp_idx}"
        if not hmac.compare_digest(expected_sig, sig_header):
            return jsonify({"status": "error", "error": "Invalid PhonePe callback X-VERIFY signature"}), 401

        decoded = json.loads(base64.b64decode(b64_resp).decode("utf-8"))
        pp_data = decoded.get("data") or {}
        tx_id = str(pp_data.get("merchantTransactionId") or "").strip()
        pp_pay_id = str(pp_data.get("transactionId") or tx_id).strip()
        amount_paise = pp_data.get("amount")

        if decoded.get("success") and str(decoded.get("code") or "").upper() == "PAYMENT_SUCCESS" and str(pp_data.get("state") or "").upper() == "COMPLETED" and tx_id:
            conn = sqlite3.connect(DB_PATH)
            conn.row_factory = sqlite3.Row
            order_obj, otp_plain, err_msg, code = _verify_gateway_and_issue_sms_otp(
                conn,
                order_id=tx_id,
                rzp_order_id=tx_id,
                rzp_payment_id=pp_pay_id,
                signature=sig_header,
                verified_via="phonepe_s2s_callback",
                amount_paise=amount_paise,
                payload_obj=decoded,
                pay_method_label="PhonePe PG UPI (Verified)"
            )
            conn.close()
            if err_msg:
                return jsonify({"status": "error", "error": err_msg}), code
            if order_obj and otp_plain:
                _notify_and_record_paid_otp(order_obj, otp_plain)
            return jsonify({"status": "success", "order": order_obj}), 200

        return jsonify({"status": "success", "handled": False, "code": decoded.get("code")}), 200
    except Exception as e:
        return jsonify({"status": "error", "error": str(e)}), 500

@app.route("/api/network-info", methods=["GET"])
def get_network_info():
    import socket
    local_ip = "127.0.0.1"
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        local_ip = s.getsockname()[0]
        s.close()
    except Exception:
        pass
    if not local_ip or local_ip.startswith("127.") or local_ip.startswith("169.254."):
        try:
            for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
                cand = info[4][0]
                if cand and not cand.startswith("127.") and not cand.startswith("169.254."):
                    local_ip = cand
                    break
        except Exception:
            pass
    port = int(os.environ.get("PORT", 5000))
    lan_url = f"http://{local_ip}:{port}"
    return jsonify({
        "status": "success",
        "local_ip": local_ip,
        "port": port,
        "lan_url": lan_url,
        "login_url": f"{lan_url}/?login=1",
        "device_tip": "Connect any phone or other laptop to the same Wi-Fi and scan QR to open Login."
    }), 200

def run_server(port=None, host="0.0.0.0"):
    import socket
    if port is None:
        port = int(os.environ.get("PORT", 5000))

    def is_port_in_use(p):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            return s.connect_ex(("127.0.0.1", p)) == 0

    actual_port = port
    if is_port_in_use(actual_port):
        print(f"[!] Notice: Port {actual_port} is already in use.")
        for test_port in range(actual_port + 1, actual_port + 11):
            if not is_port_in_use(test_port):
                actual_port = test_port
                break
        print(f"[*] Automatically switching to available port: {actual_port}")

    local_ip = "127.0.0.1"
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        local_ip = s.getsockname()[0]
        s.close()
    except Exception:
        pass

    print("=" * 70)
    print("      SAVITHA CANTEEN - CAMPUS DINING & KITCHEN AI SERVER")
    print("=" * 70)
    print(f"[*] Main Web App:     http://127.0.0.1:{actual_port}")
    print(f"[*] Phone / Other PC: http://{local_ip}:{actual_port}")
    print(f"[*] API Health:       http://127.0.0.1:{actual_port}/api/health")
    print(f"[*] API Network Info: http://127.0.0.1:{actual_port}/api/network-info")
    print(f"[*] Model Loaded:     {best_model is not None} (Random Forest Regressor)")
    print("=" * 70)
    print("Press CTRL+C in this terminal to stop the server.")
    print("=" * 70)

    try:
        app.run(host=host, port=actual_port, debug=False)
    except KeyboardInterrupt:
        print("\n[*] Server stopped cleanly. Thank you for using Savitha Canteen AI!")
        sys.exit(0)

if __name__ == "__main__":
    run_server()

