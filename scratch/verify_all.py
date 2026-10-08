# -*- coding: utf-8 -*-
"""
Verification script for Savitha Canteen Food Demand & Ordering System.
Validates:
1. Presence of Pranathi Kurpad in index.html & frontend/index.html
2. Correct LinkedIn links for both Parinitha.S and Pranathi Kurpad
3. Valid images (assets/pranathi.jpg, assets/parinitha.jpg, assets/logo.png)
4. Flask App import and database health
5. API endpoints health simulation
"""
import os
import sys

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
os.chdir(BASE_DIR)
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

errors = []

print("=" * 60)
print("RUNNING COMPLETE VERIFICATION CHECK")
print("=" * 60)

# Check 1: Images
for img in ["assets/pranathi.jpg", "frontend/assets/pranathi.jpg", "assets/parinitha.jpg", "frontend/assets/parinitha.jpg"]:
    if os.path.exists(img) and os.path.getsize(img) > 1000:
        print(f"[OK] Image found: {img} ({os.path.getsize(img)} bytes)")
    else:
        errors.append(f"Image missing or too small: {img}")

# Check 2: HTML files content
for html in ["index.html", "frontend/index.html"]:
    with open(html, "r", encoding="utf-8") as f:
        c = f.read()
    
    checks = [
        ("Pranathi Kurpad", "Pranathi Kurpad present"),
        ("Parinitha.S", "Parinitha.S present"),
        ("https://www.linkedin.com/in/pranathi-kurpad", "Pranathi LinkedIn link present"),
        ("https://www.linkedin.com/in/pari-parinitha-s-6196b8354", "Parinitha LinkedIn link present"),
        ("assets/pranathi.jpg", "Pranathi photo referenced"),
        ("assets/parinitha.jpg", "Parinitha photo referenced"),
        ("Web Developer", "Web Developer role present"),
        ("Lead Developer", "Lead Developer role present"),
        ("Designed &amp; Developed by", "Footer credit present")
    ]
    for pattern, name in checks:
        if pattern in c:
            print(f"[OK] {html}: {name}")
        else:
            errors.append(f"{html}: missing '{pattern}' ({name})")

# Check 3: Backend app import and health
try:
    from backend.app import app, best_model
    print(f"[OK] Flask app imported cleanly. Best model loaded: {best_model is not None}")
    client = app.test_client()
    
    # Test index route
    res = client.get("/")
    if res.status_code == 200 and b"Pranathi Kurpad" in res.data:
        print("[OK] GET / serves 200 with Pranathi Kurpad rendered")
    else:
        errors.append(f"GET / returned status {res.status_code} or missing Pranathi")

    # Test health route
    res = client.get("/api/health")
    if res.status_code == 200 and res.json.get("status") == "healthy":
        print("[OK] GET /api/health returned 200 healthy")
    else:
        errors.append(f"GET /api/health returned {res.status_code}")

    # Test feedback route
    res = client.get("/api/feedback")
    if res.status_code == 200:
        print(f"[OK] GET /api/feedback returned 200 ({len(res.json.get('feedback', []))} reviews)")
    else:
        errors.append(f"GET /api/feedback returned {res.status_code}")

    # Test network-info route
    res = client.get("/api/network-info")
    if res.status_code == 200:
        print(f"[OK] GET /api/network-info returned 200 (LAN: {res.json.get('lan_url')})")
    else:
        errors.append(f"GET /api/network-info returned {res.status_code}")

except Exception as ex:
    errors.append(f"Backend app import/test error: {ex}")

print("=" * 60)
if not errors:
    print("ALL VERIFICATION CHECKS PASSED WITH ZERO ERRORS!")
else:
    print(f"FAILED WITH {len(errors)} ERRORS:")
    for err in errors:
        print(f"  [X] {err}")
print("=" * 60)
