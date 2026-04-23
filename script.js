// Load saved content from localStorage (set by admin)
document.addEventListener('DOMContentLoaded', () => {
  const saved = JSON.parse(localStorage.getItem('landingContent')) || {};

  // Helper to safely set text content
  const setContent = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  // Set image src
  const setImage = (id, src) => {
    const img = document.getElementById(id);
    if (img && src) img.src = src;
  };

  // Hero Section
  setContent('hero-title', saved.heroTitle || 'Unlock Your Inner Power');
  setContent('hero-subtitle', saved.heroSubtitle || 'Join a community of unstoppable women building the life they deserve. Get my free empowerment toolkit today.');
  const heroBtn = document.getElementById('hero-btn');
  if (heroBtn) heroBtn.textContent = saved.heroBtnText || 'Start Your Journey →';
  if (heroBtn && saved.heroBtnLink) heroBtn.href = saved.heroBtnLink;
  setImage('hero-img', saved.heroImage || 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600');

  // About Section
  setContent('about-heading', saved.aboutHeading || 'You Deserve More');
  setContent('about-text', saved.aboutText || "I'm an affiliate marketer and coach dedicated to helping women break through limiting beliefs, build confidence, and create financial freedom. This is more than a page — it's your invitation to rise.");

  // Resources Section
  setContent('resources-heading', saved.resourcesHeading || 'Tools to Elevate Your Life');
  setContent('card1-title', saved.card1Title || 'Confidence Blueprint');
  setContent('card1-desc', saved.card1Desc || 'A step-by-step guide to rewiring self-doubt into unstoppable self-belief.');
  setContent('card2-title', saved.card2Title || 'Wealth Mindset');
  setContent('card2-desc', saved.card2Desc || 'Learn how to attract abundance and build a side income you love.');
  setContent('card3-title', saved.card3Title || 'Sisterhood Circle');
  setContent('card3-desc', saved.card3Desc || 'Connect with like-minded women on the same journey.');

  // Testimonials
  setContent('testimonials-heading', saved.testimonialsHeading || 'Real Women, Real Results');
  setContent('testimonial1-text', saved.testimonial1Text || '"This community changed my life. I finally believe in myself."');
  setContent('testimonial1-author', saved.testimonial1Author || '– Sarah J.');
  setContent('testimonial2-text', saved.testimonial2Text || '"The resources here helped me start my own online business."');
  setContent('testimonial2-author', saved.testimonial2Author || '– Michelle W.');
  setContent('testimonial3-text', saved.testimonial3Text || '"I\'ve never felt more empowered and supported."');
  setContent('testimonial3-author', saved.testimonial3Author || '– Jasmine T.');
});
// Hamburger Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when a nav link is clicked (optional)
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ... rest of your existing script.js content (the localStorage loader) ...
});