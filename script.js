// Scroll reveal animations
const scrollReveal = () => {
  const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 1000,
    delay: 200,
    reset: true
  });

  sr.reveal('.animate-fadeIn', { 
    origin: 'bottom',
    distance: '20px',
    easing: 'cubic-bezier(0.5, 0, 0, 1)',
    scale: 1
  });

  sr.reveal('.animate-slideInLeft', { 
    origin: 'left',
    distance: '60px'
  });

  sr.reveal('.animate-slideInRight', { 
    origin: 'right',
    distance: '60px'
  });
};

document.addEventListener('DOMContentLoaded', () => {
  scrollReveal();
  
  // Add smooth scrolling to all links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Track scroll position for navbar effects
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('custom-navbar');
    if (window.scrollY > 50) {
      navbar.style.padding = '0.5rem 0';
    } else {
      navbar.style.padding = '1rem 0';
    }
  });
  
  // Initialize feather icons (will be replaced by the script in HTML)
  if (typeof feather !== 'undefined') {
    feather.replace();
  }
});