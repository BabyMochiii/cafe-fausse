from app import app, db
from models import Customer, Reservation
from datetime import datetime
import random

with app.app_context():
    # Create a test customer
    customer = Customer(name="Test User", email="test@example.com", phone="123456789")
    db.session.add(customer)
    db.session.commit()

    # Create a reservation for that customer
    dt = datetime.now().replace(microsecond=0)  # current time
    table_number = random.randint(1, 30)
    reservation = Reservation(customer_id=customer.id, time_slot=dt.isoformat(), table_number=table_number)
    db.session.add(reservation)
    db.session.commit()

    print(f"Inserted customer ID {customer.id} and reservation at {dt} (table {table_number})")
