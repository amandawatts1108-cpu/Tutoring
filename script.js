// ============================================================
// Amanda Watts Tutoring — script.js
// ============================================================

// ---------- Navbar: shadow on scroll ----------
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ---------- Mobile hamburger menu ----------
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ---------- Smooth active nav highlighting ----------
const sections = document.querySelectorAll('section[id]');
const navItems  = document.querySelectorAll('.nav-links a:not(.btn)');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observer.observe(s));

// ---------- Contact form: client-side validation & submit ----------
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name  = form.parentName.value.trim();
  const email = form.email.value.trim();

  if (!name) {
    showError(form.parentName, 'Please enter your name.');
    return;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError(form.email, 'Please enter a valid email address.');
    return;
  }

  // Simulate submission
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  setTimeout(() => {
    form.reset();
    formSuccess.hidden = false;
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    btn.textContent = 'Send Message';
    btn.disabled = false;
  }, 800);
});

function showError(input, message) {
  clearErrors();
  input.style.borderColor = '#d93025';
  input.style.boxShadow   = '0 0 0 3px rgba(217, 48, 37, 0.15)';
  const err = document.createElement('span');
  err.className = 'field-error';
  err.style.cssText = 'color:#d93025;font-size:0.82rem;margin-top:0.2rem;';
  err.textContent = message;
  input.parentNode.appendChild(err);
  input.focus();

  input.addEventListener('input', clearErrors, { once: true });
}

function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.remove());
  document.querySelectorAll('input, textarea').forEach(el => {
    el.style.borderColor = '';
    el.style.boxShadow   = '';
  });
  formSuccess.hidden = true;
}

// ---------- Scroll-in animation ----------
const animateEls = document.querySelectorAll(
  '.service-card, .step, .testimonial-card, .session-option, .hero-card'
);

const fadeIn = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
      fadeIn.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

animateEls.forEach((el, i) => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(20px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
  fadeIn.observe(el);
});
