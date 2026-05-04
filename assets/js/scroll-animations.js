/**
 * Scroll-Triggered Animations Handler
 * This file specifically handles all scroll-based animations
 */

(function() {
  'use strict';

  class ScrollAnimationHandler {
    constructor() {
      this.observer = null;
      this.options = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      };
      this.init();
    }

    /**
     * Initialize the scroll animation handler
     */
    init() {
      if (!('IntersectionObserver' in window)) {
        console.warn('IntersectionObserver not supported in this browser');
        return;
      }

      this.setupObserver();
      this.markElementsForAnimation();
      this.startObserving();
    }

    /**
     * Setup the Intersection Observer
     */
    setupObserver() {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.animateElement(entry.target);
          }
        });
      }, this.options);
    }

    /**
     * Mark all elements that should animate on scroll
     */
    markElementsForAnimation() {
      // Sections (exclude load-animate)
      document.querySelectorAll('section:not(.load-animate)').forEach(el => {
        if (!el.classList.contains('no-animate') && !el.classList.contains('load-animate')) {
          el.classList.add('scroll-animate');
        }
      });

      // Headings (exclude load-animate)
      document.querySelectorAll('h1:not(.load-animate), h2:not(.load-animate), h3:not(.load-animate), h4:not(.load-animate), h5:not(.load-animate), h6:not(.load-animate)').forEach(el => {
        if (!el.closest('nav') && !el.classList.contains('no-animate') && !el.classList.contains('load-animate')) {
          el.classList.add('scroll-animate');
        }
      });

      // Paragraphs (if long enough, exclude load-animate)
      document.querySelectorAll('p:not(.load-animate)').forEach(el => {
        if (el.textContent.length > 20 && !el.classList.contains('no-animate') && !el.classList.contains('load-animate')) {
          el.classList.add('scroll-animate');
        }
      });

      // Images (except logos, exclude load-animate)
      document.querySelectorAll('img:not(.brand-logo img):not(.navbar-brand img):not(.load-animate)').forEach(el => {
        if (!el.classList.contains('no-animate') && !el.classList.contains('load-animate')) {
          el.classList.add('scroll-animate');
        }
      });

      // Cards (exclude load-animate)
      document.querySelectorAll('.card:not(.load-animate), .business-card:not(.load-animate), .calling-feature:not(.load-animate)').forEach(el => {
        if (!el.classList.contains('no-animate') && !el.classList.contains('load-animate')) {
          el.classList.add('scroll-animate');
        }
      });

      // Buttons (exclude load-animate)
      document.querySelectorAll('.btn:not(.load-animate), .universal-btn:not(.load-animate), .cta-new-btn:not(.load-animate)').forEach(el => {
        if (!el.classList.contains('no-animate') && !el.classList.contains('load-animate')) {
          el.classList.add('scroll-animate');
        }
      });

      // List items (exclude load-animate)
      document.querySelectorAll('ul:not(.nav) > li:not(.load-animate), ol > li:not(.load-animate)').forEach((el, index) => {
        if (!el.classList.contains('no-animate') && !el.classList.contains('load-animate')) {
          el.classList.add('scroll-animate');
          el.style.setProperty('--animation-delay', (0.1 + (index * 0.1)) + 's');
        }
      });

      // Icons (exclude load-animate)
      document.querySelectorAll('.services-icon:not(.load-animate), .feature-icon:not(.load-animate), .icon:not(.load-animate)').forEach(el => {
        if (!el.classList.contains('no-animate') && !el.classList.contains('load-animate')) {
          el.classList.add('scroll-animate');
        }
      });

      // Forms (exclude load-animate)
      document.querySelectorAll('form:not(.load-animate)').forEach(el => {
        if (!el.classList.contains('no-animate') && !el.classList.contains('load-animate')) {
          el.classList.add('scroll-animate');
        }
      });
    }

    /**
     * Animate element when it comes into view
     */
    animateElement(element) {
      if (element.classList.contains('animated')) {
        return; // Already animated
      }

      // Determine animation type based on element
      let animationType = this.getAnimationType(element);
      
      element.classList.add('animated');
      element.classList.add(animationType);
    }

    /**
     * Determine which animation to apply based on element type
     */
    getAnimationType(element) {
      const tag = element.tagName.toLowerCase();
      const className = element.className;

      // Different animations for different elements
      if (tag === 'img') {
        return 'animate-scroll-image';
      }
      if (tag === 'h1' || tag === 'h2' || tag === 'h3') {
        return 'animate-scroll-heading';
      }
      if (tag === 'p') {
        return 'animate-scroll-text';
      }
      if (className.includes('card')) {
        return 'animate-scroll-card';
      }
      if (className.includes('btn')) {
        return 'animate-scroll-button';
      }
      if (tag === 'li') {
        return 'animate-scroll-list';
      }
      if (tag === 'section') {
        return 'animate-scroll-section';
      }
      
      return 'animate-scroll-default';
    }

    /**
     * Start observing all marked elements
     */
    startObserving() {
      document.querySelectorAll('.scroll-animate:not(.load-animate)').forEach(el => {
        this.observer.observe(el);
      });
    }

    /**
     * Add a new element to be observed
     */
    observeElement(element) {
      if (element && this.observer) {
        element.classList.add('scroll-animate');
        this.observer.observe(element);
      }
    }

    /**
     * Stop observing an element
     */
    unobserveElement(element) {
      if (element && this.observer) {
        this.observer.unobserve(element);
      }
    }

    /**
     * Re-initialize (useful when DOM changes)
     */
    reinit() {
      this.markElementsForAnimation();
      this.startObserving();
    }
  }

  /**
   * Scroll Progress Indicator
   */
  class ScrollProgress {
    constructor() {
      this.progressBar = null;
      this.init();
    }

    init() {
      // Optional: Create a progress bar
      const bar = document.createElement('div');
      bar.id = 'scroll-progress-bar';
      bar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #1e6448, #40a37c);
        z-index: 9999;
        transition: width 0.2s ease;
      `;
      document.body.appendChild(bar);
      this.progressBar = bar;

      window.addEventListener('scroll', () => this.updateProgress());
    }

    updateProgress() {
      const winScroll = document.body.scrollLeft || document.documentElement.scrollLeft;
      const width = (window.pageYOffset) / (document.documentElement.scrollHeight - window.innerHeight) * 100;
      this.progressBar.style.width = width + '%';
    }
  }

  /**
   * Parallax Effect Handler
   */
  class ParallaxHandler {
    constructor() {
      this.elements = [];
      this.init();
    }

    init() {
      document.querySelectorAll('[data-parallax]').forEach(el => {
        const speed = el.dataset.parallax || '0.5';
        this.elements.push({
          element: el,
          speed: parseFloat(speed),
          offset: el.getBoundingClientRect().top
        });
      });

      if (this.elements.length > 0) {
        window.addEventListener('scroll', () => this.updateParallax());
      }
    }

    updateParallax() {
      this.elements.forEach(item => {
        const yPos = window.pageYOffset * item.speed;
        item.element.style.transform = `translateY(${yPos}px)`;
      });
    }
  }

  /**
   * Stagger Animation Handler
   */
  class StaggerHandler {
    constructor() {
      this.init();
    }

    init() {
      // Apply stagger animations to lists and grids
      document.querySelectorAll('[data-stagger]').forEach(container => {
        const items = container.querySelectorAll('[data-stagger-item]');
        items.forEach((item, index) => {
          item.style.setProperty('--stagger-delay', (index * 0.1) + 's');
          item.classList.add('stagger-animated');
        });
      });
    }
  }

  /**
   * Fade-In on Scroll with Callback
   */
  class FadeOnScroll {
    constructor() {
      this.init();
    }

    init() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-active');
            const callback = entry.target.dataset.onScroll;
            if (callback && window[callback]) {
              window[callback](entry.target);
            }
          }
        });
      }, { threshold: 0.3 });

      document.querySelectorAll('[data-fade-on-scroll]').forEach(el => {
        el.classList.add('fade-on-scroll');
        observer.observe(el);
      });
    }
  }

  /**
   * Initialize all scroll animation handlers when DOM is ready
   */
  function initializeScrollAnimations() {
    // Main scroll animation handler
    window.scrollAnimationHandler = new ScrollAnimationHandler();

    // Optional: Add scroll progress bar
    if (document.body.dataset.showProgress !== 'false') {
      window.scrollProgress = new ScrollProgress();
    }

    // Initialize parallax effects
    window.parallaxHandler = new ParallaxHandler();

    // Initialize stagger animations
    window.staggerHandler = new StaggerHandler();

    // Initialize fade on scroll
    window.fadeOnScroll = new FadeOnScroll();

    console.log('Scroll animations initialized');
  }

  /**
   * Start when DOM is ready
   */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeScrollAnimations);
  } else {
    initializeScrollAnimations();
  }

  /**
   * Export API for external use
   */
  window.ScrollAnimations = {
    observe: function(element) {
      if (window.scrollAnimationHandler) {
        window.scrollAnimationHandler.observeElement(element);
      }
    },
    unobserve: function(element) {
      if (window.scrollAnimationHandler) {
        window.scrollAnimationHandler.unobserveElement(element);
      }
    },
    reinit: function() {
      if (window.scrollAnimationHandler) {
        window.scrollAnimationHandler.reinit();
      }
    },
    updateProgress: function() {
      if (window.scrollProgress) {
        window.scrollProgress.updateProgress();
      }
    }
  };

})();
