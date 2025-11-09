# Cafe Fausse

Cafe Fausse is a fully responsive restaurant website built with **React** (front-end) and **Flask/Python** (back-end) with a **PostgreSQL** database. The website allows users to browse the menu, view galleries, read about the restaurant, make reservations, and subscribe to a newsletter.  

The design emphasizes elegance and responsiveness, adapting seamlessly to mobile and desktop screens.  

---

## Features

- Responsive layout with a cream and gold color palette
- Menu section with starters, main courses, desserts, and beverages
- Gallery and About sections
- Reservation system:
  - Users can select a time slot
  - Automatic assignment of a random table (30 tables total)
  - Prevents overbooking and suggests alternative slots
- Newsletter signup with backend integration
- Data persistence with PostgreSQL

---

## Project Structure
cafe-fausse/
├── client/ # React front-end
│ ├── public/
│ └── src/
├── server/ # Flask back-end
│ ├── app.py
│ ├── models.py
│ └── requirements.txt
├── .gitignore
└── README.md

---

## Prerequisites

- **Node.js** and **npm** (for React front-end)  
  Install from [https://nodejs.org/](https://nodejs.org/)
- **Python 3.8+** (for Flask back-end)  
  Install from [https://www.python.org/](https://www.python.org/)
- **PostgreSQL** (for database)  
  Install from [https://www.postgresql.org/](https://www.postgresql.org/)

---

## Setup Instructions

### 1. Clone the repository
git clone https://github.com/BabyMochiii/cafe-fausse.git
cd cafe-fausse

### 2. Backend Setup (Flask + PostgreSQL)

Navigate to the server folder:

- cd server

Create a virtual environment and activate it:

Windows (CMD):
python -m venv venv
venv\Scripts\activate

macOS/Linux:
python3 -m venv venv
source venv/bin/activate


Install dependencies: pip install -r requirements.txt

Configure PostgreSQL:

- Create a database named cafe_fausse.
- Create a user, e.g., cafe_user, with a password.
- Update DATABASE_URL in app.py:
- DATABASE_URL = 'postgresql://cafe_user:yourpassword@localhost:5432/cafe_fausse'

Initialize the database: python app.py
This will create the customers and reservations tables.

Run the Flask server: python app.py

The backend will be available at http://127.0.0.1:5000.

### 3. Frontend Setup (React)

Open a new terminal and navigate to the client folder: cd client
Install dependencies: npm install
Start the React development server: npm start

The front-end will open in your browser at http://localhost:3000.

### Note: Make sure the Flask backend is running first, otherwise form submissions will not work.

### 4. Testing the Website
Reservations:
- Go to the “Reservations” page.
- Fill in the form with a name, email, phone, and time slot.
- Click “Reserve.”

If the time slot is fully booked, an error will appear prompting you to select another slot.
For testing, try submitting multiple reservations for the same time to see conflict handling.

Newsletter Signup:

- Go to the “Newsletter” section.
- Enter an email and click “Subscribe.”
- Confirm that the success message appears and that subscribing again does not break the system.

Menu, Gallery, About Pages:

- Check images, spacing, and responsiveness on mobile and desktop.
- Ensure the layout stays elegant and visually appealing on all screen sizes.

Notes

Sensitive credentials such as database passwords should be handled via environment variables in production.
The website is fully responsive and tested for both mobile and desktop viewports.
The system automatically assigns random tables for reservations and prevents double-booking.

License

This project is for educational purposes and submitted as part of a web development assignment.
