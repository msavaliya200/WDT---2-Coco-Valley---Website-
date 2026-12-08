// login.js - validation for the Login and Registration forms (login.html)

// Get the forms and the links used to switch between them
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

// Simple Regex patterns
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // something@something.something
const mobilePattern = /^[0-9]{10}$/;                  // exactly 10 digits

// Show an error message under a field
function showError(errorId, message) {
    document.getElementById(errorId).textContent = message;
}

// Remove all error messages inside a form
function clearErrors(form) {
    const errors = form.querySelectorAll(".error-msg");
    for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
    }
}

// Switch to the registration form
showRegister.addEventListener("click", function (event) {
    event.preventDefault();
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    document.getElementById("pageTitle").textContent = "Create Account";
    document.getElementById("pageSubtitle").textContent = "Register to join Coco Valley";
});

// Switch back to the login form
showLogin.addEventListener("click", function (event) {
    event.preventDefault();
    registerForm.style.display = "none";
    loginForm.style.display = "block";
    document.getElementById("pageTitle").textContent = "Welcome Back";
    document.getElementById("pageSubtitle").textContent = "Sign in to your account";
});

// ---------- LOGIN FORM ----------
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();          // stop the form from submitting by itself
    clearErrors(loginForm);

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    let isValid = true;              // becomes false if any check fails

    // Email check
    if (email === "") {
        showError("emailError", "Email is required.");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        showError("emailError", "Enter a valid email address.");
        isValid = false;
    }

    // Password check
    if (password === "") {
        showError("passwordError", "Password is required.");
        isValid = false;
    } else if (password.length < 8) {
        showError("passwordError", "Password must be at least 8 characters.");
        isValid = false;
    }

    // All fine -> success message, then go to Home Page
    if (isValid) {
        alert("Login Successful!");
        window.location.href = "home.html";
    }
});

// ---------- REGISTRATION FORM ----------
registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors(registerForm);

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const mobile = document.getElementById("regMobile").value.trim();
    const password = document.getElementById("regPassword").value.trim();
    const confirmPassword = document.getElementById("regConfirm").value.trim();
    let isValid = true;

    // Name check
    if (name === "") {
        showError("regNameError", "Full name is required.");
        isValid = false;
    }

    // Email check
    if (email === "") {
        showError("regEmailError", "Email is required.");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        showError("regEmailError", "Enter a valid email address.");
        isValid = false;
    }

    // Mobile check
    if (mobile === "") {
        showError("regMobileError", "Mobile number is required.");
        isValid = false;
    } else if (!mobilePattern.test(mobile)) {
        showError("regMobileError", "Mobile number must be exactly 10 digits.");
        isValid = false;
    }

    // Password check
    if (password === "") {
        showError("regPasswordError", "Password is required.");
        isValid = false;
    } else if (password.length < 8) {
        showError("regPasswordError", "Password must be at least 8 characters.");
        isValid = false;
    }

    // Confirm password check
    if (confirmPassword === "") {
        showError("regConfirmError", "Please confirm your password.");
        isValid = false;
    } else if (password !== confirmPassword) {
        showError("regConfirmError", "Passwords do not match.");
        isValid = false;
    }

    // All fine -> success message, then go to Home Page
    if (isValid) {
        alert("Registration Successful!");
        window.location.href = "home.html";
    }
});
