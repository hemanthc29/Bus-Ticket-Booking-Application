from django.urls import path
from . import views

urlpatterns = [
    # Passenger APIs
    path('passengers/add/', views.passengers_list_add, name='passengers_add'),
    path('passengers/', views.passengers_list_add, name='passengers_list'),
    path('passengers/update/<int:passenger_id>/', views.passenger_update_delete, name='passenger_update'),
    path('passengers/delete/<int:passenger_id>/', views.passenger_update_delete, name='passenger_delete'),

    # Bus APIs
    path('buses/add/', views.buses_list_add, name='buses_add'),
    path('buses/', views.buses_list_add, name='buses_list'),
    path('buses/update/<int:bus_id>/', views.bus_update_delete, name='bus_update'),
    path('buses/delete/<int:bus_id>/', views.bus_update_delete, name='bus_delete'),

    # Route APIs
    path('routes/add/', views.routes_list_add, name='routes_add'),
    path('routes/', views.routes_list_add, name='routes_list'),
    path('routes/update/<int:route_id>/', views.route_update_delete, name='route_update'),
    path('routes/delete/<int:route_id>/', views.route_update_delete, name='route_delete'),

    # Booking APIs
    path('bookings/add/', views.bookings_list_add, name='bookings_add'),
    path('bookings/', views.bookings_list_add, name='bookings_list'),
    path('bookings/update/<int:booking_id>/', views.booking_update_delete, name='booking_update'),
    path('bookings/delete/<int:booking_id>/', views.booking_update_delete, name='booking_delete'),

    # Payment APIs
    path('payments/add/', views.payments_list_add, name='payments_add'),
    path('payments/', views.payments_list_add, name='payments_list'),
    path('payments/update/<int:payment_id>/', views.payment_update_delete, name='payment_update'),
    path('payments/delete/<int:payment_id>/', views.payment_update_delete, name='payment_delete'),
]
