from .models import Passenger, Bus, Route, Booking, Payment

def seed_database():
    """Seed sample testing data into SQLite DB if empty."""
    if not Passenger.objects.filter(passenger_id=101).exists():
        Passenger.objects.create(
            passenger_id=101,
            full_name="Rahul Sharma",
            email="rahul@gmail.com",
            phone="9876543210",
            gender="Male",
            address="Hyderabad",
            password="rahul123"
        )

    if not Bus.objects.filter(bus_id=201).exists():
        Bus.objects.create(
            bus_id=201,
            bus_name="Orange Travels",
            bus_number="TS09AB1234",
            bus_type="AC Sleeper",
            total_seats=40,
            operator_name="Orange Travels"
        )
        Bus.objects.create(
            bus_id=202,
            bus_name="IntrCity SmartBus",
            bus_number="KA01CD5678",
            bus_type="Luxury",
            total_seats=36,
            operator_name="IntrCity RailYatri"
        )
        Bus.objects.create(
            bus_id=203,
            bus_name="VRL Travels",
            bus_number="KA05EF9012",
            bus_type="AC Seater",
            total_seats=44,
            operator_name="VRL Logistics"
        )
        Bus.objects.create(
            bus_id=204,
            bus_name="SRS Travels",
            bus_number="TN02GH3456",
            bus_type="Non-AC Sleeper",
            total_seats=36,
            operator_name="SRS Express"
        )
        Bus.objects.create(
            bus_id=205,
            bus_name="Morning Star Travels",
            bus_number="AP07IJ7890",
            bus_type="AC Sleeper",
            total_seats=38,
            operator_name="Morning Star"
        )

    if not Route.objects.filter(route_id=301).exists():
        Route.objects.create(
            route_id=301,
            bus_name="Orange Travels",
            source="Hyderabad",
            destination="Bangalore",
            departure_time="21:00",
            arrival_time="06:00",
            fare=1200
        )
        Route.objects.create(
            route_id=302,
            bus_name="IntrCity SmartBus",
            source="Hyderabad",
            destination="Bangalore",
            departure_time="22:30",
            arrival_time="07:15",
            fare=1450
        )
        Route.objects.create(
            route_id=303,
            bus_name="VRL Travels",
            source="Chennai",
            destination="Bangalore",
            departure_time="08:00",
            arrival_time="14:00",
            fare=850
        )
        Route.objects.create(
            route_id=304,
            bus_name="SRS Travels",
            source="Mumbai",
            destination="Pune",
            departure_time="06:30",
            arrival_time="10:00",
            fare=550
        )
        Route.objects.create(
            route_id=305,
            bus_name="Morning Star Travels",
            source="Hyderabad",
            destination="Chennai",
            departure_time="20:00",
            arrival_time="06:30",
            fare=1100
        )

    if not Booking.objects.filter(booking_id=401).exists():
        Booking.objects.create(
            booking_id=401,
            passenger_name="Rahul Sharma",
            bus_name="Orange Travels",
            source="Hyderabad",
            destination="Bangalore",
            journey_date="2026-08-15",
            seat_number="A12",
            ticket_price=1200,
            booking_status="Confirmed"
        )

    if not Payment.objects.filter(payment_id=501).exists():
        Payment.objects.create(
            payment_id=501,
            booking_id=401,
            passenger_name="Rahul Sharma",
            amount=1200,
            payment_method="UPI",
            payment_status="Success",
            transaction_id="TXN987654321"
        )
