from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, Customer, Reservation, init_db
import os
import random
from datetime import datetime

app = Flask(__name__)
CORS(app)

# =========================
# Configure DB for PostgreSQL
# =========================
# Use environment variable DATABASE_URL if set (for deployment)
# Otherwise, fallback to local PostgreSQL
DATABASE_URL = os.environ.get(
    'DATABASE_URL',
    'postgresql://postgres:12345@localhost:5432/cafe_fausse'
)
app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URL
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

# Initialize tables if they don't exist
with app.app_context():
    init_db()

TOTAL_TABLES = 30

# =========================
# Utility
# =========================
def parse_timeslot(ts):
    # Expect ISO-like string from client (datetime-local input)
    try:
        return datetime.fromisoformat(ts)
    except Exception:
        return None

# =========================
# Routes
# =========================
@app.route('/api/reservations', methods=['POST'])
def reserve():
    data = request.get_json() or {}
    name = data.get('name')
    email = data.get('email')
    phone = data.get('phone')
    time_slot = data.get('time_slot')
    guests = data.get('guests', 1)
    if not (name and email and time_slot):
        return jsonify(error='Missing required fields'), 400
    dt = parse_timeslot(time_slot)
    if not dt:
        return jsonify(error='Invalid time format'), 400

    # Check how many reservations exist for that exact time slot
    existing = Reservation.query.filter_by(time_slot=dt.isoformat()).all()
    if len(existing) >= TOTAL_TABLES:
        return jsonify(error='Selected time slot is fully booked'), 400

    # Make sure customer exists
    customer = Customer.query.filter_by(email=email).first()
    if not customer:
        customer = Customer(name=name, email=email, phone=phone, newsletter=False)
        db.session.add(customer)
        db.session.commit()

    # Find available table numbers at that slot
    used_tables = {r.table_number for r in existing if r.table_number}
    available = [i for i in range(1, TOTAL_TABLES+1) if i not in used_tables]
    table_number = random.choice(available) if available else None

    reservation = Reservation(customer_id=customer.id, time_slot=dt.isoformat(), table_number=table_number)
    db.session.add(reservation)
    db.session.commit()

    return jsonify(message=f'Reservation confirmed for {name} at {dt.isoformat()} (table {table_number})')

@app.route('/api/newsletter', methods=['POST'])
def newsletter():
    data = request.get_json() or {}
    email = data.get('email')
    if not email:
        return jsonify(error='Email required'), 400
    customer = Customer.query.filter_by(email=email).first()
    if not customer:
        customer = Customer(name='', email=email, phone='', newsletter=True)
        db.session.add(customer)
    else:
        customer.newsletter = True
    db.session.commit()
    return jsonify(message='Subscribed to newsletter')
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
app.run(host="0.0.0.0", port=5000, debug=True)

