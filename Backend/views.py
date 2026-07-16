import json
import random
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Passenger, Bus, Route, Booking, Payment

# Helper function to parse JSON request body
def parse_json(request):
    try:
        return json.loads(request.body.decode('utf-8'))
    except Exception:
        return {}

# ==========================================
# MODULE 1 - PASSENGER MANAGEMENT APIs
# ==========================================

@csrf_exempt
def passengers_list_add(request):
    if request.method == 'GET':
        passengers = list(Passenger.objects.values())
        return JsonResponse(passengers, safe=False, status=200)

    elif request.method == 'POST':
        data = parse_json(request)
        if not data:
            return JsonResponse({'error': 'Invalid JSON body'}, status=400)
        
        passenger_id = data.get('passenger_id') or random.randint(100, 999)
        passenger = Passenger.objects.create(
            passenger_id=passenger_id,
            full_name=data.get('full_name', ''),
            email=data.get('email', ''),
            phone=data.get('phone', ''),
            gender=data.get('gender', 'Other'),
            address=data.get('address', ''),
            password=data.get('password', '')
        )
        return JsonResponse(passenger.to_dict(), status=201)

    return JsonResponse({'error': 'Method not allowed'}, status=405)


@csrf_exempt
def passenger_update_delete(request, passenger_id):
    try:
        passenger = Passenger.objects.get(passenger_id=passenger_id)
    except Passenger.DoesNotExist:
        return JsonResponse({'error': 'Passenger not found'}, status=404)

    if request.method == 'PUT':
        data = parse_json(request)
        passenger.full_name = data.get('full_name', passenger.full_name)
        passenger.email = data.get('email', passenger.email)
        passenger.phone = data.get('phone', passenger.phone)
        passenger.gender = data.get('gender', passenger.gender)
        passenger.address = data.get('address', passenger.address)
        if 'password' in data and data['password']:
            passenger.password = data['password']
        passenger.save()
        return JsonResponse(passenger.to_dict(), status=200)

    elif request.method == 'DELETE':
        passenger.delete()
        return JsonResponse({'message': f'Passenger {passenger_id} deleted successfully'}, status=200)

    return JsonResponse({'error': 'Method not allowed'}, status=405)


# ==========================================
# MODULE 2 - BUS MANAGEMENT APIs
# ==========================================

@csrf_exempt
def buses_list_add(request):
    if request.method == 'GET':
        buses = list(Bus.objects.values())
        return JsonResponse(buses, safe=False, status=200)

    elif request.method == 'POST':
        data = parse_json(request)
        if not data:
            return JsonResponse({'error': 'Invalid JSON body'}, status=400)

        bus_id = data.get('bus_id') or random.randint(200, 999)
        bus = Bus.objects.create(
            bus_id=bus_id,
            bus_name=data.get('bus_name', ''),
            bus_number=data.get('bus_number', ''),
            bus_type=data.get('bus_type', 'AC Seater'),
            total_seats=int(data.get('total_seats', 40)),
            operator_name=data.get('operator_name', '')
        )
        return JsonResponse(bus.to_dict(), status=201)

    return JsonResponse({'error': 'Method not allowed'}, status=405)


@csrf_exempt
def bus_update_delete(request, bus_id):
    try:
        bus = Bus.objects.get(bus_id=bus_id)
    except Bus.DoesNotExist:
        return JsonResponse({'error': 'Bus not found'}, status=404)

    if request.method == 'PUT':
        data = parse_json(request)
        bus.bus_name = data.get('bus_name', bus.bus_name)
        bus.bus_number = data.get('bus_number', bus.bus_number)
        bus.bus_type = data.get('bus_type', bus.bus_type)
        bus.total_seats = int(data.get('total_seats', bus.total_seats))
        bus.operator_name = data.get('operator_name', bus.operator_name)
        bus.save()
        return JsonResponse(bus.to_dict(), status=200)

    elif request.method == 'DELETE':
        bus.delete()
        return JsonResponse({'message': f'Bus {bus_id} deleted successfully'}, status=200)

    return JsonResponse({'error': 'Method not allowed'}, status=405)


# ==========================================
# MODULE 3 - ROUTE & SCHEDULE MANAGEMENT APIs
# ==========================================

@csrf_exempt
def routes_list_add(request):
    if request.method == 'GET':
        routes = list(Route.objects.values())
        return JsonResponse(routes, safe=False, status=200)

    elif request.method == 'POST':
        data = parse_json(request)
        if not data:
            return JsonResponse({'error': 'Invalid JSON body'}, status=400)

        route_id = data.get('route_id') or random.randint(300, 999)
        route = Route.objects.create(
            route_id=route_id,
            bus_name=data.get('bus_name', ''),
            source=data.get('source', ''),
            destination=data.get('destination', ''),
            departure_time=data.get('departure_time', '00:00'),
            arrival_time=data.get('arrival_time', '00:00'),
            fare=float(data.get('fare', 0.0))
        )
        return JsonResponse(route.to_dict(), status=201)

    return JsonResponse({'error': 'Method not allowed'}, status=405)


