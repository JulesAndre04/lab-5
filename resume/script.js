// Basic interactions for the web resume page

// Insert current year in footer
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Contact form handling (client-side only)
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const resetBtn = document.getElementById('resetBtn');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Simple validation (HTML handles required) — show friendly message
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        status.textContent = 'Please complete all fields.';
        status.style.color = '#8a1f11';
        return;
      }

      // Simulate sending and give success feedback
      status.style.color = '#0f5132';
      status.textContent = 'Sending...';

      // simulate network delay
      setTimeout(() => {
        status.textContent = `Thanks ${name}! Your message has been received (demo).`;
        form.reset();
      }, 900);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (form) form.reset();
      if (status) {
        status.textContent = '';
      }
    });
  }

  // Smooth anchor scrolling for nav links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (ev) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        ev.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});