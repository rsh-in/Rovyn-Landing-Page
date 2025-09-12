/* GSAP Animations - Rovyn Website */

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Set up GSAP defaults for neubrutalism style
  gsap.defaults({
    duration: 0.8,
    ease: 'power2.out',
  });
  
  // Initialize all animations
  initHeroAnimations();
  initSectionAnimations();
  initScrollAnimations();
  initHoverAnimations();
  initShapeAnimations();
});

/* ===== HERO ANIMATIONS ===== */
function initHeroAnimations() {
  const tl = gsap.timeline({ delay: 0.2 });
  
  // Hero badge animation
  tl.fromTo('.hero-badge', 
    { 
      y: -50, 
      opacity: 0,
      rotation: -5,
    },
    { 
      y: 0, 
      opacity: 1,
      rotation: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
    }
  );
  
  // Hero title lines animation - staggered
  tl.fromTo('.title-line', 
    { 
      x: -100, 
      opacity: 0,
      skewX: -15,
    },
    { 
      x: 0, 
      opacity: 1,
      skewX: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    },
    '-=0.4'
  );
  
  // Hero description animation
  tl.fromTo('.hero-description', 
    { 
      y: 30, 
      opacity: 0,
    },
    { 
      y: 0, 
      opacity: 1,
      duration: 0.6,
    },
    '-=0.3'
  );
  
  // Hero buttons animation
  tl.fromTo('.hero-actions .btn', 
    { 
      y: 50, 
      opacity: 0,
      scale: 0.8,
    },
    { 
      y: 0, 
      opacity: 1,
      scale: 1,
      duration: 0.7,
      stagger: 0.1,
      ease: 'back.out(1.4)',
    },
    '-=0.2'
  );
  
  // Scroll indicator animation
  tl.fromTo('.scroll-indicator', 
    { 
      opacity: 0,
      y: 20,
    },
    { 
      opacity: 1,
      y: 0,
      duration: 0.5,
    },
    '-=0.3'
  );
  
  // Animate scroll line continuously
  gsap.to('.scroll-line', {
    scaleY: 0.5,
    yoyo: true,
    repeat: -1,
    duration: 1.5,
    ease: 'power2.inOut',
  });
}

/* ===== SECTION ANIMATIONS ===== */
function initSectionAnimations() {
  // Section badges
  gsap.utils.toArray('.section-badge').forEach(badge => {
    gsap.fromTo(badge, 
      { 
        y: -30, 
        opacity: 0,
        rotation: -3,
      },
      { 
        y: 0, 
        opacity: 1,
        rotation: 0,
        duration: 0.6,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: badge,
          start: 'top 85%',
        }
      }
    );
  });
  
  // Section titles - word by word animation
  gsap.utils.toArray('.section-title').forEach(title => {
    const words = title.querySelectorAll('.title-word');
    gsap.fromTo(words, 
      { 
        y: 50, 
        opacity: 0,
        skewY: 5,
      },
      { 
        y: 0, 
        opacity: 1,
        skewY: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
        }
      }
    );
  });
  
  // Text blocks animation
  gsap.utils.toArray('.text-block').forEach(block => {
    gsap.fromTo(block, 
      { 
        x: -50, 
        opacity: 0,
        boxShadow: '0px 0px 0px #000000',
      },
      { 
        x: 0, 
        opacity: 1,
        boxShadow: '8px 8px 0px #000000',
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: block,
          start: 'top 85%',
        }
      }
    );
  });
  
  // Stats animation
  gsap.utils.toArray('.stat-item').forEach((stat, index) => {
    gsap.fromTo(stat, 
      { 
        y: 50, 
        opacity: 0,
        scale: 0.8,
      },
      { 
        y: 0, 
        opacity: 1,
        scale: 1,
        duration: 0.6,
        delay: index * 0.1,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: stat,
          start: 'top 85%',
        }
      }
    );
    
    // Animate stat numbers counting up
    const numberElement = stat.querySelector('.stat-number');
    if (numberElement) {
      const finalNumber = numberElement.textContent.replace(/[^\d]/g, '');
      if (!isNaN(finalNumber)) {
        gsap.fromTo(numberElement, 
          { textContent: 0 },
          { 
            textContent: finalNumber,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: stat,
              start: 'top 85%',
            }
          }
        );
      }
    }
  });
  
  // Service cards animation
  gsap.utils.toArray('.service-card').forEach((card, index) => {
    gsap.fromTo(card, 
      { 
        y: 80, 
        opacity: 0,
        rotation: index % 2 === 0 ? -2 : 2,
      },
      { 
        y: 0, 
        opacity: 1,
        rotation: 0,
        duration: 0.8,
        delay: index * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
        }
      }
    );
  });
  
  // Contact items animation
  gsap.utils.toArray('.contact-item').forEach((item, index) => {
    gsap.fromTo(item, 
      { 
        x: index % 2 === 0 ? -60 : 60, 
        opacity: 0,
      },
      { 
        x: 0, 
        opacity: 1,
        duration: 0.7,
        delay: index * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
        }
      }
    );
  });
}