@csrf_exempt
def route_update_delete(request, route_id):
    try:
        route = Route.objects.get(route_id=route_id)
    except Route.DoesNotExist:
        return JsonResponse({'error': 'Route not found'}, status=404)

    if request.method == 'PUT':
        data = parse_json(request)
        route.bus_name = data.get('bus_name', route.bus_name)
        route.source = data.get('source', route.source)
        route.destination = data.get('destination', route.destination)
        route.departure_time = data.get('departure_time', route.departure_time)
        route.arrival_time = data.get('arrival_time', route.arrival_time)
        route.fare = float(data.get('fare', route.fare))
        route.save()
        return JsonResponse(route.to_dict(), status=200)

    elif request.method == 'DELETE':
        route.delete()
        return JsonResponse({'message': f'Route {route_id} deleted successfully'}, status=200)

    return JsonResponse({'error': 'Method not allowed'}, status=405)


# ==========================================
# MODULE 4 - TICKET BOOKING MANAGEMENT APIs
# ==========================================

@csrf_exempt
def bookings_list_add(request):
    if request.method == 'GET':
        bookings = list(Booking.objects.values())
        return JsonResponse(bookings, safe=False, status=200)

    elif request.method == 'POST':
        data = parse_json(request)
        if not data:
            return JsonResponse({'error': 'Invalid JSON body'}, status=400)

        booking_id = data.get('booking_id') or random.randint(400, 999)
        booking = Booking.objects.create(
            booking_id=booking_id,
            passenger_name=data.get('passenger_name', ''),
            bus_name=data.get('bus_name', ''),
            source=data.get('source', ''),
            destination=data.get('destination', ''),
            journey_date=data.get('journey_date', ''),
            seat_number=data.get('seat_number', ''),
            ticket_price=float(data.get('ticket_price', 0.0)),
            booking_status=data.get('booking_status', 'Confirmed')
        )
        return JsonResponse(booking.to_dict(), status=201)

    return JsonResponse({'error': 'Method not allowed'}, status=405)


@csrf_exempt
def booking_update_delete(request, booking_id):
    try:
        booking = Booking.objects.get(booking_id=booking_id)
    except Booking.DoesNotExist:
        return JsonResponse({'error': 'Booking not found'}, status=404)

    if request.method == 'PUT':
        data = parse_json(request)
        booking.passenger_name = data.get('passenger_name', booking.passenger_name)
        booking.bus_name = data.get('bus_name', booking.bus_name)
        booking.source = data.get('source', booking.source)
        booking.destination = data.get('destination', booking.destination)
        booking.journey_date = data.get('journey_date', booking.journey_date)
        booking.seat_number = data.get('seat_number', booking.seat_number)
        booking.ticket_price = float(data.get('ticket_price', booking.ticket_price))
        booking.booking_status = data.get('booking_status', booking.booking_status)
        booking.save()
        return JsonResponse(booking.to_dict(), status=200)

    elif request.method == 'DELETE':
        booking.delete()
        return JsonResponse({'message': f'Booking {booking_id} deleted successfully'}, status=200)

    return JsonResponse({'error': 'Method not allowed'}, status=405)


# ==========================================
# MODULE 5 - PAYMENT MANAGEMENT APIs
# ==========================================

@csrf_exempt
def payments_list_add(request):
    if request.method == 'GET':
        payments = list(Payment.objects.values())
        return JsonResponse(payments, safe=False, status=200)

    elif request.method == 'POST':
        data = parse_json(request)
        if not data:
            return JsonResponse({'error': 'Invalid JSON body'}, status=400)

        payment_id = data.get('payment_id') or random.randint(500, 999)
        payment = Payment.objects.create(
            payment_id=payment_id,
            booking_id=int(data.get('booking_id', 0)),
            passenger_name=data.get('passenger_name', ''),
            amount=float(data.get('amount', 0.0)),
            payment_method=data.get('payment_method', 'UPI'),
            payment_status=data.get('payment_status', 'Success'),
            transaction_id=data.get('transaction_id', f'TXN{random.randint(100000000, 999999999)}')
        )
        return JsonResponse(payment.to_dict(), status=201)

    return JsonResponse({'error': 'Method not allowed'}, status=405)


@csrf_exempt
def payment_update_delete(request, payment_id):
    try:
        payment = Payment.objects.get(payment_id=payment_id)
    except Payment.DoesNotExist:
        return JsonResponse({'error': 'Payment not found'}, status=404)

    if request.method == 'PUT':
        data = parse_json(request)
        payment.booking_id = int(data.get('booking_id', payment.booking_id))
        payment.passenger_name = data.get('passenger_name', payment.passenger_name)
        payment.amount = float(data.get('amount', payment.amount))
        payment.payment_method = data.get('payment_method', payment.payment_method)
        payment.payment_status = data.get('payment_status', payment.payment_status)
        payment.transaction_id = data.get('transaction_id', payment.transaction_id)
        payment.save()
        return JsonResponse(payment.to_dict(), status=200)

    elif request.method == 'DELETE':
        payment.delete()
        return JsonResponse({'message': f'Payment {payment_id} deleted successfully'}, status=200)

    return JsonResponse({'error': 'Method not allowed'}, status=405)
