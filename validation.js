// ===== FORM VALIDATION SCRIPT WITH VISUAL EFFECTS =====

// Get form and elements
const form = document.getElementById('registrationForm');
const username = document.getElementById('username');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModal');
const progressBar = document.getElementById('progressBar').querySelector('.progress-glow');
const progressText = document.getElementById('progressText');
const strengthText = document.getElementById('strengthText');

// Password toggle buttons
const togglePassword = document.getElementById('togglePassword');
const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');

// Regular expressions for validation
const emailRegex = /^[a-zA-Z0-9]+@[a-zA-Z]{3}\.[a-zA-Z]{2,3}$/;
const phoneRegex = /^\d{10}$/;

// ===== PARTICLE ANIMATION =====
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = this.randomColor();
    }
    
    randomColor() {
        const colors = [
            'rgba(124, 58, 237, 0.5)',
            'rgba(37, 99, 235, 0.5)',
            'rgba(219, 39, 119, 0.5)',
            'rgba(107, 70, 193, 0.5)'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.x > canvas.width || this.x < 0) {
            this.speedX = -this.speedX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.speedY = -this.speedY;
        }
    }
    
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const particles = [];
for (let i = 0; i < 50; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        for (let j = i; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 100)})`;
                ctx.lineWidth = 1;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
    
    requestAnimationFrame(animateParticles);
}

animateParticles();

// ===== PASSWORD TOGGLE =====
togglePassword.addEventListener('click', () => {
    togglePasswordVisibility(password, togglePassword);
});

toggleConfirmPassword.addEventListener('click', () => {
    togglePasswordVisibility(confirmPassword, toggleConfirmPassword);
});

function togglePasswordVisibility(inputField, button) {
    const eyeOpen = button.querySelector('.eye-open');
    const eyeClosed = button.querySelector('.eye-closed');
    
    if (inputField.type === 'password') {
        inputField.type = 'text';
        eyeOpen.style.display = 'none';
        eyeClosed.style.display = 'block';
    } else {
        inputField.type = 'password';
        eyeOpen.style.display = 'block';
        eyeClosed.style.display = 'none';
    }
}

// ===== EVENT LISTENERS =====
form.addEventListener('submit', handleSubmit);

username.addEventListener('input', () => {
    validateField(username, validateUsername);
    updateProgress();
});

email.addEventListener('input', () => {
    validateField(email, validateEmail);
    updateProgress();
});

phone.addEventListener('input', () => {
    validateField(phone, validatePhone);
    updateProgress();
});

password.addEventListener('input', () => {
    validateField(password, validatePassword);
    updatePasswordStrength(password.value);
    updatePasswordRequirements(password.value);
    if (confirmPassword.value.trim() !== '') {
        validateField(confirmPassword, validateConfirmPassword);
    }
    updateProgress();
});

confirmPassword.addEventListener('input', () => {
    validateField(confirmPassword, validateConfirmPassword);
    updateProgress();
});

// ===== CLOSE MODAL =====
closeModalBtn.addEventListener('click', () => {
    successModal.classList.add('hidden');
    form.reset();
    resetForm();
});

// ===== FORM SUBMISSION =====
function handleSubmit(e) {
    e.preventDefault();
    
    successModal.classList.add('hidden');
    
    const isUsernameValid = validateField(username, validateUsername);
    const isEmailValid = validateField(email, validateEmail);
    const isPhoneValid = validateField(phone, validatePhone);
    const isPasswordValid = validateField(password, validatePassword);
    const isConfirmPasswordValid = validateField(confirmPassword, validateConfirmPassword);
    
    if (isUsernameValid && isEmailValid && isPhoneValid && isPasswordValid && isConfirmPasswordValid) {
        successModal.classList.remove('hidden');
        console.log('Form submitted successfully!');
        console.log({
            username: username.value,
            email: email.value,
            phone: phone.value,
            password: password.value
        });
    } else {
        const firstError = form.querySelector('.form-group.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
}

// ===== GENERIC VALIDATION =====
function validateField(field, validationFunction) {
    const formGroup = field.parentElement.parentElement;
    const errorMessage = formGroup.querySelector('.error-message');
    
    const result = validationFunction(field.value);
    
    if (result.isValid) {
        formGroup.classList.remove('error');
        formGroup.classList.add('success');
        errorMessage.textContent = '';
        return true;
    } else {
        formGroup.classList.remove('success');
        formGroup.classList.add('error');
        errorMessage.textContent = result.message;
        return false;
    }
}

// ===== VALIDATION FUNCTIONS =====

function validateUsername(value) {
    const trimmedValue = value.trim();
    
    if (trimmedValue === '') {
        return { isValid: false, message: 'Username cannot be empty' };
    }
    
    if (trimmedValue.length < 3) {
        return { isValid: false, message: 'Username must be at least 3 characters' };
    }
    
    return { isValid: true, message: '' };
}

function validateEmail(value) {
    const trimmedValue = value.trim();
    
    if (trimmedValue === '') {
        return { isValid: false, message: 'Email cannot be empty' };
    }
    
    if (!emailRegex.test(trimmedValue)) {
        return { 
            isValid: false, 
            message: 'Format: letters@xxx.xx or letters@xxx.xxx (3 letters between @ and .)' 
        };
    }
    
    return { isValid: true, message: '' };
}

function validatePhone(value) {
    const trimmedValue = value.trim();
    
    if (trimmedValue === '') {
        return { isValid: false, message: 'Phone number cannot be empty' };
    }
    
    if (!phoneRegex.test(trimmedValue)) {
        return { isValid: false, message: 'Must be exactly 10 digits (numbers only)' };
    }
    
    return { isValid: true, message: '' };
}

function validatePassword(value) {
    const trimmedValue = value.trim();
    
    if (trimmedValue === '') {
        return { isValid: false, message: 'Password cannot be empty' };
    }
    
    if (trimmedValue.length < 7) {
        return { isValid: false, message: 'Password must be at least 7 characters' };
    }
    
    if (!/[A-Z]/.test(trimmedValue)) {
        return { isValid: false, message: 'Must contain at least one capital letter' };
    }
    
    if (!/\d/.test(trimmedValue)) {
        return { isValid: false, message: 'Must contain at least one digit' };
    }
    
    if (!/[&$#@]/.test(trimmedValue)) {
        return { isValid: false, message: 'Must contain at least one special character (&, $, #, @)' };
    }
    
    return { isValid: true, message: '' };
}

function validateConfirmPassword(value) {
    const trimmedValue = value.trim();
    const passwordValue = password.value.trim();
    
    if (trimmedValue === '') {
        return { isValid: false, message: 'Please confirm your password' };
    }
    
    if (trimmedValue !== passwordValue) {
        return { isValid: false, message: 'Passwords do not match' };
    }
    
    return { isValid: true, message: '' };
}

// ===== PASSWORD STRENGTH METER =====
function updatePasswordStrength(value) {
    const strengthBars = document.querySelectorAll('.strength-bar');
    let strength = 0;
    
    if (value.length >= 7) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/\d/.test(value)) strength++;
    if (/[&$#@]/.test(value)) strength++;
    
    strengthBars.forEach((bar, index) => {
        if (index < strength) {
            bar.classList.add('active');
        } else {
            bar.classList.remove('active');
        }
    });
    
    const strengthTexts = ['Weak', 'Fair', 'Good', 'Strong'];
    if (value.length === 0) {
        strengthText.textContent = 'Enter password';
        strengthText.style.color = 'rgba(255, 255, 255, 0.7)';
    } else {
        strengthText.textContent = strengthTexts[strength - 1] || 'Very Weak';
        const colors = ['#dc2626', '#f97316', '#eab308', '#10b981'];
        strengthText.style.color = colors[strength - 1] || '#dc2626';
    }
}

// ===== PASSWORD REQUIREMENTS CHECKER =====
function updatePasswordRequirements(value) {
    const requirements = [
        { id: 'req-length', test: value.length >= 7 },
        { id: 'req-capital', test: /[A-Z]/.test(value) },
        { id: 'req-digit', test: /\d/.test(value) },
        { id: 'req-special', test: /[&$#@]/.test(value) }
    ];
    
    requirements.forEach(req => {
        const element = document.getElementById(req.id);
        if (req.test) {
            element.classList.add('met');
        } else {
            element.classList.remove('met');
        }
    });
}

// ===== PROGRESS BAR =====
function updateProgress() {
    const fields = [username, email, phone, password, confirmPassword];
    let validCount = 0;
    
    fields.forEach(field => {
        const formGroup = field.parentElement.parentElement;
        if (formGroup.classList.contains('success')) {
            validCount++;
        }
    });
    
    const percentage = (validCount / fields.length) * 100;
    progressBar.style.width = percentage + '%';
    progressText.textContent = Math.round(percentage) + '% Complete';
}

// ===== RESET FORM =====
function resetForm() {
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        group.classList.remove('success', 'error');
        group.querySelector('.error-message').textContent = '';
    });
    
    const strengthBars = document.querySelectorAll('.strength-bar');
    strengthBars.forEach(bar => bar.classList.remove('active'));
    
    strengthText.textContent = 'Enter password';
    strengthText.style.color = 'rgba(255, 255, 255, 0.7)';
    
    const requirements = document.querySelectorAll('.requirement');
    requirements.forEach(req => req.classList.remove('met'));
    
    progressBar.style.width = '0%';
    progressText.textContent = '0% Complete';
}

// ===== INPUT FOCUS EFFECTS =====
const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
    input.addEventListener('focus', function() {
        const icon = this.parentElement.querySelector('.input-icon');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(5deg)';
        }
    });
    
    input.addEventListener('blur', function() {
        const icon = this.parentElement.querySelector('.input-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

// Initialize
updatePasswordRequirements('');
