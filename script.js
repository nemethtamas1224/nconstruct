// Navigation scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Floating CTA button visibility
const floatingCTA = document.getElementById('floatingCTA');
const contactSection = document.getElementById('contact');

window.addEventListener('scroll', () => {
    if (contactSection) {
        const contactRect = contactSection.getBoundingClientRect();
        if (contactRect.top < window.innerHeight) {
            floatingCTA.classList.add('hidden');
        } else {
            floatingCTA.classList.remove('hidden');
        }
    }
});

// Floating CTA click handler
floatingCTA.addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// Scroll animations for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Apply observer to service cards, why-us cards, and reference cards
document.querySelectorAll('.service-card, .why-us-card, .reference-card, .stat-box').forEach(el => {
    el.classList.add('scroll-fade');
    observer.observe(el);
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const workType = document.getElementById('workType').value;
        const message = document.getElementById('message').value;
        
        // Validation
        if (!name || !phone || !email || !workType || !message) {
            alert('Kérjük, töltse ki az összes mezőt!');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Kérjük, adjon meg érvényes email címet!');
            return;
        }
        
        // Phone validation (simple)
        const phoneRegex = /^[0-9\+\-\s\(\)]+$/;
        if (!phoneRegex.test(phone)) {
            alert('Kérjük, adjon meg érvényes telefonszámot!');
            return;
        }
        
        // Success message
        alert(`Köszönjük! Az ajánlatkérést elküldtük.\n\nÖsszefoglaló:\nNév: ${name}\nTelefon: ${phone}\nEmail: ${email}\nMunka típusa: ${workType}\n\nHamarosan felvesszük Önnel a kapcsolatot!`);
        
        // Reset form
        contactForm.reset();
    });
}

// CTA buttons click handlers
document.querySelectorAll('.btn-primary, .btn-primary-dark').forEach(btn => {
    btn.addEventListener('click', () => {
        // If it's not in a form, scroll to contact
        if (!btn.closest('form')) {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Reference links
document.querySelectorAll('.reference-card, .section-link').forEach(el => {
    el.addEventListener('click', (e) => {
        if (e.target.closest('a')) return; // Allow link clicks
        e.preventDefault();
    });
});

// Add animation on page load
window.addEventListener('load', () => {
    document.querySelectorAll('.scroll-fade').forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, index * 100);
    });
});

// Mobile menu toggle (if needed in future)
function initMobileMenu() {
    const navbarMenu = document.querySelector('.navbar-menu');
    const navbarCTA = document.querySelector('.navbar-cta');
    
    if (window.innerWidth <= 768) {
        if (navbarMenu) navbarMenu.style.display = 'none';
        if (navbarCTA) navbarCTA.style.display = 'none';
    }
}

initMobileMenu();
window.addEventListener('resize', initMobileMenu);

// Handle "Referenciáink →" button
const referenceButtons = document.querySelectorAll('.btn-secondary');
referenceButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        document.getElementById('references').scrollIntoView({ behavior: 'smooth' });
    });
});
