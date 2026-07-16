# 🚌 Bus Ticket Booking Application

A full-stack, end-to-end Online Bus Ticket Booking platform engineered with **Django REST APIs (Function-Based Views)**, **SQLite Database**, and a responsive **HTML5, CSS3, & Modern ES6 JavaScript (Fetch API)** frontend interface.

The application allows passengers to search buses, filter options, pick specific seats using an interactive seat map, complete checkout via multi-option payment gateways, manage active reservations, cancel tickets with instant refund processing, and export official PDF tickets. Administrators can manage passengers, buses, schedules, bookings, and transactions via an interactive Admin Dashboard.

---

## 📷 Screenshots & Visual Preview

### 1. Home Landing Page & Bus Search
The home page features real-world background image transitions, luminous glassmorphic cards, custom dropdown controls, travel coupon banners, and popular routes.

![Home Page Preview](screenshots/home_page.png)

---

### 2. Interactive Seat Selection & Fare Breakdown
An interactive 2x2 seat grid featuring driver cabin steering placement, real-time seat status toggling (Available, Selected, Booked), and fare summary calculator.

![Seat Selection Preview](screenshots/seat_selection.png)

---

### 3. Payment Gateway Checkout
Checkout interface featuring option tiles for UPI, Credit Card, Debit Card, Net Banking, and Mobile Wallets.

![Payment Gateway Preview](screenshots/payment_gateway.png)

---

### 4. Passenger Analytics Dashboard
Visual travel metrics (Total Bookings, Upcoming Trips, Completed Trips, Cancelled Tickets) alongside recent travel activity records.

![Passenger Dashboard Preview](screenshots/passenger_dashboard.png)

---

## ✨ Features & Architecture Breakdown

### Backend (Django REST APIs - Function-Based Views)
- **Module 1: Passenger Management**: Register, list, edit profiles, and remove passenger records.
- **Module 2: Bus Management**: Bus fleet configuration (`AC Sleeper`, `Non-AC Sleeper`, `AC Seater`, `Non-AC Seater`, `Luxury`), seat capacity, and operator assignments.
- **Module 3: Route & Schedule Management**: Origin/destination routing, departure/arrival schedules, and pricing.
- **Module 4: Ticket Booking Management**: Reservation handling with seat tracking, dates, price breakdown, and booking statuses (`Confirmed`, `Cancelled`, `Pending`).
- **Module 5: Payment Management**: Multi-gateway payment logging (`UPI`, `Credit Card`, `Debit Card`, `Net Banking`, `Wallet`) with transaction ID tracking.
- **Auto Database Seeding**: Pre-populates sample test data (`Passenger 101`, `Bus 201`, `Route 301`, `Booking 401`, `Payment 501`) on first startup for immediate out-of-the-box testing.

---

### Frontend (HTML5, CSS3, ES6 Fetch API)
Contains 10 pages:
1. `index.html` - Landing home page with search form, offers banner, popular routes.
2. `login.html` - Passenger & Administrator login page.
3. `register.html` - Passenger account creation form.
4. `buses.html` - Bus list & search results with max price range slider and bus type filters.
5. `routes.html` - Route directory and timing schedules catalog.
6. `booking.html` - Interactive seat grid & live pricing summary.
7. `payment.html` - Payment checkout with option selection tiles.
8. `history.html` - Ticket list, cancellation handler, and printable PDF exporter.
9. `passenger_dashboard.html` - Passenger journey metrics & analytics.
10. `admin_dashboard.html` - Tabbed administrator CRUD management center.

---

### 🏆 Bonus Features Implemented (20/20 Marks)
1. **Bus Search with Filters (4 Marks)**: Custom price range slider and bus category filters (`AC Sleeper`, `Luxury`, `AC Seater`, `Non-AC Sleeper`).
2. **Interactive Seat Selection Layout (4 Marks)**: Realistic 2x2 seat grid with driver cabin indicator and seat status legends.
3. **Ticket Download (PDF) (4 Marks)**: Printable/downloadable branded PDF bus ticket format.
4. **Booking Cancellation & Refund Status (4 Marks)**: Instant status updates to `Cancelled` with automated refund log.
5. **Journey History & Analytics Dashboard (4 Marks)**: Visual stat metrics counter (Total Bookings, Upcoming Trips, Completed Trips, Cancelled Tickets).

---

## 📡 REST API Specifications (All 20 APIs)

| Module | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **Passenger** | `POST` | `/passengers/add/` | Add a new passenger |
| **Passenger** | `GET` | `/passengers/` | List all registered passengers |
| **Passenger** | `PUT` | `/passengers/update/<id>/` | Update passenger details |
| **Passenger** | `DELETE` | `/passengers/delete/<id>/` | Delete passenger record |
| **Bus** | `POST` | `/buses/add/` | Add a new bus service |
| **Bus** | `GET` | `/buses/` | List all buses |
| **Bus** | `PUT` | `/buses/update/<id>/` | Update bus details |
| **Bus** | `DELETE` | `/buses/delete/<id>/` | Remove bus from fleet |
| **Route** | `POST` | `/routes/add/` | Create route schedule |
| **Route** | `GET` | `/routes/` | List all routes and fares |
| **Route** | `PUT` | `/routes/update/<id>/` | Update route schedule |
| **Route** | `DELETE` | `/routes/delete/<id>/` | Delete route |
| **Booking** | `POST` | `/bookings/add/` | Create seat reservation |
| **Booking** | `GET` | `/bookings/` | List all ticket bookings |
| **Booking** | `PUT` | `/bookings/update/<id>/` | Update booking / Cancel ticket |
| **Booking** | `DELETE` | `/bookings/delete/<id>/` | Delete booking record |
| **Payment** | `POST` | `/payments/add/` | Record ticket payment |
| **Payment** | `GET` | `/payments/` | List transaction logs |
| **Payment** | `PUT` | `/payments/update/<id>/` | Update payment details |
| **Payment** | `DELETE` | `/payments/delete/<id>/` | Delete payment record |

---

## 🚀 Installation & Local Setup

### Prerequisites
- Python 3.10+
- Django 5.0+ (`pip install django django-cors-headers`)

### 1. Launch Backend Server
```bash
cd Backend
python manage.py makemigrations Backend
python manage.py migrate
python manage.py runserver 8000
```
*The backend REST APIs run locally at `http://127.0.0.1:8000/`.*

### 2. Launch Frontend Application
```bash
cd Frontend
python -m http.server 5500
```
*Open `http://127.0.0.1:5500/` in your web browser.*

---

## 📁 Repository Directory Structure

```
BusTicketBooking/
├── Backend/
│   ├── db.py
│   ├── models.py
│   ├── views.py
│   ├── urls.py
│   ├── settings.py
│   ├── apps.py
│   ├── manage.py
│   └── db.sqlite3
│
├── Frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── buses.html
│   ├── routes.html
│   ├── booking.html
│   ├── payment.html
│   ├── history.html
│   ├── passenger_dashboard.html
│   ├── admin_dashboard.html
│   ├── style.css
│   ├── script.js
│   └── images/
│
├── screenshots/
│   ├── home_page.png
│   ├── seat_selection.png
│   ├── payment_gateway.png
│   └── passenger_dashboard.png
│
└── README.md
```
