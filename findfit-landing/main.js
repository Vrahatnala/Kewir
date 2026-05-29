// Smooth Scrolling for Navigation Links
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

// Intersection Observer for Scroll Animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Select all elements with animation classes
const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-left');
animatedElements.forEach(el => observer.observe(el));

// Interactive Match Button Simulation in Hero
const matchButtons = document.querySelectorAll('.btn-match');
matchButtons.forEach(btn => {
  btn.addEventListener('click', function() {
    if (!this.classList.contains('matched')) {
      this.classList.add('matched');
      this.textContent = 'Matched!';
      this.style.background = 'var(--secondary)';
      this.style.color = 'white';
      
      // Optional: Add a small pop animation
      this.style.transform = 'scale(1.1)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 200);
    }
  });
});

// Navbar background blur effect on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
  } else {
    navbar.style.background = 'rgba(255, 255, 255, 0.8)';
    navbar.style.boxShadow = 'none';
  }
});

// Close Ad Banner Logic
const closeAdBtn = document.getElementById('closeAdBtn');
const topAdBanner = document.getElementById('topAdBanner');
if (closeAdBtn && topAdBanner) {
  closeAdBtn.addEventListener('click', () => {
    topAdBanner.classList.add('hidden');
    // Adjust hero padding when ad is closed
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.style.paddingTop = '8rem';
    }
  });
}