/* ===== SCROLL ANIMATIONS ===== */
function initScrollAnimations() {
  // Parallax effect for hero shapes
  gsap.utils.toArray('.shape').forEach((shape, index) => {
    gsap.to(shape, {
      y: -50 * (index + 1),
      rotation: `+=${10 * (index + 1)}`,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      }
    });
  });
  
  // Navigation hide/show on scroll (enhanced)
  ScrollTrigger.create({
    start: 'top -80',
    end: 99999,
    onUpdate: self => {
      if (self.direction === -1) {
        // Scrolling up
        gsap.to('.nav', { y: 0, duration: 0.3, ease: 'power2.out' });
      } else {
        // Scrolling down
        gsap.to('.nav', { y: -100, duration: 0.3, ease: 'power2.out' });
      }
    }
  });
  
  // Section reveal animations on scroll
  gsap.utils.toArray('section').forEach(section => {
    gsap.fromTo(section, 
      { 
        y: 50, 
        opacity: 0.8,
      },
      { 
        y: 0, 
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
        }
      }
    );
  });
}

/* ===== HOVER ANIMATIONS ===== */
function initHoverAnimations() {
  // Button hover animations
  gsap.utils.toArray('.btn').forEach(btn => {
    const icon = btn.querySelector('i');
    
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, {
        scale: 1.05,
        duration: 0.2,
        ease: 'power2.out'
      });
      
      if (icon) {
        gsap.to(icon, {
          x: 5,
          duration: 0.2,
          ease: 'power2.out'
        });
      }
    });
    
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, {
        scale: 1,
        duration: 0.2,
        ease: 'power2.out'
      });
      
      if (icon) {
        gsap.to(icon, {
          x: 0,
          duration: 0.2,
          ease: 'power2.out'
        });
      }
    });
  });
  
  // Service card hover animations
  gsap.utils.toArray('.service-card').forEach(card => {
    const icon = card.querySelector('.card-icon');
    
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      if (icon) {
        gsap.to(icon, {
          rotation: 360,
          duration: 0.6,
          ease: 'power2.inOut'
        });
      }
    });
    
    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });
  
  // Contact item hover animations
  gsap.utils.toArray('.contact-item').forEach(item => {
    const icon = item.querySelector('.contact-icon');
    
    item.addEventListener('mouseenter', () => {
      gsap.to(item, {
        scale: 1.03,
        duration: 0.2,
        ease: 'power2.out'
      });
      
      if (icon) {
        gsap.to(icon, {
          scale: 1.1,
          rotation: 5,
          duration: 0.2,
          ease: 'power2.out'
        });
      }
    });
    
    item.addEventListener('mouseleave', () => {
      gsap.to(item, {
        scale: 1,
        duration: 0.2,
        ease: 'power2.out'
      });
      
      if (icon) {
        gsap.to(icon, {
          scale: 1,
          rotation: 0,
          duration: 0.2,
          ease: 'power2.out'
        });
      }
    });
  });
}

