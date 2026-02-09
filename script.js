// ============================================
// SERVICE DETAILS DATABASE
// ============================================

const serviceDetails = {
    general: {
        title: "General Treatment",
        icon: "🏥",
        description: "Comprehensive medical care for general health conditions with experienced healthcare professionals.",
        details: [
            "Complete physical examinations",
            "Diagnosis and treatment of common illnesses",
            "Health screening and prevention",
            "Chronic disease management"
        ]
    },
    cardiology: {
        title: "Cardiology",
        icon: "❤️",
        description: "Specialized cardiac care and treatment for heart-related conditions with state-of-the-art equipment.",
        details: [
            "Heart disease diagnosis",
            "Cardiac surgery services",
            "ECG and stress testing",
            "Preventive cardiac care"
        ]
    },
    neurology: {
        title: "Neurology",
        icon: "🧠",
        description: "Expert neurological services for brain and nervous system disorders with modern diagnostic tools.",
        details: [
            "Neurological disorder treatment",
            "Brain imaging and diagnostics",
            "Stroke management",
            "Neurological rehabilitation"
        ]
    },
    dental: {
        title: "Dental Care",
        icon: "🦷",
        description: "Complete dental services from routine checkups to advanced cosmetic and restorative procedures.",
        details: [
            "Routine dental checkups",
            "Cosmetic dentistry",
            "Teeth whitening",
            "Orthodontic treatment"
        ]
    },
    pediatrics: {
        title: "Pediatrics",
        icon: "👶",
        description: "Specialized care for children and infants with compassionate and skilled pediatric specialists.",
        details: [
            "Child health checkups",
            "Vaccination programs",
            "Growth monitoring",
            "Pediatric emergency care"
        ]
    },
    emergency: {
        title: "Emergency",
        icon: "🩺",
        description: "24/7 emergency services with rapid response and critical care for urgent medical situations.",
        details: [
            "24/7 emergency response",
            "Critical care services",
            "Trauma management",
            "Emergency surgery"
        ]
    }
};

// ============================================
// MOBILE MENU TOGGLE FUNCTIONALITY
// ============================================

const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', function() {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        nav.classList.remove('active');
    });
});

// ============================================
// HEADER SCROLL EFFECT
// ============================================

window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============================================
// ACTIVE NAVIGATION LINK TRACKING
// ============================================

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

updateActiveNavLink();

// ============================================
// SCROLL ANIMATIONS (INTERSECTION OBSERVER)
// ============================================

const observeElements = document.querySelectorAll('.fade-up');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

observeElements.forEach(el => {
    observer.observe(el);
});

// ============================================
// STATISTICS COUNTER ANIMATION
// ============================================

function animateCounter() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 50;

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;

            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target + '+';
            }
        };

        // Only start counting when visible
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                updateCount();
                observer.unobserve(counter);
            }
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

animateCounter();

// ============================================
// SERVICE CARD MODAL FUNCTIONALITY
// ============================================

const serviceCards = document.querySelectorAll('.service-card');
const modal = document.getElementById('serviceModal');
const modalClose = document.getElementById('modalClose');
const modalCTA = document.getElementById('modalCTA');

serviceCards.forEach(card => {
    card.addEventListener('click', function() {
        const serviceType = this.getAttribute('data-service');
        const service = serviceDetails[serviceType];

        document.getElementById('modalIcon').innerText = service.icon;
        document.getElementById('modalTitle').innerText = service.title;
        document.getElementById('modalDescription').innerText = service.description;

        const detailsList = document.getElementById('modalDetails');
        detailsList.innerHTML = service.details
            .map(detail => `<li>${detail}</li>`)
            .join('');

        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
});

modalClose.addEventListener('click', function() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
});

modalCTA.addEventListener('click', function() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
    document.getElementById('appointmentBtn').click();
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// ============================================
// APPOINTMENT BUTTON FUNCTIONALITY
// ============================================

const appointmentBtn = document.getElementById('appointmentBtn');
const appointmentSection = document.getElementById('appointments');

appointmentBtn.addEventListener('click', function() {
    appointmentSection.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('name').focus();
});

// ============================================
// FORM VALIDATION & SUBMISSION
// ============================================

const appointmentForm = document.getElementById('appointmentForm');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const submitBtn = document.getElementById('submitBtn');

// Real-time validation
const formInputs = document.querySelectorAll('.form-group input, .form-group select');

formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        validateField(this);
    });

    input.addEventListener('input', function() {
        clearFieldError(this);
    });
});

function validateField(field) {
    const errorElement = document.getElementById(field.id + 'Error');
    let isValid = true;
    let errorMsg = '';

    if (field.id === 'name') {
        if (field.value.trim().length < 3) {
            isValid = false;
            errorMsg = 'Name must be at least 3 characters';
        }
    }

    if (field.id === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            errorMsg = 'Please enter a valid email address';
        }
    }

    if (field.id === 'phone') {
        const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
        const cleanPhone = field.value.replace(/\s/g, '');
        if (cleanPhone.length < 10) {
            isValid = false;
            errorMsg = 'Please enter a valid phone number';
        }
    }

    if (field.id === 'date') {
        const selectedDate = new Date(field.value);
        const today = new Date();
        if (selectedDate < today) {
            isValid = false;
            errorMsg = 'Please select a future date';
        }
    }

    if (!isValid) {
        field.style.borderColor = 'var(--error-color)';
        if (errorElement) {
            errorElement.textContent = errorMsg;
        }
    }

    return isValid;
}

