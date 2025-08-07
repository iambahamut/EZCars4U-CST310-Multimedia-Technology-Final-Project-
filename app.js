// EZCars4U JavaScript  //
// ARYA CENGGATA        //
// CST2209193           //

const cars = [
    {
        id: 1,
        name: "Perodua Bezza",
        category: "Sedan",
        price: 45,
        image: "https://www.perodua.com.my/assets/images/Bezza_01.jpg",
        alt: "Perodua Bezza",
        transmission: "Automatic",
        passengers: 5,
        fuel: "Petrol",
        features: ["Air Conditioning", "Bluetooth", "USB Charging"],
        description: "Malaysia's best-selling compact sedan, perfect for city drives and highway trips."
    },
    {
        id: 2,
        name: "Toyota Vios",
        category: "Sedan",
        price: 70,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Toyota_Vios_1.5_VVT-i_G_%28IV%29_%E2%80%93_f_13032025.jpg/1200px-Toyota_Vios_1.5_VVT-i_G_%28IV%29_%E2%80%93_f_13032025.jpg",
        alt: "Toyota Vios",
        transmission: "Automatic",
        passengers: 5,
        fuel: "Petrol",
        features: ["Air Conditioning", "Bluetooth", "Reverse Camera", "Cruise Control"],
        description: "Reliable and fuel-efficient sedan with excellent build quality."
    },
    {
        id: 3,
        name: "Honda City",
        category: "Sedan",
        price: 65,
        image: "https://imgcdn.zigwheels.my/large/gallery/exterior/7/1687/honda-city-front-angle-low-view-573776.jpg",
        alt: "Honda City",
        transmission: "Automatic",
        passengers: 5,
        fuel: "Petrol",
        features: ["Air Conditioning", "Bluetooth", "Honda Sensing", "Sunroof"],
        description: "Stylish sedan with advanced safety features and premium comfort."
    },
    {
        id: 4,
        name: "Perodua Myvi",
        category: "Hatchback",
        price: 50,
        image: "https://upload.wikimedia.org/wikipedia/commons/5/5b/2013_Perodua_Myvi_1.3_SE_%28S-Series%29_in_Cyberjaya%2C_Malaysia_%2803%29.jpg",
        alt: "Perodua Myvi",
        transmission: "Automatic",
        passengers: 5,
        fuel: "Petrol",
        features: ["Air Conditioning", "Bluetooth", "Start/Stop Engine"],
        description: "Malaysia's favorite hatchback, known for reliability and fuel efficiency."
    },
    {
        id: 5,
        name: "Perodua Alza",
        category: "MPV",
        price: 80,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/2022_Perodua_Alza_AV_GearUp_%28Malaysia%29_front_view_01.jpg/1200px-2022_Perodua_Alza_AV_GearUp_%28Malaysia%29_front_view_01.jpg",
        alt: "Perodua Alza",
        transmission: "CVT",
        passengers: 7,
        fuel: "Petrol",
        features: ["Air Conditioning", "Bluetooth", "Captain Seats", "Rear AC"],
        description: "Spacious 7-seater MPV perfect for families and group travel."
    },
    {
        id: 6,
        name: "Proton Saga",
        category: "Sedan",
        price: 40,
        image: "https://upload.wikimedia.org/wikipedia/commons/b/bb/2017_Proton_Saga_%28BT%29_1.3_Standard_4-door_sedan_%2801%29_%2834209794061%29.jpg",
        alt: "Proton Saga",
        transmission: "Automatic",
        passengers: 5,
        fuel: "Petrol",
        features: ["Air Conditioning", "Bluetooth", "Stability Control"],
        description: "Affordable and practical sedan with excellent value for money."
    },
    {
        id: 7,
        name: "Honda HR-V",
        category: "SUV",
        price: 90,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/2023_Honda_HR-V_Advance_i-MMD_CVT_1.5.jpg/960px-2023_Honda_HR-V_Advance_i-MMD_CVT_1.5.jpg",
        alt: "Honda HR-V",
        transmission: "CVT",
        passengers: 5,
        fuel: "Petrol",
        features: ["Air Conditioning", "Honda Sensing", "Panoramic Sunroof", "Leather Seats"],
        description: "Stylish SUV with versatile seating and advanced safety technology."
    }
];

