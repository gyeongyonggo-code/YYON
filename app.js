document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // NAVBAR SCROLL EFFECT
  // ==========================================
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ==========================================
  // MOBILE MENU TOGGLE
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-xmark');
      } else {
        icon.classList.replace('fa-xmark', 'fa-bars');
      }
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.replace('fa-xmark', 'fa-bars');
      });
    });
  }

  // ==========================================
  // SCROLL ANIMATIONS (INTERSECTION OBSERVER)
  // ==========================================
  const animateElements = document.querySelectorAll('.fade-in, .fade-in-up');
  
  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once animated, stop observing this element
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  animateElements.forEach(el => {
    animationObserver.observe(el);
  });

  // Hero section animations immediately trigger
  const heroElements = document.querySelectorAll('.hero-content, .hero-cards');
  heroElements.forEach(el => {
    el.classList.add('active');
  });

  // ==========================================
  // EMAIL COPY TO CLIPBOARD
  // ==========================================
  const copyBtn = document.getElementById('copy-email-btn');
  const emailText = document.getElementById('email-address');
  const copyToast = document.getElementById('copy-toast');

  if (copyBtn && emailText && copyToast) {
    copyBtn.addEventListener('click', () => {
      const email = emailText.textContent.trim();
      
      navigator.clipboard.writeText(email).then(() => {
        // Show Toast
        copyToast.classList.add('show');
        
        // Hide Toast after 2.5 seconds
        setTimeout(() => {
          copyToast.classList.remove('show');
        }, 2500);
      }).catch(err => {
        console.error('이메일 복사 실패:', err);
      });
    });
  }
});
