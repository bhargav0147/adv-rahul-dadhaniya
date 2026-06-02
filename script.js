/* ===== NAVBAR SCROLL EFFECT ===== */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ===== MOBILE MENU TOGGLE ===== */
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navOverlay = document.querySelector('.nav-overlay');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    if (navOverlay) navOverlay.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });
}

if (navOverlay) {
  navOverlay.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  });
});

/* ===== SCROLL REVEAL ===== */
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;
    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isActive = item.classList.contains('active');
    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    // Toggle current
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

/* ===== WHATSAPP FORM INTEGRATION ===== */
const WHATSAPP_NUMBER = '919624135975';

function buildWhatsAppURL(form, formTitle) {
  let message = `*${formTitle}*\n\n`;
  const groups = form.querySelectorAll('.form-group');

  groups.forEach(group => {
    const label = group.querySelector('label')?.textContent || '';
    const input = group.querySelector('input, select, textarea');
    if (input && input.value.trim()) {
      message += `*${label}:* ${input.value.trim()}\n`;
    }
  });

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* ===== FORM VALIDATION ===== */
function validateForm(formId, successId, formTitle) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Clear previous errors
    form.querySelectorAll('.form-group').forEach(group => {
      group.classList.remove('error');
    });

    // Validate required fields
    form.querySelectorAll('[required]').forEach(field => {
      const group = field.closest('.form-group');
      const errorEl = group ? group.querySelector('.form-error') : null;

      if (!field.value.trim()) {
        isValid = false;
        if (group) group.classList.add('error');
        if (errorEl) errorEl.textContent = 'This field is required';
      } else if (field.type === 'email' && !isValidEmail(field.value)) {
        isValid = false;
        if (group) group.classList.add('error');
        if (errorEl) errorEl.textContent = 'Please enter a valid email';
      } else if (field.type === 'tel' && !isValidPhone(field.value)) {
        isValid = false;
        if (group) group.classList.add('error');
        if (errorEl) errorEl.textContent = 'Please enter a valid phone number';
      }
    });

    if (isValid) {
      // Open WhatsApp with form data
      if (formTitle) {
        const whatsappURL = buildWhatsAppURL(form, formTitle);
        window.open(whatsappURL, '_blank');
      }

      form.style.display = 'none';
      const successEl = document.getElementById(successId);
      if (successEl) {
        successEl.classList.add('show');
      }
      // Reset form
      setTimeout(() => {
        form.style.display = '';
        form.reset();
        if (successEl) successEl.classList.remove('show');
      }, 5000);
    }
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[\+]?[0-9\s\-\(\)]{7,15}$/.test(phone);
}

// Initialize form validations with WhatsApp message titles
validateForm('consultationForm', 'consultationSuccess', 'Legal Consultation Request');
validateForm('contactForm', 'contactSuccess', 'New Contact Message');
validateForm('appointmentForm', 'appointmentSuccess', 'Appointment Booking');
validateForm('leadMagnetForm', 'leadMagnetSuccess', null);

/* ===== SMOOTH SCROLLING ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

/* ===== DATE PICKER MIN DATE ===== */
const dateInputs = document.querySelectorAll('input[type="date"]');
if (dateInputs.length) {
  const today = new Date().toISOString().split('T')[0];
  dateInputs.forEach(input => {
    input.setAttribute('min', today);
  });
}

/* ===== INTERSECTION OBSERVER FOR STAGGERED ANIMATIONS ===== */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const children = entry.target.querySelectorAll('.reveal');
      children.forEach((child, index) => {
        setTimeout(() => {
          child.classList.add('active');
        }, index * 100);
      });
      staggerObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.stagger-group').forEach(group => {
  staggerObserver.observe(group);
});

/* ===== COUNTER ANIMATION ===== */
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current) + '+';
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + '+';
      }
    };

    updateCounter();
  });
}

// Trigger counter animation when hero stats are visible
const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statsObserver.observe(statsSection);
}