let currentUser = null;
let userBookings = [];
let isLoggedIn = false;
let currentBookingData = null;

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeApp();
    loadCars();
    setupEventListeners();
    populateCarSelect();
    setDefaultDates();
    setDefaultTimes();
});

function initializeApp() {
    console.log('Initializing app...');
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        try {
            currentUser = JSON.parse(savedUser);
            isLoggedIn = true;
            loadUserDashboard();
        } catch (error) {
            console.error('Error parsing saved user:', error);
            localStorage.removeItem('currentUser');
        }
    }
    updateUIForAuthState();
}

function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    const navToggle = document.getElementById('navToggle');
    const loginBtn = document.getElementById('loginBtn');
    const bookingForm = document.getElementById('bookingForm');
    
    if (navToggle) {
        navToggle.addEventListener('click', toggleNavMenu);
    }
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            closeNavMenu();
        });
    });

    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            if (isLoggedIn) {
                scrollToSection('dashboard');
            } else {
                openModal('loginModal');
            }
        });
    }

    const modalCloseButtons = [
        'loginModalClose',
        'registerModalClose',
        'bookingSummaryModalClose',
        'bookingConfirmationModalClose'
    ];
    
    modalCloseButtons.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('click', () => {
                const modalId = id.replace('Close', '');
                closeModal(modalId);
            });
        }
    });

    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    
    if (showRegister) {
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal('loginModal');
            openModal('registerModal');
        });
    }

    if (showLogin) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal('registerModal');
            openModal('loginModal');
        });
    }

    const confirmBookingBtn = document.getElementById('confirmBookingBtn');
    const editBookingBtn = document.getElementById('editBookingBtn');
    const viewDashboardBtn = document.getElementById('viewDashboardBtn');
    const bookAnotherBtn = document.getElementById('bookAnotherBtn');
    
    if (confirmBookingBtn) {
        confirmBookingBtn.addEventListener('click', confirmBooking);
    }
    
    if (editBookingBtn) {
        editBookingBtn.addEventListener('click', function() {
            closeModal('bookingSummaryModal');
        });
    }

    if (viewDashboardBtn) {
        viewDashboardBtn.addEventListener('click', function() {
            closeModal('bookingConfirmationModal');
            scrollToSection('dashboard');
        });
    }

    if (bookAnotherBtn) {
        bookAnotherBtn.addEventListener('click', function() {
            closeModal('bookingConfirmationModal');
            scrollToSection('booking');
        });
    }

    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const contactForm = document.getElementById('contactForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBooking);
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            filterCars(filter);
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
}

function toggleNavMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

function closeNavMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.remove('active');
    }
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const sectionTop = section.offsetTop - navHeight;
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function loadCars() {
    console.log('Loading cars...');
    const carGrid = document.getElementById('carGrid');
    if (!carGrid) {
        console.error('Car grid element not found');
        return;
    }
    
    carGrid.innerHTML = '';
    cars.forEach(car => {
        const card = createCarCard(car);
        carGrid.appendChild(card);
    });
}

function createCarCard(car) {
    const card = document.createElement('div');
    card.className = 'car-card';
    card.dataset.category = car.category;
    
    card.innerHTML = `
        <img src="${car.image}" alt="${car.alt}" class="car-image">
        <div class="car-content">
            <div>
                <h3 class="car-name">${car.name}</h3>
                <p class="car-category">${car.category}</p>
                <div class="car-features">
                    ${car.features.map(feature => `<span class="car-feature">${feature}</span>`).join('')}
                </div>
                <div class="car-price">RM ${car.price}/day</div>
                <p class="car-description">${car.description}</p>
            </div>
        </div>
    `;
    
    return card;
}

