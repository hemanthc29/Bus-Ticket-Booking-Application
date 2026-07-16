/**
 * Bus Ticket Booking Application - Frontend Engine (script.js)
 * Interacts with Django REST APIs via Fetch API
 * Features Real-World Animated Background Transitions
 */

const API_BASE = 'http://127.0.0.1:8000';

// Global App State
const state = {
    currentUser: JSON.parse(localStorage.getItem('currentUser')) || {
        passenger_id: 101,
        full_name: 'Rahul Sharma',
        email: 'rahul@gmail.com',
        phone: '9876543210',
        role: 'passenger'
    },
    selectedBus: JSON.parse(localStorage.getItem('selectedBus')) || null,
    selectedRoute: JSON.parse(localStorage.getItem('selectedRoute')) || null,
    selectedSeats: [],
    journeyDate: localStorage.getItem('journeyDate') || new Date().toISOString().split('T')[0]
};

// Real-World Background Transition Engine Initializer
function initBackgroundSlideshow() {
    if (document.querySelector('.bg-slideshow')) return;

    const slideshow = document.createElement('div');
    slideshow.className = 'bg-slideshow';

    const bgImages = ['images/bg1.jpg', 'images/bg2.jpg', 'images/bg3.jpg'];
    bgImages.forEach((img, idx) => {
        const slide = document.createElement('div');
        slide.className = `bg-slide ${idx === 0 ? 'active' : ''}`;
        slide.style.backgroundImage = `url('${img}')`;
        slideshow.appendChild(slide);
    });

    const overlay = document.createElement('div');
    overlay.className = 'bg-overlay';

    document.body.prepend(overlay);
    document.body.prepend(slideshow);

    let currentSlide = 0;
    const slides = slideshow.querySelectorAll('.bg-slide');
    
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 6500);
}

// Save session state helper
function setSessionUser(user) {
    state.currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    updateNavUI();
}

// Fetch helper with standard JSON payload
async function apiCall(endpoint, method = 'GET', body = null) {
    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        const response = await fetch(`${API_BASE}${endpoint}`, options);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || `HTTP ${response.status} Error`);
        }
        return data;
    } catch (err) {
        console.error(`API Error [${method} ${endpoint}]:`, err);
        showToast(err.message || 'Network request failed', 'danger');
        throw err;
    }
}

// Toast Notifications
function showToast(message, type = 'primary') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = 'fa-info-circle';
    if (type === 'success') icon = 'fa-check-circle';
    if (type === 'danger') icon = 'fa-exclamation-triangle';
    
    toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Navigation Bar UI Sync
