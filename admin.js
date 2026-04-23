document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('admin-form');
  const messageEl = document.getElementById('save-message');

  // Default content (same as initial landing page)
  const defaults = {
    heroTitle: 'Unlock Your Inner Power',
    heroSubtitle: 'Join a community of unstoppable women building the life they deserve. Get my free empowerment toolkit today.',
    heroBtnText: 'Start Your Journey →',
    heroBtnLink: '#',
    heroImage: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600',
    aboutHeading: 'You Deserve More',
    aboutText: "I'm an affiliate marketer and coach dedicated to helping women break through limiting beliefs, build confidence, and create financial freedom. This is more than a page — it's your invitation to rise.",
    resourcesHeading: 'Tools to Elevate Your Life',
    card1Title: 'Confidence Blueprint',
    card1Desc: 'A step-by-step guide to rewiring self-doubt into unstoppable self-belief.',
    card2Title: 'Wealth Mindset',
    card2Desc: 'Learn how to attract abundance and build a side income you love.',
    card3Title: 'Sisterhood Circle',
    card3Desc: 'Connect with like-minded women on the same journey.',
    testimonialsHeading: 'Real Women, Real Results',
    testimonial1Text: '"This community changed my life. I finally believe in myself."',
    testimonial1Author: '– Sarah J.',
    testimonial2Text: '"The resources here helped me start my own online business."',
    testimonial2Author: '– Michelle W.',
    testimonial3Text: '"I\'ve never felt more empowered and supported."',
    testimonial3Author: '– Jasmine T.'
  };

  // Load saved or default values into form
  function loadForm(data) {
    for (let key in data) {
      const field = document.getElementById(key);
      if (field) field.value = data[key];
    }
  }

  // Get current data from localStorage or defaults
  const saved = JSON.parse(localStorage.getItem('landingContent')) || {};
  const initialData = { ...defaults, ...saved };
  loadForm(initialData);

  // Save handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {};
    const fields = [
      'heroTitle', 'heroSubtitle', 'heroBtnText', 'heroBtnLink', 'heroImage',
      'aboutHeading', 'aboutText', 'resourcesHeading',
      'card1Title', 'card1Desc', 'card2Title', 'card2Desc', 'card3Title', 'card3Desc',
      'testimonialsHeading', 'testimonial1Text', 'testimonial1Author',
      'testimonial2Text', 'testimonial2Author', 'testimonial3Text', 'testimonial3Author'
    ];

    fields.forEach(id => {
      const el = document.getElementById(id);
      if (el) formData[id] = el.value;
    });

    localStorage.setItem('landingContent', JSON.stringify(formData));
    messageEl.textContent = '✓ Changes saved! Refresh your landing page.';
    setTimeout(() => messageEl.textContent = '', 3000);
  });

  // Reset to default
  document.getElementById('resetDefault').addEventListener('click', () => {
    if (confirm('Reset all fields to default content?')) {
      loadForm(defaults);
      localStorage.setItem('landingContent', JSON.stringify(defaults));
      messageEl.textContent = '↻ Reset to defaults.';
      setTimeout(() => messageEl.textContent = '', 2000);
    }
  });
});