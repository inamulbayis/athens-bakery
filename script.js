document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for scroll animations (excluding hero section)
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements that need animations below the fold
  const animatedElements = document.querySelectorAll('.section-header, .feature-card, .product-card');
  animatedElements.forEach(el => observer.observe(el));

  // Newsletter form submission prevention (mock)
  const form = document.querySelector('.newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input.value) {
        input.value = 'Thank you for subscribing!';
        setTimeout(() => {
          input.value = '';
        }, 3000);
      }
    });
  }
});
