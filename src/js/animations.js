// animations.js — scroll reveal + newsletter form handler
document.addEventListener('DOMContentLoaded', () => {

  // ── Scroll Reveal ─────────────────────────────────────────────────────────
  const revealElements = document.querySelectorAll('[data-reveal]');

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => {
      // If the element is already in the viewport on load, reveal immediately
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  } else {
    // Fallback: show all immediately if IntersectionObserver not supported
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // ── Newsletter Form ───────────────────────────────────────────────────────
  const form = document.getElementById('newsletter-form');
  const successMsg = document.getElementById('newsletter-success');

  if (form && successMsg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('#newsletter-email');
      if (emailInput && emailInput.value.trim()) {
        form.style.display = 'none';
        successMsg.classList.add('is-visible');
      }
    });
  }
});
