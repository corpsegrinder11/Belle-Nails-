/* ========= RAVEN-INSPIRED BEAUTY PRO JAVASCRIPT ========= */

(function() {
  'use strict';

  // Utility functions
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => document.querySelectorAll(selector);
  
  const throttle = (func, limit) => {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  };

  // Header scroll effects
  class HeaderController {
    constructor() {
      this.header = $('.raven-header');
      this.lastScrollTop = 0;
      
      if (this.header) {
        this.init();
      }
    }

    init() {
      window.addEventListener('scroll', throttle(() => {
        this.handleScroll();
      }, 16));
    }

    handleScroll() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > 50) {
        this.header.classList.add('scrolled');
      } else {
        this.header.classList.remove('scrolled');
      }

      if (scrollTop > 100 && scrollTop > this.lastScrollTop) {
        this.header.style.transform = 'translateY(-100%)';
      } else {
        this.header.style.transform = 'translateY(0)';
      }

      this.lastScrollTop = scrollTop;
    }
  }

  // Navigation
  class NavigationController {
    constructor() {
      this.navLinks = $$('.nav-link');
      this.sections = $$('section[id]');
      this.init();
    }

    init() {
      this.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = link.getAttribute('href');
          const targetSection = $(targetId);
          
          if (targetSection) {
            const headerHeight = $('.raven-header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight - 20;
            
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        });
      });

      window.addEventListener('scroll', throttle(() => {
        this.updateActiveNav();
      }, 100));
    }

    updateActiveNav() {
      const scrollPosition = window.scrollY + 200;

      this.sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = $(`.nav-link[href="#${sectionId}"]`);

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          this.navLinks.forEach(link => link.classList.remove('active'));
          if (navLink) {
            navLink.classList.add('active');
          }
        }
      });
    }
  }

  // Animations
  class ScrollAnimations {
    constructor() {
      this.animatedElements = $$('.fade-in, .slide-in-left, .slide-in-right');
      this.init();
    }

    init() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      this.animatedElements.forEach(el => {
        observer.observe(el);
      });
    }
  }

  // Gallery
  class ProjectsGallery {
    constructor() {
      this.projectItems = $$('.project-item');
      this.init();
    }

    init() {
      this.projectItems.forEach(item => {
        item.addEventListener('click', (e) => {
          e.preventDefault();
          const img = item.querySelector('img');
          const title = item.querySelector('.project-content h4').textContent;
          const description = item.querySelector('.project-content p').textContent;
          
          this.openLightbox(img.src, title, description);
        });
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.closeLightbox();
        }
      });
    }

    openLightbox(imageSrc, title, description) {
      const lightbox = document.createElement('div');
      lightbox.className = 'lightbox';
      lightbox.innerHTML = `
        <div class="lightbox-overlay"></div>
        <div class="lightbox-content">
          <button class="lightbox-close">&times;</button>
          <img src="${imageSrc}" alt="${title}">
          <div class="lightbox-info">
            <h3>${title}</h3>
            <p>${description}</p>
          </div>
        </div>
      `;

      const lightboxStyles = `
        .lightbox {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
        }
        .lightbox-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(10px);
        }
        .lightbox-content {
          position: relative;
          max-width: 90vw;
          max-height: 90vh;
          background: white;
          border-radius: 15px;
          padding: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }
        .lightbox-close {
          position: absolute;
          top: -10px;
          right: -10px;
          width: 40px;
          height: 40px;
          background: #8B5A96;
          color: white;
          border: none;
          border-radius: 50%;
          font-size: 1.5rem;
          cursor: pointer;
          z-index: 1;
        }
        .lightbox-content img {
          width: 100%;
          max-width: 600px;
          height: auto;
          border-radius: 10px;
        }
        .lightbox-info {
          text-align: center;
          margin-top: 20px;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
      `;

      if (!$('#lightbox-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'lightbox-styles';
        styleSheet.textContent = lightboxStyles;
        document.head.appendChild(styleSheet);
      }

      document.body.appendChild(lightbox);

      lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
        this.closeLightbox();
      });

      lightbox.querySelector('.lightbox-overlay').addEventListener('click', () => {
        this.closeLightbox();
      });
    }

    closeLightbox() {
      const lightbox = $('.lightbox');
      if (lightbox) {
        lightbox.remove();
      }
    }
  }

  // Contact Form
  class ContactForm {
    constructor() {
      this.form = $('#contact-form');
      
      if (this.form) {
        this.init();
      }
    }

    init() {
      this.form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleSubmit();
      });
    }

    async handleSubmit() {
      const submitBtn = this.form.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;

      setTimeout(() => {
        this.showNotification('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
        this.form.reset();
        submitBtn.textContent = 'Enviar Solicitud';
        submitBtn.disabled = false;
      }, 2000);
    }

    showNotification(message, type = 'success') {
      const notification = document.createElement('div');
      notification.className = `notification ${type}`;
      notification.innerHTML = `
        <div class="notification-content">
          <i class="fas fa-check-circle"></i>
          <span>${message}</span>
          <button class="notification-close">&times;</button>
        </div>
      `;

      const notificationStyles = `
        .notification {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 10000;
          max-width: 400px;
          padding: 15px 20px;
          border-radius: 8px;
          color: white;
          font-weight: 500;
          animation: slideInRight 0.3s ease;
          background: linear-gradient(135deg, #10b981, #059669);
        }
        .notification-content {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .notification-close {
          background: none;
          border: none;
          color: white;
          font-size: 1.2rem;
          cursor: pointer;
          margin-left: auto;
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `;

      if (!$('#notification-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = notificationStyles;
        document.head.appendChild(styleSheet);
      }

      document.body.appendChild(notification);

      const autoRemove = setTimeout(() => {
        notification.remove();
      }, 5000);

      notification.querySelector('.notification-close').addEventListener('click', () => {
        clearTimeout(autoRemove);
        notification.remove();
      });
    }
  }

  // Mobile Navigation
  class MobileNavigation {
    constructor() {
      this.mobileToggle = $('#mobile-toggle');
      this.mobileOverlay = $('#mobile-menu-overlay');
      this.mobileNavLinks = $$('.mobile-nav-link');
      this.body = document.body;
      this.isOpen = false;
      
      if (this.mobileToggle && this.mobileOverlay) {
        this.init();
      }
    }

    init() {
      // Toggle button click
      this.mobileToggle.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleMenu();
      });

      // Close on overlay click
      this.mobileOverlay.addEventListener('click', (e) => {
        if (e.target === this.mobileOverlay) {
          this.closeMenu();
        }
      });

      // Navigation links click
      this.mobileNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const targetId = link.getAttribute('href');
          
          // Close menu first
          this.closeMenu();
          
          // Then navigate to section
          setTimeout(() => {
            const targetSection = $(targetId);
            if (targetSection) {
              const headerHeight = $('.raven-header').offsetHeight;
              const targetPosition = targetSection.offsetTop - headerHeight - 20;
              
              window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
              });
            }
          }, 300);
        });
      });

      // Close on escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.isOpen) {
          this.closeMenu();
        }
      });

      // Prevent scroll when menu is open
      this.preventScrollWhenOpen();
    }

    toggleMenu() {
      if (this.isOpen) {
        this.closeMenu();
      } else {
        this.openMenu();
      }
    }

    openMenu() {
      this.isOpen = true;
      this.mobileToggle.classList.add('active');
      this.mobileOverlay.classList.add('active');
      this.body.style.overflow = 'hidden';
      
      // Update active navigation link
      this.updateActiveMobileNav();
    }

    closeMenu() {
      this.isOpen = false;
      this.mobileToggle.classList.remove('active');
      this.mobileOverlay.classList.remove('active');
      this.body.style.overflow = '';
    }

    updateActiveMobileNav() {
      const scrollPosition = window.scrollY + 200;
      const sections = $$('section[id]');
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const mobileNavLink = $(`.mobile-nav-link[href="#${sectionId}"]`);

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          this.mobileNavLinks.forEach(link => link.classList.remove('active'));
          if (mobileNavLink) {
            mobileNavLink.classList.add('active');
          }
        }
      });
    }

    preventScrollWhenOpen() {
      // Prevent background scroll on touch devices
      this.mobileOverlay.addEventListener('touchmove', (e) => {
        e.preventDefault();
      }, { passive: false });
    }
  }

  // Performance optimizations
  class PerformanceOptimizer {
    constructor() {
      this.init();
    }

    init() {
      // Image lazy loading
      this.lazyLoadImages();
      
      // Preload critical resources
      this.preloadCriticalResources();
      
      // Optimize animations for low-end devices
      this.optimizeAnimations();
    }

    lazyLoadImages() {
      const images = $$('img[data-src]');
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));
    }

    preloadCriticalResources() {
      // Preload hero image
      const heroImage = new Image();
      heroImage.src = 'assets/images/recursos/header.webp';
    }

    optimizeAnimations() {
      // Reduce animations on low-end devices
      if (navigator.hardwareConcurrency <= 2) {
        document.documentElement.style.setProperty('--animation-duration', '0.2s');
      }

      // Respect user preferences
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.01s');
      }
    }
  }

  // Back to Top
  class BackToTop {
    constructor() {
      this.button = $('#back-to-top');
      
      if (this.button) {
        this.init();
      }
    }

    init() {
      window.addEventListener('scroll', throttle(() => {
        if (window.pageYOffset > 300) {
          this.button.classList.add('show');
        } else {
          this.button.classList.remove('show');
        }
      }, 100));

      this.button.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  }

  // Initialize everything
  document.addEventListener('DOMContentLoaded', () => {
    console.log('🎨 Beauty Pro RAVEN Theme Initialized');
    
    // Core functionality
    new HeaderController();
    new NavigationController();
    new MobileNavigation();
    new ScrollAnimations();
    new ProjectsGallery();
    new ContactForm();
    new BackToTop();
    
    // Performance optimizations
    new PerformanceOptimizer();

    // Add fade-in classes to service items with stagger
    const serviceItems = $$('.service-item');
    serviceItems.forEach((el, index) => {
      el.classList.add('fade-in');
      el.style.animationDelay = `${index * 0.1}s`;
    });

    // Initialize mobile-specific optimizations
    if (window.innerWidth <= 768) {
      document.body.classList.add('mobile-device');
      
      // Optimize touch events
      const touchElements = $$('a, button, .service-item, .project-item');
      touchElements.forEach(el => {
        el.style.cursor = 'pointer';
        el.addEventListener('touchstart', () => {}, { passive: true });
      });
    }

    console.log('✨ All RAVEN components loaded successfully');
    console.log('📱 Mobile navigation initialized');
    console.log('⚡ Performance optimizations applied');
  });

})();
