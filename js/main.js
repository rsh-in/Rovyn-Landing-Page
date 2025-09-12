/* Main JavaScript File - Rovyn Website */

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize Lucide icons
  lucide.createIcons();
  
  // Initialize all functionality
  initNavigation();
  initSmoothScrolling();
  initScrollToTopOnRefresh();
});

/* ===== NAVIGATION ===== */
function initNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const nav = document.getElementById('navigation');
  
  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function() {
      navMenu.classList.toggle('nav-menu-open');
      
      // Update toggle icon
      const icon = navToggle.querySelector('i');
      if (navMenu.classList.contains('nav-menu-open')) {
        icon.setAttribute('data-lucide', 'x');
      } else {
        icon.setAttribute('data-lucide', 'menu');
      }
      lucide.createIcons();
    });
    
    // Close menu when clicking on a link (mobile)
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
          navMenu.classList.remove('nav-menu-open');
          const icon = navToggle.querySelector('i');
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }
  
  // Hide/show navigation on scroll
  let lastScrollTop = 0;
  let scrollTimeout;
  
  window.addEventListener('scroll', function() {
    clearTimeout(scrollTimeout);
    
    scrollTimeout = setTimeout(function() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down - hide nav
        nav.style.transform = 'translateY(-100%)';
      } else {
        // Scrolling up - show nav
        nav.style.transform = 'translateY(0)';
      }
      
      lastScrollTop = scrollTop;
    }, 10);
  });
  
  // Update active nav link based on scroll position
  updateActiveNavLink();
  window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.pageYOffset >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

/* ===== SMOOTH SCROLLING ===== */
function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]:not(.contact-btn)');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const navHeight = document.getElementById('navigation').offsetHeight;
        const targetPosition = targetSection.offsetTop - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ===== SCROLL TO TOP ON REFRESH ===== */
function initScrollToTopOnRefresh() {
  // Ensure page starts at top on refresh
  if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
  }
  
  window.addEventListener('beforeunload', function() {
    window.scrollTo(0, 0);
  });
}

/* ===== UTILITY FUNCTIONS ===== */

// Throttle function for performance optimization
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Debounce function for performance optimization
function debounce(func, wait, immediate) {
  let timeout;
  return function() {
    const context = this;
    const args = arguments;
    const later = function() {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}

// Check if element is in viewport
function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Get scroll percentage
function getScrollPercentage() {
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  return (scrollTop / scrollHeight) * 100;
}

/* ===== CONSOLE WELCOME MESSAGE ===== */
console.log(
  '%c🚀 ROVYN WEBSITE 🚀',
  'color: #0066FF; font-size: 20px; font-weight: bold; background: #000; padding: 10px;'
);
console.log(
  '%cBuilt with love using vanilla HTML, CSS & JavaScript + GSAP',
  'color: #10B981; font-size: 14px; font-weight: bold;'
);
console.log(
  '%cNeubrutalism design • Collision detection • Performance optimized • Mobile responsive',
  'color: #6366F1; font-size: 12px;'
);
console.log(
  '%c🏀 Smart bounce timing: Lightning & Shield (2s) | Others (4s)',
  'color: #10B981; font-size: 11px; font-style: italic;'
);
console.log(
  '%c🎮 Drag hero elements to reposition them! Double-click to reset.',
  'color: #0066FF; font-size: 11px; font-style: italic;'
);
