/* GSAP Animations - Rovyn Website */

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, Draggable);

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
  initCollisionDetection();
  initDraggableSystem();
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
    y: '+=30',
    rotation: '+=10',
    duration: 4,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });
  
  // Professional icon gentle bounce
  gsap.to('.shape-professional', {
    y: '+=24',
    rotation: '-=12',
    duration: 3.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.5,
  });
  
  // Lightning speed indicator
  gsap.to('.shape-lightning', {
    y: '+=36',
    rotation: '+=18',
    duration: 2.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 1.5,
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
  
  // Supporting Elements Animations (Streamlined)
  gsap.to('.shape-target', {
    y: '+=30',
    rotation: '+=24',
    duration: 3.2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.8,
  });
  
  gsap.to('.shape-briefcase', {
    y: '+=26',
    rotation: '+=18',
    duration: 3.8,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.3,
  });
  
  gsap.to('.shape-award', {
    y: '+=34',
    rotation: '+=15',
    duration: 3.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 1.2,
  });
  
  gsap.to('.shape-shield', {
    y: '+=28',
    rotation: '+=20',
    duration: 2.8,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.6,
  });
  
  // Enhanced mouse movement parallax for SFCC shapes
  document.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth) - 0.5;
    const mouseY = (e.clientY / window.innerHeight) - 0.5;
    
    // SFCC Cloud - subtle movement
    gsap.to('.shape-sfcc-cloud', {
      x: mouseX * 48,
      y: mouseY * 30,
      duration: 1.2,
      ease: 'power2.out'
    });
    
    // Professional - moderate movement
    gsap.to('.shape-professional', {
      x: mouseX * 72,
      y: mouseY * 48,
      duration: 1,
      ease: 'power2.out'
    });
    
    // Lightning - quick responsive movement
    gsap.to('.shape-lightning', {
      x: mouseX * 96,
      y: mouseY * 60,
      duration: 0.8,
      ease: 'power2.out'
    });
    
    // Lightning - quick responsive movement
    gsap.to('.shape-lightning', {
      x: mouseX * 80,
      y: mouseY * 50,
      duration: 0.8,
      ease: 'power2.out'
    });
    
    // Supporting Elements Parallax (Streamlined)
    gsap.to('.shape-target', {
      x: mouseX * 78,
      y: mouseY * 54,
      duration: 0.9,
      ease: 'power2.out'
    });
    
    gsap.to('.shape-briefcase', {
      x: mouseX * 54,
      y: mouseY * 42,
      duration: 1.2,
      ease: 'power2.out'
    });
    
    gsap.to('.shape-award', {
      x: mouseX * 66,
      y: mouseY * 48,
      duration: 1.0,
      ease: 'power2.out'
    });
    
    gsap.to('.shape-shield', {
      x: mouseX * 60,
      y: mouseY * 45,
      duration: 1.1,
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

/* ===== COLLISION DETECTION & BOUNCE SYSTEM ===== */
function initCollisionDetection() {
  const shapes = gsap.utils.toArray('.shape');
  const collisionData = new Map();
  // Element-specific overlap thresholds
  const getOverlapThreshold = (element) => {
    const className = element.className;
    // Lightning and Shield get 2-second threshold (faster bounce)
    if (className.includes('shape-lightning') || className.includes('shape-shield')) {
      return 2000; // 2 seconds
    }
    // All other elements get 4-second threshold
    return 4000; // 4 seconds
  };
  const BOUNCE_FORCE = 80; // Pixels to bounce away (increased for better separation)
  
  // Check collisions every 100ms
  setInterval(() => {
    checkCollisions(shapes, collisionData);
  }, 100);
  
  function checkCollisions(shapes, collisionData) {
    const currentTime = Date.now();
    
    // Check all pairs of shapes
    for (let i = 0; i < shapes.length; i++) {
      for (let j = i + 1; j < shapes.length; j++) {
        const shape1 = shapes[i];
        const shape2 = shapes[j];
        const pairKey = `${i}-${j}`;
        
        if (isOverlapping(shape1, shape2)) {
          // Elements are overlapping
          if (!collisionData.has(pairKey)) {
            // First time overlapping - record the start time
            collisionData.set(pairKey, currentTime);
          } else {
            // Check if they've been overlapping for their specific threshold time
            const overlapStartTime = collisionData.get(pairKey);
            const threshold1 = getOverlapThreshold(shape1);
            const threshold2 = getOverlapThreshold(shape2);
            // Use the shorter threshold between the two elements
            const effectiveThreshold = Math.min(threshold1, threshold2);
            
            if (currentTime - overlapStartTime >= effectiveThreshold) {
              // Trigger bounce!
              const overlapDuration = (currentTime - overlapStartTime) / 1000;
              const thresholdUsed = effectiveThreshold / 1000;
              console.log(`🏀 Bounce triggered! Elements overlapped for ${overlapDuration.toFixed(1)}s (threshold: ${thresholdUsed}s)`);
              bounceApart(shape1, shape2);
              // Reset the timer
              collisionData.set(pairKey, currentTime + 3000); // Prevent immediate re-bounce
            }
          }
        } else {
          // Not overlapping - remove from tracking
          collisionData.delete(pairKey);
        }
      }
    }
  }
  
  function isOverlapping(element1, element2) {
    const rect1 = element1.getBoundingClientRect();
    const rect2 = element2.getBoundingClientRect();
    
    // Add larger padding for earlier collision detection and better spacing
    const padding = 60;
    
    return !(
      rect1.right < rect2.left + padding ||
      rect1.left > rect2.right - padding ||
      rect1.bottom < rect2.top + padding ||
      rect1.top > rect2.bottom - padding
    );
  }
  
  function bounceApart(element1, element2) {
    const rect1 = element1.getBoundingClientRect();
    const rect2 = element2.getBoundingClientRect();
    
    // Calculate centers
    const center1 = {
      x: rect1.left + rect1.width / 2,
      y: rect1.top + rect1.height / 2
    };
    const center2 = {
      x: rect2.left + rect2.width / 2,
      y: rect2.top + rect2.height / 2
    };
    
    // Calculate direction vector from element2 to element1
    const dx = center1.x - center2.x;
    const dy = center1.y - center2.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance === 0) return; // Avoid division by zero
    
    // Normalize direction vector
    const normalizedDx = dx / distance;
    const normalizedDy = dy / distance;
    
    // Create bounce animations with elastic effect
    const bounceTimeline1 = gsap.timeline();
    const bounceTimeline2 = gsap.timeline();
    
    // Element 1 bounces away from element 2
    bounceTimeline1
      .to(element1, {
        x: `+=${normalizedDx * BOUNCE_FORCE}`,
        y: `+=${normalizedDy * BOUNCE_FORCE}`,
        rotation: `+=${normalizedDx * 20}`, // Add rotation based on direction (increased)
        duration: 0.4,
        ease: 'back.out(1.7)',
      })
      .to(element1, {
        x: `+=${normalizedDx * -15}`, // Small bounce back (increased proportionally)
        y: `+=${normalizedDy * -15}`,
        rotation: `+=${normalizedDx * -8}`,
        duration: 0.3,
        ease: 'power2.out',
      })
      .to(element1, {
        x: 0, // Return to original relative position
        y: 0,
        rotation: 0,
        duration: 2,
        ease: 'power2.inOut',
      });
    
    // Element 2 bounces away from element 1 (opposite direction)
    bounceTimeline2
      .to(element2, {
        x: `+=${-normalizedDx * BOUNCE_FORCE}`,
        y: `+=${-normalizedDy * BOUNCE_FORCE}`,
        rotation: `+=${-normalizedDx * 20}`,
        duration: 0.4,
        ease: 'back.out(1.7)',
      })
      .to(element2, {
        x: `+=${-normalizedDx * -15}`,
        y: `+=${-normalizedDy * -15}`,
        rotation: `+=${-normalizedDx * -8}`,
        duration: 0.3,
        ease: 'power2.out',
      })
      .to(element2, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 2,
        ease: 'power2.inOut',
      });
    
    // Add some visual feedback - brief scale effect
    gsap.to([element1, element2], {
      scale: 1.1,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    });
  }
}

/* ===== DRAGGABLE SYSTEM ===== */
function initDraggableSystem() {
  const shapes = gsap.utils.toArray('.shape');
  const heroVisual = document.querySelector('.hero-visual');
  
  if (!heroVisual) return;
  
  // Get boundary constraints
  const getBounds = () => {
    const rect = heroVisual.getBoundingClientRect();
    const padding = 50; // Keep elements inside with padding
    return {
      minX: padding,
      maxX: rect.width - padding,
      minY: padding,
      maxY: rect.height - padding
    };
  };
  
  // Initialize draggable for each shape
  shapes.forEach((shape, index) => {
    let originalAnimation; // Store reference to original floating animation
    
    const draggableInstance = Draggable.create(shape, {
      type: 'x,y',
      bounds: heroVisual,
      edgeResistance: 0.8,
      inertia: true,
      
      // Store original position for reset functionality
      onPress: function() {
        shape.classList.add('dragging');
        
        // Pause floating animations while dragging
        gsap.killTweensOf(shape);
        
        // Add visual feedback
        gsap.to(shape, {
          scale: 1.1,
          duration: 0.2,
          ease: 'power2.out'
        });
      },
      
      onDrag: function() {
        // Update collision detection during drag
        shape.style.zIndex = 1000;
      },
      
      onRelease: function() {
        shape.classList.remove('dragging');
        
        // Restore normal scale
        gsap.to(shape, {
          scale: 1,
          duration: 0.3,
          ease: 'back.out(1.7)'
        });
        
        // Reset z-index after a delay
        setTimeout(() => {
          shape.style.zIndex = '';
        }, 500);
        
        // Resume floating animations after release
        resumeFloatingAnimation(shape, index);
      },
      
      // Snap to bounds if outside
      snap: function(value) {
        const bounds = getBounds();
        return Math.max(bounds.minX, Math.min(bounds.maxX, value));
      }
    });
    
    // Store draggable instance for later reference
    shape.draggableInstance = draggableInstance[0];
  });
  
  // Function to resume floating animations
  function resumeFloatingAnimation(shape, index) {
    const className = shape.className.split(' ').find(cls => cls.startsWith('shape-'));
    
    // Resume specific floating animations based on element type
    switch(className) {
      case 'shape-sfcc-cloud':
        gsap.to(shape, {
          y: '+=30',
          rotation: '+=10',
          duration: 4,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1
        });
        break;
        
      case 'shape-professional':
        gsap.to(shape, {
          y: '+=24',
          rotation: '-=12',
          duration: 3.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 0.5
        });
        break;
        
      case 'shape-lightning':
        gsap.to(shape, {
          y: '+=36',
          rotation: '+=18',
          duration: 2.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 1.5
        });
        break;
        
      case 'shape-target':
        gsap.to(shape, {
          y: '+=30',
          rotation: '+=24',
          duration: 3.2,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 0.8
        });
        break;
        
      case 'shape-briefcase':
        gsap.to(shape, {
          y: '+=26',
          rotation: '+=18',
          duration: 3.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 0.3
        });
        break;
        
      case 'shape-award':
        gsap.to(shape, {
          y: '+=34',
          rotation: '+=15',
          duration: 3.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 1.2
        });
        break;
        
      case 'shape-shield':
        gsap.to(shape, {
          y: '+=28',
          rotation: '+=20',
          duration: 2.8,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 0.6
        });
        break;
    }
  }
  
  // Add double-click to reset position functionality
  shapes.forEach(shape => {
    shape.addEventListener('dblclick', function() {
      // Kill current animations
      gsap.killTweensOf(shape);
      
      // Get original position from CSS
      const computedStyle = window.getComputedStyle(shape);
      const originalX = 0;
      const originalY = 0;
      
      // Animate back to original position
      gsap.to(shape, {
        x: originalX,
        y: originalY,
        duration: 0.8,
        ease: 'back.out(1.7)',
        onComplete: () => {
          // Resume floating animation
          const index = Array.from(shapes).indexOf(shape);
          resumeFloatingAnimation(shape, index);
        }
      });
    });
  });
  
  // Add visual instructions
  console.log('🎮 Hero elements are draggable! Lightning & Shield bounce faster (2s), others slower (4s).');
}