function updateNavUI() {
    const userDisplay = document.getElementById('nav-user-display');
    const authLink = document.getElementById('nav-auth-link');

    if (userDisplay && authLink) {
        if (state.currentUser) {
            userDisplay.innerHTML = `<i class="fas fa-user-circle"></i> ${state.currentUser.full_name || 'User'} (${state.currentUser.role || 'Passenger'})`;
            authLink.innerHTML = `<a href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</a>`;
        } else {
            userDisplay.innerHTML = '';
            authLink.innerHTML = `<a href="login.html"><i class="fas fa-sign-in-alt"></i> Login / Register</a>`;
        }
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    state.currentUser = null;
    showToast('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Global Initialization
document.addEventListener('DOMContentLoaded', () => {
    initBackgroundSlideshow();
    updateNavUI();

    const path = window.location.pathname.split('/').pop() || 'index.html';

    if (path === 'index.html' || path === '') initHomePage();
    else if (path === 'login.html') initLoginPage();
    else if (path === 'register.html') initRegisterPage();
    else if (path === 'buses.html') initBusesPage();
    else if (path === 'routes.html') initRoutesPage();
    else if (path === 'booking.html') initBookingPage();
    else if (path === 'payment.html') initPaymentPage();
    else if (path === 'history.html') initHistoryPage();
    else if (path === 'passenger_dashboard.html') initPassengerDashboard();
    else if (path === 'admin_dashboard.html') initAdminDashboard();
});

/* ==========================================
 * HOME PAGE
 * ========================================== */
async function initHomePage() {
    const searchForm = document.getElementById('search-bus-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const source = document.getElementById('source').value;
            const destination = document.getElementById('destination').value;
            const date = document.getElementById('journey-date').value;

            if (date) localStorage.setItem('journeyDate', date);
            window.location.href = `buses.html?source=${encodeURIComponent(source)}&destination=${encodeURIComponent(destination)}&date=${date}`;
        });
    }

    const popularRoutesContainer = document.getElementById('popular-routes-grid');
    if (popularRoutesContainer) {
        try {
            const routes = await apiCall('/routes/');
            popularRoutesContainer.innerHTML = routes.slice(0, 4).map(r => `
                <div class="card">
                    <div>
                        <div class="card-header-flex">
                            <h3><i class="fas fa-bus" style="color:var(--primary);"></i> ${r.source} → ${r.destination}</h3>
                            <span class="offer-badge">POPULAR</span>
                        </div>
                        <p style="color:var(--text-secondary); font-size:0.95rem; margin-bottom:1.25rem; line-height:1.5;">
                            Bus Service: <strong style="color:var(--text-primary);">${r.bus_name}</strong><br>
                            Departure: ${r.departure_time} | Arrival: ${r.arrival_time}
                        </p>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--card-border); padding-top:1rem; margin-top:0.5rem;">
                        <span class="fare-amount">₹${r.fare}</span>
                        <button onclick="selectRouteToBook(${r.route_id})" class="btn btn-primary btn-sm">Book Ticket</button>
                    </div>
                </div>
            `).join('');
        } catch (e) {
            console.error(e);
        }
    }
}

window.selectRouteToBook = async function(routeId) {
    try {
        const routes = await apiCall('/routes/');
        const r = routes.find(item => item.route_id == routeId);
        if (r) {
            localStorage.setItem('selectedRoute', JSON.stringify(r));
            const buses = await apiCall('/buses/');
            const bus = buses.find(b => b.bus_name === r.bus_name) || {
                bus_id: 201,
                bus_name: r.bus_name,
                bus_type: 'AC Sleeper',
                total_seats: 40
            };
            localStorage.setItem('selectedBus', JSON.stringify(bus));
            window.location.href = 'booking.html';
        }
    } catch(err) {
        showToast('Failed to select route', 'danger');
    }
};

/* ==========================================
 * LOGIN & REGISTER PAGES
 * ========================================== */
function initLoginPage() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();
            const role = document.getElementById('role-select') ? document.getElementById('role-select').value : 'passenger';

            if (role === 'admin') {
                if (email === 'admin@bus.com' && password === 'admin123') {
                    setSessionUser({ full_name: 'System Administrator', email: email, role: 'admin' });
                    showToast('Admin logged in successfully', 'success');
                    setTimeout(() => window.location.href = 'admin_dashboard.html', 800);
                } else {
                    showToast('Invalid Admin Credentials (Use: admin@bus.com / admin123)', 'danger');
                }
                return;
            }

            try {
                const passengers = await apiCall('/passengers/');
                const match = passengers.find(p => p.email.toLowerCase() === email.toLowerCase() && p.password === password);
                if (match) {
                    setSessionUser({ ...match, role: 'passenger' });
                    showToast(`Welcome back, ${match.full_name}!`, 'success');
                    setTimeout(() => window.location.href = 'passenger_dashboard.html', 800);
                } else {
                    showToast('Invalid email or password', 'danger');
                }
            } catch (e) {
                showToast('Login verification failed', 'danger');
            }
        });
    }
}

function initRegisterPage() {
    const regForm = document.getElementById('register-form');
    if (regForm) {
        regForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const payload = {
                passenger_id: Math.floor(100 + Math.random() * 900),
                full_name: document.getElementById('full_name').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                gender: document.getElementById('gender').value,
                address: document.getElementById('address').value.trim(),
                password: document.getElementById('password').value.trim()
            };

            try {
                const res = await apiCall('/passengers/add/', 'POST', payload);
                showToast('Registration successful! Please login.', 'success');
                setSessionUser({ ...res, role: 'passenger' });
                setTimeout(() => window.location.href = 'passenger_dashboard.html', 1000);
            } catch(e) {
                showToast('Registration failed', 'danger');
            }
        });
    }
}

/* ==========================================
 * BUSES SEARCH PAGE
 * ========================================== */
let allBusesData = [];
let allRoutesData = [];

