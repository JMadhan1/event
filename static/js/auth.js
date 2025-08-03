// Authentication JavaScript for EventCraftPro
document.addEventListener('DOMContentLoaded', function() {
    initAuth();
});

function initAuth() {
    setupFormToggle();
    setupFormValidation();
    setupOTPInput();
    setupPasswordStrength();
    setupFormSubmissions();
}

// Form Toggle between Login and Register
function setupFormToggle() {
    const authToggle = document.getElementById('authToggle');
    const authTitle = document.getElementById('authTitle');
    const authSubtitle = document.getElementById('authSubtitle');
    const authToggleText = document.getElementById('authToggleText');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    let isLoginMode = true;
    
    authToggle.addEventListener('click', function() {
        isLoginMode = !isLoginMode;

        if (isLoginMode) {
            // Switch to login mode
            loginForm.style.display = 'block';
            registerForm.style.display = 'none';
            authTitle.textContent = 'Welcome Back!';
            authSubtitle.textContent = 'Sign in to create beautiful invitations';
            authToggle.textContent = 'Sign up here';
            authToggleText.childNodes[0].textContent = "Don't have an account? ";
        } else {
            // Switch to register mode
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
            authTitle.textContent = 'Join EventCraftPro!';
            authSubtitle.textContent = 'Create your account to get started';
            authToggle.textContent = 'Sign in here';
            authToggleText.childNodes[0].textContent = 'Already have an account? ';
        }

        // Clear form errors
        clearFormErrors();

        // Reset forms
        loginForm.reset();
        registerForm.reset();
    });
}

// Form Validation
function setupFormValidation() {
    // Real-time validation for register form
    const registerName = document.getElementById('registerName');
    const registerMobile = document.getElementById('registerMobile');
    const registerEmail = document.getElementById('registerEmail');
    const registerPassword = document.getElementById('registerPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    
    if (registerName) {
        registerName.addEventListener('blur', function() {
            validateField(this, this.value.trim().length >= 2, 'Name must be at least 2 characters