function filterCars(filter) {
    const cards = document.querySelectorAll('.car-card');
    cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

function populateCarSelect() {
    const select = document.getElementById('selectedCar');
    if (!select) return;
    
    select.innerHTML = '<option value="">Choose a car</option>';
    cars.forEach(car => {
        const option = document.createElement('option');
        option.value = car.id;
        option.textContent = `${car.name} - RM ${car.price}/day`;
        select.appendChild(option);
    });
}

function setDefaultDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const pickupDateInput = document.getElementById('pickupDate');
    const returnDateInput = document.getElementById('returnDate');
    
    if (pickupDateInput) {
        pickupDateInput.value = today.toISOString().split('T')[0];
    }
    
    if (returnDateInput) {
        returnDateInput.value = tomorrow.toISOString().split('T')[0];
    }
}

function setDefaultTimes() {
    const pickupTimeSelect = document.getElementById('pickupTime');
    const returnTimeSelect = document.getElementById('returnTime');
    
    if (pickupTimeSelect) {
        pickupTimeSelect.value = '10:00';
    }
    
    if (returnTimeSelect) {
        returnTimeSelect.value = '10:00';
    }
}

function formatTime(time) {
    if (!time) return '';
    const hour = parseInt(time.split(':')[0]);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour.toString().padStart(2, '0')}:00 ${ampm}`;
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        isLoggedIn = true;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateUIForAuthState();
        loadUserDashboard();
        closeModal('loginModal');
        alert('Login successful!');
    } else {
        alert('Invalid email or password');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    
    if (!name || !email || !phone || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.find(u => u.email === email)) {
        alert('Email already registered');
        return;
    }
    
    const newUser = { name, email, phone, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    closeModal('registerModal');
    alert('Registration successful! Please login.');
}

function handleContactForm(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    alert(`Thank you ${name}! Your message has been sent. We'll get back to you soon.`);
    e.target.reset();
}

function handleBooking(e) {
    e.preventDefault();
    
    if (!isLoggedIn) {
        alert('Please login to make a booking');
        openModal('loginModal');
        return;
    }
    
    const selectedCarId = document.getElementById('selectedCar').value;
    const pickupLocation = document.getElementById('pickupLocation').value;
    const pickupDate = document.getElementById('pickupDate').value;
    const pickupTime = document.getElementById('pickupTime').value;
    const returnLocation = document.getElementById('returnLocation').value;
    const returnDate = document.getElementById('returnDate').value;
    const returnTime = document.getElementById('returnTime').value;
    
    if (!selectedCarId || !pickupLocation || !pickupDate || !pickupTime || !returnLocation || !returnDate || !returnTime) {
        alert('Please fill in all fields');
        return;
    }
    
    const selectedCar = cars.find(car => car.id == selectedCarId);
    if (!selectedCar) {
        alert('Selected car not found');
        return;
    }
    
    const pickup = new Date(pickupDate);
    const returnD = new Date(returnDate);
    const duration = Math.ceil((returnD - pickup) / (1000 * 60 * 60 * 24));
    
    if (duration <= 0) {
        alert('Return date must be after pickup date');
        return;
    }
    
    const total = duration * selectedCar.price;
    
    currentBookingData = {
        carId: selectedCarId,
        carName: selectedCar.name,
        pickupLocation: pickupLocation,
        pickupDate: pickupDate,
        pickupTime: pickupTime,
        returnLocation: returnLocation,
        returnDate: returnDate,
        returnTime: returnTime,
        duration: duration,
        dailyRate: selectedCar.price,
        total: total
    };
    
    showBookingSummary(currentBookingData);
}

function showBookingSummary(bookingData) {
    const summaryElements = {
        summaryCarName: bookingData.carName,
        summaryPickupLocation: bookingData.pickupLocation,
        summaryPickupDateTime: `${bookingData.pickupDate} at ${formatTime(bookingData.pickupTime)}`,
        summaryReturnLocation: bookingData.returnLocation,
        summaryReturnDateTime: `${bookingData.returnDate} at ${formatTime(bookingData.returnTime)}`,
        summaryDuration: `${bookingData.duration} day${bookingData.duration > 1 ? 's' : ''}`,
        summaryDailyRate: `RM ${bookingData.dailyRate}`,
        summaryTotal: `RM ${bookingData.total}`
    };
    
    Object.keys(summaryElements).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = summaryElements[id];
        }
    });
    
    openModal('bookingSummaryModal');
}

