from django.db import models

class Passenger(models.Model):
    passenger_id = models.IntegerField(primary_key=True)
    full_name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20)
    gender = models.CharField(max_length=20)
    address = models.TextField()
    password = models.CharField(max_length=255)

    def to_dict(self):
        return {
            "passenger_id": self.passenger_id,
            "full_name": self.full_name,
            "email": self.email,
            "phone": self.phone,
            "gender": self.gender,
            "address": self.address,
            "password": self.password,
        }

class Bus(models.Model):
    bus_id = models.IntegerField(primary_key=True)
    bus_name = models.CharField(max_length=255)
    bus_number = models.CharField(max_length=50)
    bus_type = models.CharField(max_length=50)
    total_seats = models.IntegerField(default=40)
    operator_name = models.CharField(max_length=255)

    def to_dict(self):
        return {
            "bus_id": self.bus_id,
            "bus_name": self.bus_name,
            "bus_number": self.bus_number,
            "bus_type": self.bus_type,
            "total_seats": self.total_seats,
            "operator_name": self.operator_name,
        }

class Route(models.Model):
    route_id = models.IntegerField(primary_key=True)
    bus_name = models.CharField(max_length=255)
    source = models.CharField(max_length=255)
    destination = models.CharField(max_length=255)
    departure_time = models.CharField(max_length=50)
    arrival_time = models.CharField(max_length=50)
    fare = models.FloatField()

    def to_dict(self):
        return {
            "route_id": self.route_id,
            "bus_name": self.bus_name,
            "source": self.source,
            "destination": self.destination,
            "departure_time": self.departure_time,
            "arrival_time": self.arrival_time,
            "fare": self.fare,
        }

class Booking(models.Model):
    booking_id = models.IntegerField(primary_key=True)
    passenger_name = models.CharField(max_length=255)
    bus_name = models.CharField(max_length=255)
    source = models.CharField(max_length=255)
    destination = models.CharField(max_length=255)
    journey_date = models.CharField(max_length=50)
    seat_number = models.CharField(max_length=100)
    ticket_price = models.FloatField()
    booking_status = models.CharField(max_length=50, default="Confirmed")

    def to_dict(self):
        return {
            "booking_id": self.booking_id,
            "passenger_name": self.passenger_name,
            "bus_name": self.bus_name,
            "source": self.source,
            "destination": self.destination,
            "journey_date": self.journey_date,
            "seat_number": self.seat_number,
            "ticket_price": self.ticket_price,
            "booking_status": self.booking_status,
        }

class Payment(models.Model):
    payment_id = models.IntegerField(primary_key=True)
    booking_id = models.IntegerField()
    passenger_name = models.CharField(max_length=255)
    amount = models.FloatField()
    payment_method = models.CharField(max_length=50)
    payment_status = models.CharField(max_length=50, default="Success")
    transaction_id = models.CharField(max_length=100)

    def to_dict(self):
        return {
            "payment_id": self.payment_id,
            "booking_id": self.booking_id,
            "passenger_name": self.passenger_name,
            "amount": self.amount,
            "payment_method": self.payment_method,
            "payment_status": self.payment_status,
            "transaction_id": self.transaction_id,
        }
