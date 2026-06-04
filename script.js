// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', function () {
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.classList.remove('active');
    });
});

// Open Modal
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

// Close Modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Switch between Login and Signup Modals
function switchModal(closeId, openId) {
    closeModal(closeId);

    setTimeout(function () {
        openModal(openId);
    }, 300);
}

// Close Modal when clicking outside
window.addEventListener('click', function (e) {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target.id);
    }
});

// Handle Login
function handleLogin(event) {
    event.preventDefault();

    let email = document.getElementById('loginEmail').value;

    let userName = email.split('@')[0];

    localStorage.setItem(
        'user',
        JSON.stringify({
            name: userName,
            email: email
        })
    );

    alert('Login Successful! Welcome ' + userName);

    updateUIForLoggedInUser(userName);

    closeModal('loginModal');
}

// Handle Signup
function handleSignup(event) {
    event.preventDefault();

    let name = document.getElementById('signupName').value;
    let email = document.getElementById('signupEmail').value;

    localStorage.setItem(
        'user',
        JSON.stringify({
            name: name,
            email: email
        })
    );

    alert('Registration Successful! Welcome ' + name);

    updateUIForLoggedInUser(name);

    closeModal('signupModal');
}

// Update UI After Login
function updateUIForLoggedInUser(userName) {
    document.querySelector('.nav-buttons').style.display = 'none';

    let userMenu = document.getElementById('userMenu');

    userMenu.classList.add('active');

    document.getElementById('userInitial').textContent =
        userName.charAt(0).toUpperCase();
}

// Toggle User Dropdown
function toggleDropdown() {
    document.getElementById('dropdown').classList.toggle('active');
}

// Close Dropdown When Clicking Outside
document.addEventListener('click', function (e) {
    let userMenu = document.getElementById('userMenu');
    let dropdown = document.getElementById('dropdown');

    if (!userMenu.contains(e.target)) {
        dropdown.classList.remove('active');
    }
});

// Profile
function viewProfile() {
    alert('Profile Page - Coming Soon!');
    toggleDropdown();
}

// Settings
function viewSettings() {
    alert('Settings Page - Coming Soon!');
    toggleDropdown();
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {

        localStorage.removeItem('user');

        document.querySelector('.nav-buttons').style.display = 'flex';

        document.getElementById('userMenu').classList.remove('active');

        alert('Logged out successfully!');
    }

    toggleDropdown();
}

// Check User Login on Page Load
window.addEventListener('load', function () {

    let user = localStorage.getItem('user');

    if (user) {

        let userData = JSON.parse(user);

        updateUIForLoggedInUser(userData.name);
    }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        let target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});