function confirmBooking() {
    if (!currentBookingData) {
        alert('No booking data found');
        return;
    }
    
    const booking = {
        id: Date.now(),
        carName: currentBookingData.carName,
        pickupLocation: currentBookingData.pickupLocation,
        pickupDate: currentBookingData.pickupDate,
        pickupTime: currentBookingData.pickupTime,
        returnLocation: currentBookingData.returnLocation,
        returnDate: currentBookingData.returnDate,
        returnTime: currentBookingData.returnTime,
        duration: currentBookingData.duration,
        dailyRate: currentBookingData.dailyRate,
        total: currentBookingData.total,
        status: 'Confirmed'
    };
    
    userBookings.push(booking);
    localStorage.setItem(`bookings_${currentUser.email}`, JSON.stringify(userBookings));
    
    closeModal('bookingSummaryModal');
    showBookingConfirmation(booking);
    
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.reset();
    }
    setDefaultDates();
    setDefaultTimes();
    loadUserDashboard();
    currentBookingData = null;
}

function showBookingConfirmation(booking) {
    const confirmationElements = {
        confirmationBookingId: `#${booking.id}`,
        confirmationCarName: booking.carName,
        confirmationPickupLocation: booking.pickupLocation,
        confirmationPickupDateTime: `${booking.pickupDate} at ${formatTime(booking.pickupTime)}`,
        confirmationReturnLocation: booking.returnLocation,
        confirmationReturnDateTime: `${booking.returnDate} at ${formatTime(booking.returnTime)}`,
        confirmationDuration: `${booking.duration} day${booking.duration > 1 ? 's' : ''}`,
        confirmationDailyRate: `RM ${booking.dailyRate}`,
        confirmationTotal: `RM ${booking.total}`
    };
    
    Object.keys(confirmationElements).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = confirmationElements[id];
        }
    });
    
    openModal('bookingConfirmationModal');
}

function handleLogout() {
    currentUser = null;
    isLoggedIn = false;
    userBookings = [];
    currentBookingData = null;
    localStorage.removeItem('currentUser');
    updateUIForAuthState();
    scrollToSection('hero');
}

function updateUIForAuthState() {
    const loginBtn = document.getElementById('loginBtn');
    const dashboardSection = document.getElementById('dashboard');
    
    if (loginBtn) {
        loginBtn.textContent = isLoggedIn ? 'Dashboard' : 'Login';
    }
    
    if (dashboardSection) {
        if (isLoggedIn) {
            dashboardSection.classList.remove('hidden');
        } else {
            dashboardSection.classList.add('hidden');
        }
    }
}

function loadUserDashboard() {
    if (!currentUser) return;
    
    const profileElements = {
        profileName: currentUser.name,
        profileEmail: currentUser.email,
        profilePhone: currentUser.phone
    };
    
    Object.keys(profileElements).forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = profileElements[id];
        }
    });
    
    const savedBookings = localStorage.getItem(`bookings_${currentUser.email}`);
    if (savedBookings) {
        try {
            userBookings = JSON.parse(savedBookings);
        } catch (error) {
            console.error('Error parsing bookings:', error);
            userBookings = [];
        }
    }
    
    const bookingsContainer = document.getElementById('bookingsContainer');
    if (!bookingsContainer) return;
    
    if (userBookings.length === 0) {
        bookingsContainer.innerHTML = '<p>No bookings yet. Make your first booking!</p>';
        return;
    }
    
    bookingsContainer.innerHTML = userBookings.map(booking => `
        <div class="booking-item">
            <h4>${booking.carName} - #${booking.id}</h4>
            <div class="booking-details">
                <span>Pickup: ${booking.pickupLocation} on ${booking.pickupDate} at ${formatTime(booking.pickupTime)}</span>
                <span>Return: ${booking.returnLocation} on ${booking.returnDate} at ${formatTime(booking.returnTime)}</span>
                <span>Duration: ${booking.duration} day${booking.duration > 1 ? 's' : ''}</span>
                <span>Total: RM ${booking.total}</span>
                <span class="status status--success">${booking.status}</span>
            </div>
        </div>
    `).join('');
}