function clearFieldError(field) {
    field.style.borderColor = 'var(--border-color)';
    const errorElement = document.getElementById(field.id + 'Error');
    if (errorElement) {
        errorElement.textContent = '';
    }
}

appointmentForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Clear previous messages
    successMessage.classList.remove('show');
    errorMessage.classList.remove('show');

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const department = document.getElementById('department').value;
    const date = document.getElementById('date').value;
    const message = document.getElementById('message').value;

    // Validate all fields
    let allFieldsValid = true;
    const requiredFields = [
        document.getElementById('name'),
        document.getElementById('email'),
        document.getElementById('phone'),
        document.getElementById('department'),
        document.getElementById('date')
    ];

    requiredFields.forEach(field => {
        if (!validateField(field)) {
            allFieldsValid = false;
        }
    });

    if (!allFieldsValid) {
        showErrorMessage('Please correct the errors in the form');
        return;
    }

    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Submitting...</span>';

    // Simulate API call
    setTimeout(() => {
        // Show success message
        successMessage.classList.add('show');

        // Log appointment data
        console.log({
            Name: name,
            Email: email,
            Phone: phone,
            Department: department,
            'Preferred Date': date,
            Message: message || 'No message provided',
            'Submitted at': new Date().toLocaleString()
        });

        // Reset form
        appointmentForm.reset();

        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Submit Appointment Request</span>';

        // Hide success message after 6 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 6000);

        // Clear field styling
        requiredFields.forEach(field => {
            field.style.borderColor = 'var(--border-color)';
        });
    }, 1500);
});

function showErrorMessage(message) {
    const errorElement = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    errorText.textContent = message;
    errorElement.classList.add('show');

    setTimeout(() => {
        errorElement.classList.remove('show');
    }, 5000);
}

// ============================================
// SET MINIMUM DATE TO TODAY
// ============================================

const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// ============================================
// CLOSE MENU WHEN CLICKING ELSEWHERE
// ============================================

document.addEventListener('click', function(e) {
    const isNav = nav.contains(e.target);
    const isToggle = menuToggle.contains(e.target);

    if (!isNav && !isToggle && nav.classList.contains('active')) {
        menuToggle.classList.remove('active');
        nav.classList.remove('active');
    }
});

// ============================================
// SMOOTH SCROLL FOR NAVIGATION LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// FORM FOCUS MANAGEMENT
// ============================================

const formGroups = document.querySelectorAll('.form-group');

formGroups.forEach(group => {
    const input = group.querySelector('input, select, textarea');
    if (input) {
        input.addEventListener('focus', function() {
            group.style.opacity = '1';
        });
    }
});

// ============================================
// PREVENT FORM DOUBLE SUBMISSION
// ============================================

appointmentForm.addEventListener('submit', function() {
    submitBtn.disabled = true;
});

// ============================================
// KEYBOARD NAVIGATION
// ============================================

document.addEventListener('keydown', function(e) {
    // Close modal with Escape key
    if (e.key === 'Escape' && modal.classList.contains('show')) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// ============================================
// PERFORMANCE: Lazy load animations
// ============================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
    document.documentElement.style.scrollBehavior = 'auto';
    document.querySelectorAll('[class*="animation"], [class*="fade"], [class*="slide"]')
        .forEach(el => {
            el.style.animation = 'none';
        });
}

// ============================================
// CONTACT INFORMATION COPY FUNCTIONALITY
// ============================================

const footerLinks = document.querySelectorAll('.footer-section');

footerLinks.forEach(section => {
    const contactInfo = section.querySelector('p');
    if (contactInfo && (contactInfo.textContent.includes('@') || contactInfo.textContent.includes('+'))) {
        contactInfo.style.cursor = 'pointer';
        contactInfo.title = 'Click to copy';

        contactInfo.addEventListener('click', function(e) {
            e.preventDefault();
            const text = this.textContent.trim();
            navigator.clipboard.writeText(text).then(() => {
                const originalText = this.textContent;
                this.textContent = 'Copied!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            });
        });
    }
});

// ============================================
// DEVICE DETECTION FOR BETTER UX
// ============================================

const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

if (isMobile) {
    document.body.classList.add('mobile');
    // Adjust touch targets for mobile
    document.querySelectorAll('button, a').forEach(el => {
        el.style.minHeight = '44px';
    });
}

// ============================================
// ACCESSIBILITY: Focus trap in modal
// ============================================

const modalContent = document.querySelector('.modal-content');

modal.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        const focusableElements = modalContent.querySelectorAll('button, [href], input');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});

console.log('Healthcare Hospital Website Loaded Successfully! ✓');
