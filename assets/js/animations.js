/* ========================================
   ANIMATIONS JAVASCRIPT
   ======================================== */

(function() {
  'use strict';

  // Configuration
  const config = {
    observerOptions: {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    },
    defaultAnimationClass: 'scroll-animate'
  };

  /**
   * Initialize Intersection Observer for scroll-triggered animations
   */
  function initScrollAnimations() {
    // Check if IntersectionObserver is supported
    if (!('IntersectionObserver' in window)) {
      console.warn('IntersectionObserver not supported');
      return;
    }

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          // Optionally unobserve after animation
          // observer.unobserve(entry.target);
        } else {
          // Remove in-view class when scrolling away
          entry.target.classList.remove('in-view');
        }
      });
    }, config.observerOptions);

    // Observe all elements with scroll-animate class
    const elements = document.querySelectorAll('[data-scroll-animation], .scroll-animate, .scroll-fade-in, .scroll-zoom, .scroll-slide, .scroll-blur, .scroll-animate-zoom, .scroll-animate-blur, .scroll-animate-float');
    elements.forEach(function(element) {
      observer.observe(element);
    });
  }

  /**
   * Auto-apply scroll animations to elements when page loads
   */
  function autoApplyScrollAnimations() {
    // Add load animation to banner elements
    document.querySelectorAll('.banner-text, .banner-img').forEach(function(el) {
      if (!el.classList.contains('load-animate')) {
        el.classList.add('load-animate');
      }
    });

    // Add load animation to main headings on page
    document.querySelectorAll('h1:not(.navbar h1)').forEach(function(heading, index) {
      if (!heading.classList.contains('load-animate')) {
        heading.classList.add('load-animate');
        heading.style.setProperty('--load-delay', (0.2 + (index * 0.1)) + 's');
      }
    });

    // Add load animation to top bar
    document.querySelectorAll('.top-bar ul li').forEach(function(item, index) {
      if (!item.classList.contains('load-animate')) {
        item.classList.add('load-animate');
        item.style.setProperty('--load-delay', (0.1 + (index * 0.1)) + 's');
      }
    });

    // Add load animation to social icons
    document.querySelectorAll('.social-icon li').forEach(function(item, index) {
      if (!item.classList.contains('load-animate')) {
        item.classList.add('load-animate');
        item.style.setProperty('--load-delay', (0.3 + (index * 0.08)) + 's');
      }
    });

    // Add scroll animation to sections (not load)
    document.querySelectorAll('section').forEach(function(section) {
      if (!section.classList.contains('scroll-animate') && !section.classList.contains('load-animate')) {
        section.classList.add('scroll-animate');
      }
    });

    // Add scroll animation to other headings
    document.querySelectorAll('h2, h3, h4').forEach(function(heading) {
      if (!heading.closest('nav') && !heading.classList.contains('scroll-animate') && !heading.classList.contains('load-animate')) {
        heading.classList.add('scroll-animate');
      }
    });

    // Add scroll animation to paragraphs
    document.querySelectorAll('p').forEach(function(para) {
      if (!para.classList.contains('scroll-animate') && para.textContent.length > 20 && !para.classList.contains('load-animate')) {
        para.classList.add('scroll-animate');
      }
    });

    // Add scroll animation to all images (except logo and navbar images)
    document.querySelectorAll('img:not(.brand-logo img):not(.navbar-brand img)').forEach(function(img) {
      if (!img.classList.contains('scroll-animate') && !img.classList.contains('load-animate')) {
        img.classList.add('scroll-animate');
      }
    });

    // Add scroll animation to cards
    document.querySelectorAll('.card, .business-card, .calling-feature, .solutions .card').forEach(function(card) {
      if (!card.classList.contains('scroll-animate') && !card.classList.contains('load-animate')) {
        card.classList.add('scroll-animate');
      }
    });

    // Add scroll animation to buttons
    document.querySelectorAll('.btn, .universal-btn, .cta-new-btn, .banner-cta').forEach(function(btn) {
      if (!btn.classList.contains('scroll-animate') && !btn.classList.contains('load-animate')) {
        btn.classList.add('scroll-animate');
      }
    });

    // Add scroll animation to list items
    document.querySelectorAll('ul:not(.nav) > li, ol > li').forEach(function(item, index) {
      if (!item.classList.contains('scroll-animate') && !item.classList.contains('load-animate')) {
        item.classList.add('scroll-animate');
        item.style.setProperty('--animation-delay', (0.1 + (index * 0.1)) + 's');
      }
    });

    // Add scroll animation to feature icons
    document.querySelectorAll('.services-icon, .feature-icon').forEach(function(icon) {
      if (!icon.classList.contains('scroll-animate') && !icon.classList.contains('load-animate')) {
        icon.classList.add('scroll-animate');
      }
    });

    // Add scroll animation to form elements
    document.querySelectorAll('form').forEach(function(form) {
      if (!form.classList.contains('scroll-animate') && !form.classList.contains('load-animate')) {
        form.classList.add('scroll-animate');
      }
    });
  }

  /**
   * Initialize beautiful card animations
   */
  function applyBeautifulCardAnimations() {
    const cards = document.querySelectorAll('.card, .business-card, .calling-feature, .solutions .card');
    
    cards.forEach(function(card) {
      // Randomly assign different beautiful hover effects
      const effects = ['card-hover-lift', 'card-hover-glow', 'card-hover-shadow'];
      const randomEffect = effects[Math.floor(Math.random() * effects.length)];
      
      if (!card.classList.contains('card-hover')) {
        card.classList.add(randomEffect);
      }
    });
  }

  /**
   * Initialize beautiful button animations
   */
  function applyBeautifulButtonAnimations() {
    const buttons = document.querySelectorAll('.btn, .universal-btn, .cta-new-btn, .banner-cta');
    
    buttons.forEach(function(btn) {
      const effects = ['btn-hover-lift', 'btn-hover-glow'];
      const randomEffect = effects[Math.floor(Math.random() * effects.length)];
      btn.classList.add(randomEffect);
      btn.classList.add('btn-animate');
    });
  }

  /**
   * Initialize beautiful icon animations
   */
  function applyBeautifulIconAnimations() {
    const icons = document.querySelectorAll('i.fa, i.fa-solid, i.fa-brands, i.fas');
    
    icons.forEach(function(icon) {
      // Add floating animation to random icons
      if (Math.random() > 0.6) {
        icon.classList.add('icon-float-animation');
      }
    });
  }

  /**
   * Smooth hover effects for interactive elements
   */
  function initHoverAnimations() {
    const cards = document.querySelectorAll('.card, .business-card, .calling-feature');
    cards.forEach(function(card) {
      card.addEventListener('mouseenter', function() {
        if (!this.classList.contains('card-hover')) {
          this.classList.add('card-hover');
        }
      });
    });
  }

  /**
   * Initialize scroll-triggered animations with progress
   */
  function initProgressAnimations() {
    // Add animation to counters if they exist
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length > 0) {
      const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('pulse');
            // observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      counters.forEach(function(counter) {
        observer.observe(counter);
      });
    }
  }

  /**
   * Animate navbar on scroll
   */
  function initNavbarAnimation() {
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar-head');

    if (!navbar) return;

    window.addEventListener('scroll', function() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.transition = 'box-shadow 0.3s ease';
      } else {
        navbar.style.boxShadow = 'none';
      }

      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
  }

  /**
   * Add animation to form inputs
   */
  function initFormAnimations() {
    const inputs = document.querySelectorAll('.form-control, input[type="text"], input[type="email"], textarea, select');
    inputs.forEach(function(input) {
      input.classList.add('form-control-animate');
    });
  }

  /**
   * Initialize all animations
   */
  function init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', start);
    } else {
      start();
    }
  }

  /**
   * Start all animations
   */
  function start() {
    // Auto-apply scroll animations to all common elements
    autoApplyScrollAnimations();
    
    // Initialize scroll-triggered animations
    initScrollAnimations();
    
    // Initialize hover animations for interactivity
    initHoverAnimations();
    
    // Initialize progress animations
    initProgressAnimations();
    
    // Initialize navbar animation
    initNavbarAnimation();
    
    // Initialize form animations
    initFormAnimations();
    
    // Apply beautiful animations to cards
    applyBeautifulCardAnimations();
    
    // Apply beautiful button animations
    applyBeautifulButtonAnimations();
    
    // Apply beautiful icon animations
    applyBeautifulIconAnimations();
    
    // Apply initial page load animations
    applyInitialLoadAnimations();
  }

  /**
   * Apply beautiful animations on initial page load
   */
  function applyInitialLoadAnimations() {
    // Show the page after a short delay to allow load animations to start
    setTimeout(function() {
      document.body.style.opacity = '1';
    }, 100);
  }

  // Initialize on script load
  init();

  // Export for manual use if needed
  window.AnimationUtils = {
    applyAnimation: function(selector, animationClass) {
      const elements = document.querySelectorAll(selector);
      elements.forEach(function(el) {
        el.classList.add(animationClass);
      });
    },
    removeAnimation: function(selector, animationClass) {
      const elements = document.querySelectorAll(selector);
      elements.forEach(function(el) {
        el.classList.remove(animationClass);
      });
    },
    triggerAnimation: function(element, animationClass, duration = 1000) {
      if (typeof element === 'string') {
        element = document.querySelector(element);
      }
      if (!element) return;
      
      element.classList.add(animationClass);
      setTimeout(function() {
        element.classList.remove(animationClass);
      }, duration);
    },
    // Beautiful animation presets
    makeElementFloat: function(selector) {
      this.applyAnimation(selector, 'animate-float');
    },
    makeElementGlow: function(selector) {
      this.applyAnimation(selector, 'animate-glow-text');
    },
    makeElementBreathe: function(selector) {
      this.applyAnimation(selector, 'animate-breathe');
    },
    makeCardBeautiful: function(selector) {
      const cards = document.querySelectorAll(selector);
      cards.forEach(function(card) {
        const effects = ['card-hover-lift', 'card-hover-glow', 'card-hover-shadow'];
        const randomEffect = effects[Math.floor(Math.random() * effects.length)];
        card.classList.add(randomEffect);
      });
    },
    applyStaggerAnimation: function(selector, animationType = 'stagger-item') {
      const items = document.querySelectorAll(selector);
      items.forEach(function(item, index) {
        item.classList.add(animationType);
      });
    },
    enableScrollAnimations: function() {
      initScrollAnimations();
    },
    // Add scroll animation to element
    addScrollAnimation: function(selector, animationType = 'scroll-animate') {
      const elements = document.querySelectorAll(selector);
      elements.forEach(function(el) {
        el.classList.add(animationType);
      });
      // Re-initialize observer to watch the new elements
      initScrollAnimations();
    }
  };

})();

  /**
   * Add animation classes to specific elements
   */
  function applyAutoAnimations() {
    // Animate all cards with fade-up
    document.querySelectorAll('.card, .business-card, .solutions .card').forEach(function(el, index) {
      el.classList.add('scroll-animate');
    });

    // Animate all buttons
    document.querySelectorAll('.btn, .universal-btn, .cta-new-btn, .banner-cta').forEach(function(el) {
      el.classList.add('btn-animate');
    });

    // Animate all section headings
    document.querySelectorAll('h1, h2, h3').forEach(function(el) {
      if (!el.closest('nav')) {
        el.classList.add('scroll-animate');
      }
    });

    // Animate paragraphs in main sections
    document.querySelectorAll('section p, .business-para, .why-vaktel-content').forEach(function(el) {
      el.classList.add('scroll-animate');
    });

    // Animate service icons
    document.querySelectorAll('.services-icon, .icon').forEach(function(el) {
      el.classList.add('icon-animate');
    });

    // Animate images
    document.querySelectorAll('img:not(.brand-logo img, .navbar-brand img)').forEach(function(el) {
      el.classList.add('scroll-animate');
    });
  }

  /**
   * Add staggered animations to list items
   */
  function applyStaggeredAnimations() {
    const lists = document.querySelectorAll('ul, ol');
    lists.forEach(function(list) {
      const items = list.querySelectorAll('li');
      if (items.length > 0 && items.length <= 6) {
        items.forEach(function(item) {
          item.classList.add('stagger-item');
        });
      }
    });
  }

  /**
   * Animate banner elements on page load
   */
  function animateBannerElements() {
    const bannerText = document.querySelector('.banner-text');
    const bannerImg = document.querySelector('.banner-img');
    const headerCTA = document.querySelector('.header-cta');

    if (bannerText) {
      bannerText.classList.add('animate-fade-left');
    }

    if (bannerImg) {
      bannerImg.classList.add('animate-fade-right');
    }

    if (headerCTA) {
      setTimeout(function() {
        headerCTA.classList.add('animate-zoom');
      }, 300);
    }
  }

  /**
   * Smooth hover effects for interactive elements
   */
  function initHoverAnimations() {
    const cards = document.querySelectorAll('.card, .business-card, .calling-feature');
    cards.forEach(function(card) {
      card.addEventListener('mouseenter', function() {
        if (!this.classList.contains('card-hover')) {
          this.classList.add('card-hover');
        }
      });
    });
  }

  /**
   * Initialize scroll-triggered animations with progress
   */
  function initProgressAnimations() {
    // Add animation to counters if they exist
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length > 0) {
      const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('pulse');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      counters.forEach(function(counter) {
        observer.observe(counter);
      });
    }
  }

  /**
   * Animate navbar on scroll
   */
  function initNavbarAnimation() {
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar-head');

    if (!navbar) return;

    window.addEventListener('scroll', function() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.transition = 'box-shadow 0.3s ease';
      } else {
        navbar.style.boxShadow = 'none';
      }

      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
  }

  /**
   * Add animation to form inputs
   */
  function initFormAnimations() {
    const inputs = document.querySelectorAll('.form-control, input[type="text"], input[type="email"], textarea, select');
    inputs.forEach(function(input) {
      input.classList.add('form-control-animate');
    });
  }

  /**
   * Delay animations for elements based on index
   */
  function applyDelayedAnimations(selector, baseDelay = 0.1) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(function(el, index) {
      el.style.animationDelay = (baseDelay + (index * 0.1)) + 's';
    });
  }

  /**
   * Initialize all animations
   */
  function init() {
    // Wait for DOM to be fully loaded
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', start);
    } else {
      start();
    }
  }

  /**
   * Start all animations
   */
  function start() {
    // Initialize scroll-triggered animations only
    // This prevents shaking on initial page load
    initScrollAnimations();
    
    // Initialize hover animations for interactivity
    initHoverAnimations();
    
    // Initialize progress animations
    initProgressAnimations();
    
    // Initialize navbar animation
    initNavbarAnimation();
    
    // Initialize form animations
    initFormAnimations();
    
    // Apply beautiful animations to cards
    applyBeautifulCardAnimations();
    
    // Apply beautiful button animations
    applyBeautifulButtonAnimations();
    
    // Apply beautiful icon animations
    applyBeautifulIconAnimations();
  }

  /**
   * Apply beautiful card animations
   */
  function applyBeautifulCardAnimations() {
    const cards = document.querySelectorAll('.card, .business-card, .calling-feature, .solutions .card');
    
    cards.forEach(function(card) {
      // Randomly assign different beautiful hover effects
      const effects = ['card-hover-lift', 'card-hover-glow', 'card-hover-shadow'];
      const randomEffect = effects[Math.floor(Math.random() * effects.length)];
      
      if (!card.classList.contains('card-hover')) {
        card.classList.add(randomEffect);
      }
    });
  }

  /**
   * Apply beautiful button animations
   */
  function applyBeautifulButtonAnimations() {
    const buttons = document.querySelectorAll('.btn, .universal-btn, .cta-new-btn, .banner-cta');
    
    buttons.forEach(function(btn) {
      const effects = ['btn-hover-lift', 'btn-hover-glow'];
      const randomEffect = effects[Math.floor(Math.random() * effects.length)];
      btn.classList.add(randomEffect);
      btn.classList.add('btn-animate');
    });
  }

  /**
   * Apply beautiful icon animations
   */
  function applyBeautifulIconAnimations() {
    const icons = document.querySelectorAll('i.fa, i.fa-solid, i.fa-brands, i.fas');
    
    icons.forEach(function(icon) {
      // Add floating animation to random icons
      if (Math.random() > 0.6) {
        icon.classList.add('icon-float-animation');
      }
    });
  }

  // Initialize on script load
  init();

  // Export for manual use if needed
  window.AnimationUtils = {
    applyAnimation: function(selector, animationClass) {
      const elements = document.querySelectorAll(selector);
      elements.forEach(function(el) {
        el.classList.add(animationClass);
      });
    },
    removeAnimation: function(selector, animationClass) {
      const elements = document.querySelectorAll(selector);
      elements.forEach(function(el) {
        el.classList.remove(animationClass);
      });
    },
    triggerAnimation: function(element, animationClass, duration = 1000) {
      if (typeof element === 'string') {
        element = document.querySelector(element);
      }
      if (!element) return;
      
      element.classList.add(animationClass);
      setTimeout(function() {
        element.classList.remove(animationClass);
      }, duration);
    },
    // Beautiful animation presets
    makeElementFloat: function(selector) {
      this.applyAnimation(selector, 'animate-float');
    },
    makeElementGlow: function(selector) {
      this.applyAnimation(selector, 'animate-glow-text');
    },
    makeElementBreathe: function(selector) {
      this.applyAnimation(selector, 'animate-breathe');
    },
    makeCardBeautiful: function(selector) {
      const cards = document.querySelectorAll(selector);
      cards.forEach(function(card) {
        const effects = ['card-hover-lift', 'card-hover-glow', 'card-hover-shadow'];
        const randomEffect = effects[Math.floor(Math.random() * effects.length)];
        card.classList.add(randomEffect);
      });
    },
    applyStaggerAnimation: function(selector, animationType = 'stagger-item') {
      const items = document.querySelectorAll(selector);
      items.forEach(function(item, index) {
        item.classList.add(animationType);
      });
    },
    enableScrollAnimations: function() {
      initScrollAnimations();
    }
  };