async function initBusesPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const sourceQuery = urlParams.get('source') || '';
    const destQuery = urlParams.get('destination') || '';

    try {
        const [buses, routes] = await Promise.all([
            apiCall('/buses/'),
            apiCall('/routes/')
        ]);
        allBusesData = buses;
        allRoutesData = routes;

        renderFilteredBuses(sourceQuery, destQuery);

        document.getElementById('price-range')?.addEventListener('input', (e) => {
            document.getElementById('price-val').innerText = `₹${e.target.value}`;
            renderFilteredBuses(sourceQuery, destQuery);
        });

        document.querySelectorAll('.filter-type-checkbox').forEach(cb => {
            cb.addEventListener('change', () => renderFilteredBuses(sourceQuery, destQuery));
        });

    } catch (e) {
        showToast('Failed to load bus list', 'danger');
    }
}

function renderFilteredBuses(sourceQuery, destQuery) {
    const container = document.getElementById('buses-list-container');
    if (!container) return;

    const maxPrice = parseFloat(document.getElementById('price-range')?.value || 5000);
    const checkedTypes = Array.from(document.querySelectorAll('.filter-type-checkbox:checked')).map(c => c.value);

    let filtered = allRoutesData.filter(r => {
        const matchSource = !sourceQuery || r.source.toLowerCase().includes(sourceQuery.toLowerCase());
        const matchDest = !destQuery || r.destination.toLowerCase().includes(destQuery.toLowerCase());
        const matchFare = r.fare <= maxPrice;

        const busObj = allBusesData.find(b => b.bus_name === r.bus_name) || {};
        const matchType = checkedTypes.length === 0 || checkedTypes.includes(busObj.bus_type || 'AC Sleeper');

        return matchSource && matchDest && matchFare && matchType;
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="card" style="text-align:center; padding:3.5rem;">
                <i class="fas fa-bus-slash" style="font-size:3.5rem; color:var(--text-muted); margin-bottom:1.25rem;"></i>
                <h3>No Buses Found Matching Criteria</h3>
                <p style="color:var(--text-secondary); margin-top:0.5rem;">Try adjusting your destination, max price, or bus type filters.</p>
            </div>`;
        return;
    }

    container.innerHTML = filtered.map(r => {
        const bus = allBusesData.find(b => b.bus_name === r.bus_name) || { bus_type: 'AC Sleeper', total_seats: 40 };
        return `
            <div class="bus-item-card">
                <div class="bus-info">
                    <h3>${r.bus_name} <span class="bus-type-tag">${bus.bus_type}</span></h3>
                    <p style="color:var(--text-secondary); font-size:1rem; margin-top:0.3rem;">
                        <i class="fas fa-map-marker-alt" style="color:var(--primary);"></i> <strong style="color:var(--text-primary);">${r.source}</strong> to <strong style="color:var(--text-primary);">${r.destination}</strong>
                    </p>
                    <div class="bus-meta">
                        <span><i class="far fa-clock" style="color:var(--primary);"></i> Departure: <strong>${r.departure_time}</strong></span>
                        <span><i class="fas fa-flag-checkered" style="color:var(--primary);"></i> Arrival: <strong>${r.arrival_time}</strong></span>
                        <span><i class="fas fa-chair" style="color:var(--primary);"></i> Total Seats: <strong>${bus.total_seats}</strong></span>
                    </div>
                </div>
                <div class="bus-pricing" style="text-align:right;">
                    <div class="fare-amount">₹${r.fare}</div>
                    <button class="btn btn-primary" style="margin-top:0.85rem;" onclick="bookSelectedBus(${r.route_id}, ${bus.bus_id || 201})">
                        Select Seats <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>`;
    }).join('');
}

window.bookSelectedBus = function(routeId, busId) {
    const route = allRoutesData.find(r => r.route_id == routeId);
    const bus = allBusesData.find(b => b.bus_id == busId) || { bus_name: route.bus_name, bus_type: 'AC Sleeper', total_seats: 40 };
    
    localStorage.setItem('selectedRoute', JSON.stringify(route));
    localStorage.setItem('selectedBus', JSON.stringify(bus));
    window.location.href = 'booking.html';
};

/* ==========================================
 * ROUTES PAGE
 * ========================================== */
async function initRoutesPage() {
    const container = document.getElementById('routes-list-grid');
    if (!container) return;

    try {
        const routes = await apiCall('/routes/');
        container.innerHTML = routes.map(r => `
            <div class="card">
                <div>
                    <div class="card-header-flex">
                        <h3><i class="fas fa-route" style="color:var(--primary);"></i> ${r.source} → ${r.destination}</h3>
                    </div>
                    <p style="margin: 0.75rem 0 1.25rem; color:var(--text-secondary); line-height:1.5;">
                        Operator: <strong style="color:var(--text-primary);">${r.bus_name}</strong><br>
                        Timings: ${r.departure_time} Dep | ${r.arrival_time} Arr
                    </p>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--card-border); padding-top:1rem; margin-top:0.5rem;">
                    <span class="fare-amount">₹${r.fare}</span>
                    <button onclick="selectRouteToBook(${r.route_id})" class="btn btn-primary btn-sm">Book Bus</button>
                </div>
            </div>`).join('');
    } catch(e) {
        showToast('Failed to load routes', 'danger');
    }
}

/* ==========================================
 * BOOKING & INTERACTIVE SEAT SELECTION PAGE
 * ========================================== */
async function initBookingPage() {
    const bus = state.selectedBus || { bus_name: 'Orange Travels', bus_type: 'AC Sleeper', total_seats: 40 };
    const route = state.selectedRoute || { source: 'Hyderabad', destination: 'Bangalore', fare: 1200, departure_time: '21:00', arrival_time: '06:00' };

    document.getElementById('booking-bus-name') && (document.getElementById('booking-bus-name').innerText = bus.bus_name);
    document.getElementById('booking-route-title') && (document.getElementById('booking-route-title').innerText = `${route.source} → ${route.destination}`);
    document.getElementById('booking-bus-type') && (document.getElementById('booking-bus-type').innerText = bus.bus_type);
    document.getElementById('booking-fare-per-seat') && (document.getElementById('booking-fare-per-seat').innerText = `₹${route.fare}`);

    let existingBookings = [];
    try {
        existingBookings = await apiCall('/bookings/');
    } catch (e) {}

    const bookedSeatNumbers = existingBookings
        .filter(b => b.bus_name === bus.bus_name && b.booking_status === 'Confirmed')
        .map(b => b.seat_number.split(','))
        .flat();

    renderSeatGrid(bus.total_seats || 40, bookedSeatNumbers, route.fare);

    document.getElementById('confirm-booking-btn')?.addEventListener('click', () => {
        if (state.selectedSeats.length === 0) {
            showToast('Please select at least one seat to continue', 'warning');
            return;
        }

        const totalFare = state.selectedSeats.length * route.fare;
        const bookingDraft = {
            bus_name: bus.bus_name,
            source: route.source,
            destination: route.destination,
            journey_date: state.journeyDate,
            seat_number: state.selectedSeats.join(','),
            ticket_price: totalFare,
            passenger_name: state.currentUser.full_name || 'Passenger'
        };

        localStorage.setItem('pendingBooking', JSON.stringify(bookingDraft));
        window.location.href = 'payment.html';
    });
}

function renderSeatGrid(totalSeats, bookedSeats, fare) {
    const container = document.getElementById('seat-grid-container');
    if (!container) return;

    container.innerHTML = '';
    state.selectedSeats = [];

    const rows = Math.ceil(totalSeats / 4);
    let seatCount = 1;

    for (let r = 0; r < rows; r++) {
        for (let c = 1; c <= 4; c++) {
            if (seatCount > totalSeats) break;
            
            const seatId = (r % 2 === 0 ? 'A' : 'B') + seatCount;
            const isBooked = bookedSeats.includes(seatId);

            const seatEl = document.createElement('div');
            seatEl.className = `seat ${isBooked ? 'booked' : ''}`;
            seatEl.innerText = seatId;

            if (!isBooked) {
                seatEl.addEventListener('click', () => {
                    if (seatEl.classList.contains('selected')) {
                        seatEl.classList.remove('selected');
                        state.selectedSeats = state.selectedSeats.filter(s => s !== seatId);
                    } else {
                        seatEl.classList.add('selected');
                        state.selectedSeats.push(seatId);
                    }
                    updateBookingSummary(fare);
                });
            }

            container.appendChild(seatEl);

            if (c === 2) {
                const aisle = document.createElement('div');
                aisle.className = 'aisle-gap';
                container.appendChild(aisle);
            }

            seatCount++;
        }
    }
}

function updateBookingSummary(unitFare) {
    const seatsDisplay = document.getElementById('selected-seats-display');
    const totalDisplay = document.getElementById('total-amount-display');

    if (seatsDisplay) seatsDisplay.innerText = state.selectedSeats.join(', ') || 'None';
    if (totalDisplay) totalDisplay.innerText = `₹${state.selectedSeats.length * unitFare}`;
}

/* ==========================================
 * PAYMENT PAGE
 * ========================================== */
function initPaymentPage() {
    const draft = JSON.parse(localStorage.getItem('pendingBooking'));
    if (!draft) {
        showToast('No active booking found', 'warning');
        setTimeout(() => window.location.href = 'index.html', 1000);
        return;
    }

    document.getElementById('summary-passenger') && (document.getElementById('summary-passenger').innerText = draft.passenger_name);
    document.getElementById('summary-bus') && (document.getElementById('summary-bus').innerText = draft.bus_name);
    document.getElementById('summary-route') && (document.getElementById('summary-route').innerText = `${draft.source} → ${draft.destination}`);
    document.getElementById('summary-seats') && (document.getElementById('summary-seats').innerText = draft.seat_number);
    document.getElementById('summary-amount') && (document.getElementById('summary-amount').innerText = `₹${draft.ticket_price}`);

    const payForm = document.getElementById('payment-form');
    if (payForm) {
        payForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const method = document.getElementById('payment_method').value;
            const newBookingId = Math.floor(400 + Math.random() * 900);
            const newPaymentId = Math.floor(500 + Math.random() * 900);

            try {
                await apiCall('/bookings/add/', 'POST', {
                    booking_id: newBookingId,
                    passenger_name: draft.passenger_name,
                    bus_name: draft.bus_name,
                    source: draft.source,
                    destination: draft.destination,
                    journey_date: draft.journey_date,
                    seat_number: draft.seat_number,
                    ticket_price: draft.ticket_price,
                    booking_status: 'Confirmed'
                });

                await apiCall('/payments/add/', 'POST', {
                    payment_id: newPaymentId,
                    booking_id: newBookingId,
                    passenger_name: draft.passenger_name,
                    amount: draft.ticket_price,
                    payment_method: method,
                    payment_status: 'Success',
                    transaction_id: `TXN${Math.floor(100000000 + Math.random() * 900000000)}`
                });

                localStorage.removeItem('pendingBooking');
                showToast('Payment successful! Ticket booked.', 'success');
                setTimeout(() => window.location.href = 'history.html', 1200);

            } catch (e) {
                showToast('Payment processing failed', 'danger');
            }
        });
    }
}

/* ==========================================
 * HISTORY & TICKET DOWNLOAD
 * ========================================== */
let passengerBookings = [];
let passengerPayments = [];

async function initHistoryPage() {
    const container = document.getElementById('history-container');
    if (!container) return;

    try {
        const [bookings, payments] = await Promise.all([
            apiCall('/bookings/'),
            apiCall('/payments/')
        ]);

        passengerBookings = bookings;
        passengerPayments = payments;

        renderHistoryList(bookings, payments);
    } catch(e) {
        showToast('Failed to load booking history', 'danger');
    }
}

function renderHistoryList(bookings, payments) {
    const container = document.getElementById('history-container');
    if (!container) return;

    const userBookings = bookings.filter(b => b.passenger_name.toLowerCase() === (state.currentUser.full_name || 'Rahul Sharma').toLowerCase());

    if (userBookings.length === 0) {
        container.innerHTML = `
            <div class="card" style="text-align:center; padding:3.5rem;">
                <i class="fas fa-ticket-alt" style="font-size:3.5rem; color:var(--text-muted); margin-bottom:1.25rem;"></i>
                <h3>No Booked Tickets Found</h3>
                <p style="color:var(--text-secondary); margin-top:0.5rem;">Your booking history will appear here once you reserve tickets.</p>
            </div>`;
        return;
    }

    container.innerHTML = userBookings.map(b => {
        const p = payments.find(pay => pay.booking_id === b.booking_id) || { payment_status: 'Success', payment_method: 'UPI', transaction_id: 'TXN123' };
        
        let statusBadge = `<span class="badge badge-success">Confirmed</span>`;
        if (b.booking_status === 'Cancelled') statusBadge = `<span class="badge badge-danger">Cancelled (Refunded)</span>`;
        if (b.booking_status === 'Pending') statusBadge = `<span class="badge badge-warning">Pending</span>`;

        return `
            <div class="card" style="margin-bottom:1.75rem;" id="ticket-card-${b.booking_id}">
                <div class="card-header-flex" style="margin-bottom:1.25rem;">
                    <div>
                        <span style="font-size:0.85rem; font-weight:700; color:var(--text-muted);">Booking Reference: #${b.booking_id}</span>
                        <h3 style="color:var(--text-primary); font-size:1.35rem;"><i class="fas fa-bus" style="color:var(--primary);"></i> ${b.bus_name}</h3>
                    </div>
                    <div>${statusBadge}</div>
                </div>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:1.25rem; margin-bottom:1.5rem; font-size:1rem; color:var(--text-secondary);">
                    <div><i class="fas fa-route" style="color:var(--primary);"></i> Route: <strong style="color:var(--text-primary);">${b.source} → ${b.destination}</strong></div>
                    <div><i class="far fa-calendar-alt" style="color:var(--primary);"></i> Journey Date: <strong style="color:var(--text-primary);">${b.journey_date}</strong></div>
                    <div><i class="fas fa-chair" style="color:var(--primary);"></i> Seat(s): <strong style="color:var(--primary-dark);">${b.seat_number}</strong></div>
                    <div><i class="fas fa-wallet" style="color:var(--primary);"></i> Fare Paid: <strong style="color:var(--emerald);">₹${b.ticket_price}</strong></div>
                </div>
                <div style="display:flex; gap:0.85rem; justify-content:flex-end; border-top:1px solid var(--card-border); padding-top:1rem;">
                    <button class="btn btn-secondary btn-sm" onclick="downloadPDFTicket(${b.booking_id})">
                        <i class="fas fa-file-pdf"></i> Download PDF Ticket
                    </button>
                    ${b.booking_status === 'Confirmed' ? `
                        <button class="btn btn-danger btn-sm" onclick="cancelBookingTicket(${b.booking_id})">
                            <i class="fas fa-ban"></i> Cancel Ticket
                        </button>` : ''}
                </div>
            </div>`;
    }).join('');
}

window.cancelBookingTicket = async function(bookingId) {
    if (!confirm('Are you sure you want to cancel this ticket? Full refund will be initiated.')) return;

    try {
        const booking = passengerBookings.find(b => b.booking_id == bookingId);
        if (booking) {
            booking.booking_status = 'Cancelled';
            await apiCall(`/bookings/update/${bookingId}/`, 'PUT', booking);
            showToast('Ticket cancelled successfully. Refund initiated.', 'success');
            initHistoryPage();
        }
    } catch(e) {
        showToast('Failed to cancel ticket', 'danger');
    }
};

window.downloadPDFTicket = function(bookingId) {
    const booking = passengerBookings.find(b => b.booking_id == bookingId);
    if (!booking) return;

    const ticketWindow = window.open('', '_blank');
    ticketWindow.document.write(`
        <html>
        <head>
            <title>Bus Ticket #${booking.booking_id}</title>
            <style>
                body { font-family: sans-serif; padding: 2rem; background: #f8fafc; color: #1e293b; }
                .ticket { border: 2px dashed #0284c7; border-radius: 16px; padding: 2.5rem; background: #ffffff; max-width: 650px; margin: 0 auto; box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
                h1 { color: #0284c7; font-size: 2rem; margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem; }
                .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin: 1.75rem 0; border-top: 1px solid #e2e8f0; padding-top: 1.25rem; font-size: 1.05rem; }
                .footer { text-align: center; font-size: 0.9rem; color: #64748b; margin-top: 2rem; border-top: 1px dashed #e2e8f0; padding-top: 1rem; }
            </style>
        </head>
        <body>
            <div class="ticket">
                <h1>🚌 ANTIGRAVITY BUS TICKET</h1>
                <p style="color:#64748b;">Booking Reference Number: <strong>#${booking.booking_id}</strong></p>
                <div class="grid">
                    <div>Passenger: <strong>${booking.passenger_name}</strong></div>
                    <div>Status: <strong style="color:#047857;">${booking.booking_status}</strong></div>
                    <div>Bus Service: <strong>${booking.bus_name}</strong></div>
                    <div>Seat Number(s): <strong style="color:#0284c7;">${booking.seat_number}</strong></div>
                    <div>Travel Route: <strong>${booking.source} to ${booking.destination}</strong></div>
                    <div>Journey Date: <strong>${booking.journey_date}</strong></div>
                    <div>Total Fare Paid: <strong style="color:#047857;">₹${booking.ticket_price}</strong></div>
                </div>
                <div class="footer">Wish you a comfortable and safe journey! Please present this PDF ticket upon boarding.</div>
            </div>
            <script>window.print();</script>
        </body>
        </html>
    `);
    ticketWindow.document.close();
};

/* ==========================================
 * PASSENGER DASHBOARD
 * ========================================== */
async function initPassengerDashboard() {
    const nameDisplay = document.getElementById('dash-passenger-name');
    if (nameDisplay) nameDisplay.innerText = state.currentUser.full_name || 'Rahul Sharma';

    try {
        const bookings = await apiCall('/bookings/');
        const userBookings = bookings.filter(b => b.passenger_name.toLowerCase() === (state.currentUser.full_name || 'Rahul Sharma').toLowerCase());

        const totalBookings = userBookings.length;
        const upcomingTrips = userBookings.filter(b => b.booking_status === 'Confirmed').length;
        const cancelledTickets = userBookings.filter(b => b.booking_status === 'Cancelled').length;
        const completedTrips = totalBookings - upcomingTrips - cancelledTickets;

        document.getElementById('dash-total-bookings') && (document.getElementById('dash-total-bookings').innerText = totalBookings);
        document.getElementById('dash-upcoming-trips') && (document.getElementById('dash-upcoming-trips').innerText = upcomingTrips);
        document.getElementById('dash-completed-trips') && (document.getElementById('dash-completed-trips').innerText = completedTrips >= 0 ? completedTrips : 0);
        document.getElementById('dash-cancelled-tickets') && (document.getElementById('dash-cancelled-tickets').innerText = cancelledTickets);

        const tableBody = document.getElementById('dash-recent-trips-tbody');
        if (tableBody) {
            tableBody.innerHTML = userBookings.slice(0, 5).map(b => `
                <tr>
                    <td><strong>#${b.booking_id}</strong></td>
                    <td>${b.bus_name}</td>
                    <td>${b.source} → ${b.destination}</td>
                    <td>${b.journey_date}</td>
                    <td><strong style="color:var(--primary);">${b.seat_number}</strong></td>
                    <td><span class="badge ${b.booking_status === 'Confirmed' ? 'badge-success' : 'badge-danger'}">${b.booking_status}</span></td>
                </tr>`).join('');
        }
    } catch(e) {
        showToast('Dashboard metrics loading failed', 'danger');
    }
}

/* ==========================================
 * ADMIN DASHBOARD
 * ========================================== */
let adminData = {
    passengers: [],
    buses: [],
    routes: [],
    bookings: [],
    payments: []
};

async function initAdminDashboard() {
    await loadAdminAllModules();

    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.admin-tab-content').forEach(c => c.style.display = 'none');
            
            btn.classList.add('active');
            const targetTab = btn.getAttribute('data-tab');
            document.getElementById(targetTab).style.display = 'block';
        });
    });
}

async function loadAdminAllModules() {
    try {
        const [passengers, buses, routes, bookings, payments] = await Promise.all([
            apiCall('/passengers/'),
            apiCall('/buses/'),
            apiCall('/routes/'),
            apiCall('/bookings/'),
            apiCall('/payments/')
        ]);

        adminData = { passengers, buses, routes, bookings, payments };

        renderAdminPassengersTable(passengers);
        renderAdminBusesTable(buses);
        renderAdminRoutesTable(routes);
        renderAdminBookingsTable(bookings);
        renderAdminPaymentsTable(payments);

    } catch (e) {
        showToast('Admin dataset fetch failed', 'danger');
    }
}

function renderAdminPassengersTable(list) {
    const tbody = document.getElementById('admin-passengers-tbody');
    if (!tbody) return;
    tbody.innerHTML = list.map(p => `
        <tr>
            <td><strong>#${p.passenger_id}</strong></td>
            <td>${p.full_name}</td>
            <td>${p.email}</td>
            <td>${p.phone}</td>
            <td>${p.gender}</td>
            <td>${p.address}</td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="openEditPassengerModal(${p.passenger_id})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deletePassengerRecord(${p.passenger_id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>`).join('');
}

function renderAdminBusesTable(list) {
    const tbody = document.getElementById('admin-buses-tbody');
    if (!tbody) return;
    tbody.innerHTML = list.map(b => `
        <tr>
            <td><strong>#${b.bus_id}</strong></td>
            <td>${b.bus_name}</td>
            <td>${b.bus_number}</td>
            <td><span class="bus-type-tag">${b.bus_type}</span></td>
            <td>${b.total_seats}</td>
            <td>${b.operator_name}</td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="openEditBusModal(${b.bus_id})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deleteBusRecord(${b.bus_id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>`).join('');
}

function renderAdminRoutesTable(list) {
    const tbody = document.getElementById('admin-routes-tbody');
    if (!tbody) return;
    tbody.innerHTML = list.map(r => `
        <tr>
            <td><strong>#${r.route_id}</strong></td>
            <td>${r.bus_name}</td>
            <td>${r.source} → ${r.destination}</td>
            <td>${r.departure_time} - ${r.arrival_time}</td>
            <td><strong style="color:var(--emerald);">₹${r.fare}</strong></td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="openEditRouteModal(${r.route_id})"><i class="fas fa-edit"></i></button>
                <button class="btn btn-danger btn-sm" onclick="deleteRouteRecord(${r.route_id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>`).join('');
}

function renderAdminBookingsTable(list) {
    const tbody = document.getElementById('admin-bookings-tbody');
    if (!tbody) return;
    tbody.innerHTML = list.map(b => `
        <tr>
            <td><strong>#${b.booking_id}</strong></td>
            <td>${b.passenger_name}</td>
            <td>${b.bus_name}</td>
            <td>${b.source} → ${b.destination}</td>
            <td>${b.journey_date} (Seat: ${b.seat_number})</td>
            <td>₹${b.ticket_price}</td>
            <td><span class="badge ${b.booking_status === 'Confirmed' ? 'badge-success' : 'badge-danger'}">${b.booking_status}</span></td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteBookingRecord(${b.booking_id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>`).join('');
}

function renderAdminPaymentsTable(list) {
    const tbody = document.getElementById('admin-payments-tbody');
    if (!tbody) return;
    tbody.innerHTML = list.map(p => `
        <tr>
            <td><strong>#${p.payment_id}</strong></td>
            <td>#${p.booking_id}</td>
            <td>${p.passenger_name}</td>
            <td>₹${p.amount}</td>
            <td>${p.payment_method}</td>
            <td><span class="badge badge-success">${p.payment_status}</span></td>
            <td><code>${p.transaction_id}</code></td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deletePaymentRecord(${p.payment_id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>`).join('');
}

window.deletePassengerRecord = async function(id) {
    if (!confirm(`Delete passenger #${id}?`)) return;
    await apiCall(`/passengers/delete/${id}/`, 'DELETE');
    showToast('Passenger deleted', 'success');
    loadAdminAllModules();
};

window.deleteBusRecord = async function(id) {
    if (!confirm(`Delete bus #${id}?`)) return;
    await apiCall(`/buses/delete/${id}/`, 'DELETE');
    showToast('Bus deleted', 'success');
    loadAdminAllModules();
};

window.deleteRouteRecord = async function(id) {
    if (!confirm(`Delete route #${id}?`)) return;
    await apiCall(`/routes/delete/${id}/`, 'DELETE');
    showToast('Route deleted', 'success');
    loadAdminAllModules();
};

window.deleteBookingRecord = async function(id) {
    if (!confirm(`Delete booking #${id}?`)) return;
    await apiCall(`/bookings/delete/${id}/`, 'DELETE');
    showToast('Booking deleted', 'success');
    loadAdminAllModules();
};

window.deletePaymentRecord = async function(id) {
    if (!confirm(`Delete payment #${id}?`)) return;
    await apiCall(`/payments/delete/${id}/`, 'DELETE');
    showToast('Payment deleted', 'success');
    loadAdminAllModules();
};