/* ===== SHAPE ANIMATIONS ===== */
function initShapeAnimations() {
  // SFCC Cloud floating animation
  gsap.to('.shape-sfcc-cloud', {
    y: '+=25',
    rotation: '+=8',
    duration: 4,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });
  
  // Professional icon gentle bounce
  gsap.to('.shape-professional', {
    y: '+=20',
    rotation: '-=10',
    duration: 3.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.5,
  });
  
  // Handshake subtle sway
  gsap.to('.shape-handshake', {
    y: '+=15',
    rotation: '+=12',
    duration: 3,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 1,
  });
  
  // Lightning speed indicator
  gsap.to('.shape-lightning', {
    y: '+=30',
    rotation: '+=15',
    duration: 2.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 1.5,
  });
  
  // Secondary Elements Animations
  gsap.to('.shape-code', {
    y: '+=18',
    rotation: '+=20',
    duration: 3.2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 2,
  });
  
  gsap.to('.shape-users', {
    y: '+=22',
    rotation: '-=18',
    duration: 3.8,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.8,
  });
  
  gsap.to('.shape-target', {
    y: '+=25',
    rotation: '+=25',
    duration: 2.8,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 1.2,
  });
  
  gsap.to('.shape-briefcase', {
    y: '+=20',
    rotation: '+=12',
    duration: 4.2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.3,
  });
  
  // Accent Elements Animations
  gsap.to('.shape-clock', {
    y: '+=15',
    rotation: '-=30',
    duration: 2.2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 2.5,
  });
  
  gsap.to('.shape-award', {
    y: '+=28',
    rotation: '+=8',
    duration: 3.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 1.8,
  });
  
  gsap.to('.shape-network', {
    y: '+=20',
    rotation: '-=22',
    duration: 3.0,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.5,
  });
  
  gsap.to('.shape-rocket', {
    y: '+=35',
    rotation: '+=18',
    duration: 2.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 1.0,
  });
  
  // Enhanced mouse movement parallax for SFCC shapes
  document.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth) - 0.5;
    const mouseY = (e.clientY / window.innerHeight) - 0.5;
    
    // SFCC Cloud - subtle movement
    gsap.to('.shape-sfcc-cloud', {
      x: mouseX * 40,
      y: mouseY * 25,
      duration: 1.2,
      ease: 'power2.out'
    });
    
    // Professional - moderate movement
    gsap.to('.shape-professional', {
      x: mouseX * 60,
      y: mouseY * 40,
      duration: 1,
      ease: 'power2.out'
    });
    
    // Handshake - smooth movement
    gsap.to('.shape-handshake', {
      x: mouseX * 50,
      y: mouseY * 35,
      duration: 1.1,
      ease: 'power2.out'
    });
    
    // Lightning - quick responsive movement
    gsap.to('.shape-lightning', {
      x: mouseX * 80,
      y: mouseY * 50,
      duration: 0.8,
      ease: 'power2.out'
    });
    
    // Secondary Elements Parallax
    gsap.to('.shape-code', {
      x: mouseX * 45,
      y: mouseY * 30,
      duration: 0.9,
      ease: 'power2.out'
    });
    
    gsap.to('.shape-users', {
      x: mouseX * 55,
      y: mouseY * 35,
      duration: 1.0,
      ease: 'power2.out'
    });
    
    gsap.to('.shape-target', {
      x: mouseX * 70,
      y: mouseY * 45,
      duration: 0.7,
      ease: 'power2.out'
    });
    
    gsap.to('.shape-briefcase', {
      x: mouseX * 35,
      y: mouseY * 25,
      duration: 1.3,
      ease: 'power2.out'
    });
    
    // Accent Elements Parallax
    gsap.to('.shape-clock', {
      x: mouseX * 60,
      y: mouseY * 40,
      duration: 0.8,
      ease: 'power2.out'
    });
    
    gsap.to('.shape-award', {
      x: mouseX * 40,
      y: mouseY * 30,
      duration: 1.1,
      ease: 'power2.out'
    });
    
    gsap.to('.shape-network', {
      x: mouseX * 65,
      y: mouseY * 45,
      duration: 0.9,
      ease: 'power2.out'
    });
    
    gsap.to('.shape-rocket', {
      x: mouseX * 75,
      y: mouseY * 50,
      duration: 0.6,
      ease: 'power2.out'
    });
  });
  
  // Hover effects for shapes
  gsap.utils.toArray('.shape').forEach(shape => {
    shape.addEventListener('mouseenter', () => {
      gsap.to(shape, {
        scale: 1.1,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      // Animate icon
      const icon = shape.querySelector('i');
      if (icon) {
        gsap.to(icon, {
          scale: 1.2,
          rotation: 360,
          duration: 0.6,
          ease: 'back.out(1.7)'
        });
      }
    });
    
    shape.addEventListener('mouseleave', () => {
      gsap.to(shape, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      const icon = shape.querySelector('i');
      if (icon) {
        gsap.to(icon, {
          scale: 1,
          rotation: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });
  });
}

/* ===== UTILITY ANIMATION FUNCTIONS ===== */

// Animate element entrance
function animateIn(element, options = {}) {
  const defaults = {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out'
  };
  
  const settings = { ...defaults, ...options };
  
  gsap.fromTo(element, 
    { 
      y: settings.y, 
      opacity: 0 
    },
    { 
      y: 0, 
      opacity: 1,
      duration: settings.duration,
      ease: settings.ease
    }
  );
}

// Animate element exit
function animateOut(element, options = {}) {
  const defaults = {
    y: -50,
    opacity: 0,
    duration: 0.5,
    ease: 'power2.in'
  };
  
  const settings = { ...defaults, ...options };
  
  gsap.to(element, {
    y: settings.y,
    opacity: settings.opacity,
    duration: settings.duration,
    ease: settings.ease
  });
}

// Stagger animation for multiple elements
function staggerAnimation(elements, options = {}) {
  const defaults = {
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power2.out'
  };
  
  const settings = { ...defaults, ...options };
  
  gsap.fromTo(elements, 
    { 
      y: settings.y, 
      opacity: 0 
    },
    { 
      y: 0, 
      opacity: 1,
      duration: settings.duration,
      stagger: settings.stagger,
      ease: settings.ease
    }
  );
}