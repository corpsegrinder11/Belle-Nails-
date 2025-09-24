/* ========= OPTIMIZED UX JAVASCRIPT ========= */
/* Performance-optimized and refactored UX interactions for Beauty Pro */

// ========= PERFORMANCE OPTIMIZATIONS =========
// Use passive event listeners for better performance
const passiveOptions = { passive: true };
const activeOptions = { passive: false };

// Debounce utility for expensive operations
const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle utility for scroll events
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

// ========= INTERSECTION OBSERVER FACTORY =========
const createObserver = (callback, options = {}) => {
  const defaultOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  return new IntersectionObserver(callback, { ...defaultOptions, ...options });
};

// ========= CORE INITIALIZATION =========
class BeautyProUX {
  constructor() {
    this.initialized = false;
    this.modules = new Map();
    this.observers = new Map();
    
    // Performance monitoring
    this.startTime = performance.now();
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.init());
    } else {
      this.init();
    }
  }

  init() {
    if (this.initialized) return;
    
    console.log('🚀 Initializing Beauty Pro UX...');
    
    // Critical path - load immediately
    this.initCriticalModules();
    
    // Non-critical - load after interaction or timeout
    this.scheduleNonCriticalModules();
    
    // Inicializar efectos atmosféricos
    this.initAtmosphericEffects();
    
    this.initialized = true;
    
    // Performance logging
    const initTime = performance.now() - this.startTime;
    console.log(`✅ UX initialized in ${initTime.toFixed(2)}ms`);
  }

  initCriticalModules() {
    // Only load what's immediately visible
    this.registerModule('header', this.initHeaderScroll.bind(this));
    this.registerModule('navigation', this.initActiveNav.bind(this));
    this.registerModule('loading', this.initLoadingIndicator.bind(this));
    
    // Execute critical modules
    ['header', 'navigation', 'loading'].forEach(name => {
      this.modules.get(name)();
    });
  }

  scheduleNonCriticalModules() {
    // Load after user interaction or 2 seconds
    const loadNonCritical = () => {
      this.registerModule('animations', this.initAnimations.bind(this));
      this.registerModule('interactions', this.initInteractions.bind(this));
      this.registerModule('forms', this.initForms.bind(this));
      this.registerModule('scroll', this.initScrollEffects.bind(this));
      this.registerModule('lightbox', this.initGalleryLightbox.bind(this));
      this.registerModule('services', this.initServiceIcons.bind(this));
      
      // Execute non-critical modules
      ['animations', 'interactions', 'forms', 'scroll', 'lightbox', 'services'].forEach(name => {
        if (!this.modules.has(name)) return;
        try {
          this.modules.get(name)();
        } catch (error) {
          console.warn(`Module ${name} failed to load:`, error);
        }
      });
    };

    // Load on first interaction or after timeout
    const events = ['click', 'scroll', 'touchstart', 'keydown'];
    const onInteraction = () => {
      events.forEach(event => document.removeEventListener(event, onInteraction));
      requestIdleCallback ? requestIdleCallback(loadNonCritical) : setTimeout(loadNonCritical, 0);
    };
    
    events.forEach(event => document.addEventListener(event, onInteraction, passiveOptions));
    setTimeout(onInteraction, 2000); // Fallback timeout
  }

  registerModule(name, initFunction) {
    this.modules.set(name, initFunction);
  }

  // ========= OPTIMIZED HEADER SCROLL =========
  initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    let lastScrollY = window.pageYOffset;
    let scrollTicking = false;

    const updateHeader = () => {
      const scrollY = window.pageYOffset;
      const scrollDown = scrollY > lastScrollY;
      const scrollThreshold = 100;

      // Add/remove scrolled class
      header.classList.toggle('site-header--scrolled', scrollY > 10);

      // Smart hide/show
      if (scrollY > scrollThreshold) {
        header.classList.toggle('site-header--hidden', scrollDown);
      } else {
        header.classList.remove('site-header--hidden');
      }

      lastScrollY = scrollY;
      scrollTicking = false;
    };

    const onScroll = () => {
      if (!scrollTicking) {
        requestAnimationFrame(updateHeader);
        scrollTicking = true;
      }
    };

    window.addEventListener('scroll', onScroll, passiveOptions);
    updateHeader(); // Initial call
  }

  // ========= OPTIMIZED NAVIGATION =========
  initActiveNav() {
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    if (!navLinks.length) return;

    const targets = Array.from(navLinks)
      .map(link => {
        const id = link.getAttribute('href').slice(1);
        const element = document.getElementById(id);
        return element ? { link, element } : null;
      })
      .filter(Boolean);

    if (!targets.length) return;

    let activeNavTicking = false;

    const updateActiveNav = () => {
      const scrollY = window.pageYOffset + 100; // Account for header

      let activeIndex = -1;
      for (let i = targets.length - 1; i >= 0; i--) {
        if (targets[i].element.offsetTop <= scrollY) {
          activeIndex = i;
          break;
        }
      }

      targets.forEach(({ link }, index) => {
        link.classList.toggle('active', index === activeIndex);
      });

      activeNavTicking = false;
    };

    const onNavScroll = () => {
      if (!activeNavTicking) {
        requestAnimationFrame(updateActiveNav);
        activeNavTicking = true;
      }
    };

    window.addEventListener('scroll', onNavScroll, passiveOptions);
    updateActiveNav();

    // Smooth scroll with perfect alignment
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').slice(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          const headerHeight = document.querySelector('.site-header')?.offsetHeight || 80;
          const targetPosition = targetElement.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ========= OPTIMIZED LOADING INDICATOR =========
  initLoadingIndicator() {
    const createLoader = () => {
      const loader = document.createElement('div');
      loader.className = 'page-loader';
      loader.innerHTML = `
        <div class="loader-content">
          <div class="spinner"></div>
          <div class="loader-text">Beauty Pro</div>
        </div>
      `;
      document.body.appendChild(loader);
      return loader;
    };

    // Show loader only if page is taking time to load
    if (document.readyState === 'loading') {
      const loader = createLoader();
      
      const hideLoader = () => {
        loader.classList.add('fade-out');
        setTimeout(() => loader.remove(), 300);
      };

      if (document.readyState === 'complete') {
        hideLoader();
      } else {
        window.addEventListener('load', hideLoader);
      }
    }
  }

  // ========= OPTIMIZED ANIMATIONS =========
  initAnimations() {
    // Reveal animations with Intersection Observer
    const revealObserver = createObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.id === 'services-grid') {
            this.animateServicesStagger(entry.target);
          } else {
            entry.target.classList.add('revealed');
          }
          revealObserver.unobserve(entry.target);
        }
      });
    });

    document.querySelectorAll('.reveal').forEach(el => {
      revealObserver.observe(el);
    });

    this.observers.set('reveal', revealObserver);

    // Stats counter animation
    this.initStatsCounter();
  }

  animateServicesStagger(grid) {
    const cards = grid.querySelectorAll('.service-card, .card');
    
    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add('revealed');
        card.style.animation = `staggerIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards`;
      }, index * 100);
    });
    
    grid.classList.add('revealed');
  }

  initStatsCounter() {
    const counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;

    const counterObserver = createObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          const target = parseInt(entry.target.dataset.target);
          this.animateCounter(entry.target, 0, target, 2000);
          entry.target.dataset.counted = 'true';
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
    this.observers.set('counter', counterObserver);
  }

  animateCounter(element, start, end, duration) {
    const startTime = performance.now();
    
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (end - start) * easeOutCubic);
      
      element.textContent = current.toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        // Final formatting
        if (['500', '1200'].includes(element.dataset.target)) {
          element.textContent = end.toLocaleString() + '+';
        }
        if (element.dataset.target === '100') {
          element.textContent = end + '%';
        }
      }
    };
    
    requestAnimationFrame(update);
  }

  // ========= OPTIMIZED INTERACTIONS =========
  initInteractions() {
    this.initRippleEffect();
    this.initScrollProgress();
    this.initSmoothScrollToTop();
    this.initGalleryEnhancements();
  }

  // ========= GALERÍA IRRESISTIBLE =========
  initGalleryEnhancements() {
    // Función global para abrir lightbox desde cualquier lugar
    window.openGalleryLightbox = () => {
      const firstImage = document.querySelector('.gallery-item-preview');
      if (firstImage) {
        firstImage.click();
      }
    };

    // Mejorar efectos hover de galería
    const galleryItems = document.querySelectorAll('.gallery-item-preview');
    galleryItems.forEach((item, index) => {
      // Efecto de entrada escalonado
      item.style.animationDelay = `${index * 0.1}s`;
      
      // Efectos hover mejorados
      item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-12px) scale(1.03)';
        const img = item.querySelector('img');
        if (img) {
          img.style.transform = 'scale(1.15)';
          img.style.filter = 'brightness(1.1) saturate(1.2)';
        }
      });
      
      item.addEventListener('mouseleave', () => {
        item.style.transform = '';
        const img = item.querySelector('img');
        if (img) {
          img.style.transform = '';
          img.style.filter = '';
        }
      });
    });
  }

  // ========= MICRO-INTERACCIONES DE SERVICIOS =========
  initServiceIcons() {
    const serviceCards = document.querySelectorAll('.card');
    
    serviceCards.forEach((card, index) => {
      const icon = card.querySelector('.service-icon');
      if (!icon) return;
      
      // Asignar clases específicas para diferentes animaciones
      const iconTypes = ['icon-sparkle', 'icon-hands', 'icon-art', 'icon-spa'];
      icon.classList.add(iconTypes[index % iconTypes.length]);
      
      // Efecto de entrada escalonado
      card.style.animationDelay = `${index * 0.15}s`;
      
      // Micro-interacciones mejoradas
      card.addEventListener('mouseenter', () => {
        // Efecto de elevación de la tarjeta
        card.style.transform = 'translateY(-12px) scale(1.02)';
        
        // Activar animación del icono
        if (icon) {
          icon.style.transform = 'translateY(-8px) scale(1.15)';
          icon.style.boxShadow = '0 15px 30px rgba(230,107,181,0.4), 0 0 20px rgba(230,107,181,0.2)';
          
          const svg = icon.querySelector('svg');
          if (svg) {
            svg.style.color = '#fff';
            svg.style.filter = 'drop-shadow(0 4px 12px rgba(255,255,255,0.3))';
          }
        }
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        
        if (icon) {
          icon.style.transform = '';
          icon.style.boxShadow = '';
          
          const svg = icon.querySelector('svg');
          if (svg) {
            svg.style.color = '';
            svg.style.filter = '';
          }
        }
      });
    });
  }

  initRippleEffect() {
    const buttons = document.querySelectorAll('.btn, .service-btn, .social');
    
    buttons.forEach(button => {
      button.addEventListener('click', this.createRipple.bind(this), activeOptions);
    });
  }

  createRipple(e) {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      transform: scale(0);
      animation: ripple-effect 0.6s linear;
      background: rgba(255,255,255,0.6);
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
  }

  initScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;
    
    const updateProgress = throttle(() => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      progressBar.style.transform = `scaleX(${Math.min(scrollPercent / 100, 1)})`;
    }, 16);
    
    window.addEventListener('scroll', updateProgress, passiveOptions);
    updateProgress();
  }

  initSmoothScrollToTop() {
    const scrollBtn = document.getElementById('to-top');
    if (!scrollBtn) return;

    const toggleVisibility = throttle(() => {
      scrollBtn.classList.toggle('show', window.pageYOffset > 300);
    }, 100);

    window.addEventListener('scroll', toggleVisibility, passiveOptions);

    scrollBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========= OPTIMIZED FORMS =========
  initForms() {
    this.initFormValidation();
    this.initFooterForm();
  }

  initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
      const inputs = form.querySelectorAll('input, textarea, select');
      
      inputs.forEach(input => {
        input.addEventListener('blur', () => this.validateField(input));
        input.addEventListener('input', debounce(() => {
          if (input.classList.contains('error')) {
            this.validateField(input);
          }
        }, 300));
      });
    });
  }

  validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Clear previous validation states
    field.classList.remove('valid', 'error');
    field.setAttribute('aria-invalid', 'false');
    
    // Get associated error message element
    const errorElement = document.getElementById(field.getAttribute('aria-describedby'));
    
    // Validation logic
    if (field.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = this.getRequiredMessage(field);
    } else if (value) {
      // Field-specific validation
      switch (field.type) {
        case 'email':
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Por favor, ingresa un email válido (ej: nombre@dominio.com)';
          }
          break;
          
        case 'tel':
          const phoneRegex = /^(\+56|56)?\s*[2-9]\s*\d{4}\s*\d{4}$/;
          if (!phoneRegex.test(value.replace(/\s/g, ''))) {
            isValid = false;
            errorMessage = 'Ingresa un teléfono válido (ej: +56 9 1234 5678)';
          }
          break;
          
        default:
          // Name validation
          if (field.name === 'name' && value.length < 2) {
            isValid = false;
            errorMessage = 'El nombre debe tener al menos 2 caracteres';
          }
          break;
      }
      
      // Select field validation
      if (field.tagName === 'SELECT' && field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Por favor, selecciona un servicio';
      }
    }
    
    // Update field state
    field.classList.add(isValid ? 'valid' : 'error');
    field.setAttribute('aria-invalid', isValid ? 'false' : 'true');
    
    // Update error message
    if (errorElement) {
      errorElement.textContent = errorMessage;
      errorElement.style.display = errorMessage ? 'block' : 'none';
    }
    
    return isValid;
  }

  getRequiredMessage(field) {
    const fieldName = field.getAttribute('placeholder') || field.name;
    switch (field.type) {
      case 'email':
        return 'El email es obligatorio';
      case 'tel':
        return 'El teléfono es obligatorio';
      default:
        if (field.tagName === 'SELECT') {
          return 'Selecciona un servicio';
        }
        return `${fieldName} es obligatorio`;
    }
  }

  initFooterForm() {
    const form = document.querySelector('.footer-contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const inputs = form.querySelectorAll('input, select, textarea');
      const isValid = Array.from(inputs).every(input => this.validateField(input));
      
      if (isValid) {
        this.handleFormSubmission(form);
      } else {
        this.showNotification('Por favor, completa todos los campos correctamente.', 'error');
      }
    });
  }

  handleFormSubmission(form) {
    const submitBtn = form.querySelector('.footer-submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = '✓ Enviando...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual submission logic)
    setTimeout(() => {
      submitBtn.textContent = '✓ ¡Enviado!';
      this.showNotification('¡Solicitud enviada! Te contactaremos pronto.', 'success');
      
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        form.reset();
        form.querySelectorAll('input, select, textarea').forEach(input => {
          input.classList.remove('valid', 'error');
        });
      }, 3000);
    }, 1000);
  }

  showNotification(message, type = 'success', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Create notification with icon and message
    notification.innerHTML = `
      <div class="notification-content">
        <div class="notification-icon">
          ${type === 'success' ? 
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>' :
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>'
          }
        </div>
        <div class="notification-message">${message}</div>
        <button class="notification-close" aria-label="Cerrar notificación">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="notification-progress"></div>
    `;
    
    // Style the notification content
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
      display: flex;
      align-items: center;
      gap: 0.75rem;
    `;
    
    const icon = notification.querySelector('.notification-icon');
    icon.style.cssText = `
      flex-shrink: 0;
      opacity: 0.9;
    `;
    
    const messageEl = notification.querySelector('.notification-message');
    messageEl.style.cssText = `
      flex: 1;
      font-size: 0.9rem;
      line-height: 1.4;
    `;
    
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
      background: none;
      border: none;
      color: currentColor;
      cursor: pointer;
      padding: 2px;
      border-radius: 4px;
      opacity: 0.7;
      transition: opacity 0.2s ease;
      flex-shrink: 0;
    `;
    
    const progress = notification.querySelector('.notification-progress');
    progress.style.cssText = `
      position: absolute;
      bottom: 0;
      left: 0;
      height: 3px;
      background: rgba(255,255,255,0.3);
      width: 100%;
      transform: scaleX(1);
      transform-origin: left;
      transition: transform ${duration}ms linear;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    requestAnimationFrame(() => {
      notification.classList.add('show');
      requestAnimationFrame(() => {
        progress.style.transform = 'scaleX(0)';
      });
    });
    
    // Auto-remove functionality
    const removeNotification = () => {
      notification.classList.remove('show');
      setTimeout(() => {
        if (notification.parentNode) {
          notification.remove();
        }
      }, 400);
    };
    
    const timeoutId = setTimeout(removeNotification, duration);
    
    // Close button functionality
    closeBtn.addEventListener('click', () => {
      clearTimeout(timeoutId);
      removeNotification();
    });
    
    // Hover to pause auto-removal
    notification.addEventListener('mouseenter', () => {
      progress.style.animationPlayState = 'paused';
    });
    
    notification.addEventListener('mouseleave', () => {
      progress.style.animationPlayState = 'running';
    });
    
    return notification;
  }

  // ========= SCROLL EFFECTS =========
  initScrollEffects() {
    this.initParallaxEffect();
    this.initImageLazyLoading();
  }

  initParallaxEffect() {
    const decorElements = document.querySelectorAll('.decor, .hero-orbs, .hero-art');
    if (!decorElements.length) return;

    const parallaxScroll = throttle(() => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      
      decorElements.forEach((element, index) => {
        const speed = (index + 1) * 0.3;
        element.style.transform = `translateY(${rate * speed}px)`;
      });
    }, 16);

    window.addEventListener('scroll', parallaxScroll, passiveOptions);
  }

  initImageLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    if (!images.length) return;

    const imageObserver = createObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        if (img.dataset.blurInit === '1') { imageObserver.unobserve(img); return; }
        img.dataset.blurInit = '1';

        // If already loaded (cache), clear any blur immediately
        if (img.complete && img.naturalWidth > 0) {
          img.style.removeProperty('filter');
          imageObserver.unobserve(img);
          return;
        }

        img.style.filter = 'blur(5px)';
        img.style.transition = 'filter 0.3s ease';

        img.addEventListener('load', function() {
          this.style.removeProperty('filter');
        }, { once: true });

        img.addEventListener('error', function() {
          this.style.removeProperty('filter');
        }, { once: true });

        imageObserver.unobserve(img);
      });
    });

    images.forEach(img => imageObserver.observe(img));
    this.observers.set('images', imageObserver);
  }

  // ========= GALLERY LIGHTBOX =========
  initGalleryLightbox() {
    // Inicializar PhotoSwipe cuando esté disponible
    if (typeof PhotoSwipe !== 'undefined') {
      this.setupPhotoSwipe();
    } else {
      // Esperar a que PhotoSwipe se cargue
      const checkPhotoSwipe = setInterval(() => {
        if (typeof PhotoSwipe !== 'undefined') {
          clearInterval(checkPhotoSwipe);
          this.setupPhotoSwipe();
        }
      }, 100);
    }
  }

  setupPhotoSwipe() {
    const gallerySelector = '[data-pswp-gallery="galeria-principal"]';
    const gallery = document.querySelector(gallerySelector);
    
    if (!gallery) return;

    // Configurar PhotoSwipe
    const lightbox = new PhotoSwipeLightbox({
      gallery: gallerySelector,
      children: 'a',
      pswpModule: PhotoSwipe,
      
      // Configuración premium
      bgOpacity: 0.9,
      showHideAnimationType: 'zoom',
      
      // Personalización UI
      ui: {
        closeButton: true,
        arrowPrev: true,
        arrowNext: true,
        zoom: true
      }
    });

    // Eventos personalizados
    lightbox.on('uiRegister', () => {
      lightbox.pswp.ui.registerElement({
        name: 'custom-caption',
        className: 'pswp__custom-caption',
        appendTo: 'root',
        onInit: (el, pswp) => {
          lightbox.pswp.on('change', () => {
            const currSlideElement = lightbox.pswp.currSlide?.data?.element;
            let captionHTML = '';
            if (currSlideElement) {
              const hiddenCaption = currSlideElement.querySelector('.hidden-caption-content');
              if (hiddenCaption) {
                captionHTML = hiddenCaption.innerHTML;
              } else {
                captionHTML = currSlideElement.getAttribute('data-pswp-caption') || '';
              }
            }
            el.innerHTML = captionHTML;
          });
        }
      });
    });

    lightbox.init();
    
    console.log('✅ PhotoSwipe gallery initialized');
  }

  // ========= EFECTOS ATMOSFÉRICOS =========
  initAtmosphericEffects() {
    // Activar partículas flotantes
    this.activateFloatingParticles();
    
    // Mejorar badge del hero
    this.enhanceHeroBadge();
  }

  activateFloatingParticles() {
    const particles = document.querySelectorAll('.floating-particle');
    particles.forEach((particle, index) => {
      // Añadir variación en la animación
      particle.style.animationDelay = `${index * 2}s`;
      particle.style.animationDuration = `${8 + Math.random() * 4}s`;
    });

    const waves = document.querySelectorAll('.gradient-wave');
    waves.forEach((wave, index) => {
      wave.style.animationDelay = `${index * 7}s`;
      wave.style.animationDuration = `${15 + Math.random() * 5}s`;
    });
  }

  enhanceHeroBadge() {
    const badge = document.querySelector('.badge-integrated');
    if (!badge) return;

    // Efecto de entrada suave
    badge.style.opacity = '0';
    badge.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      badge.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      badge.style.opacity = '1';
      badge.style.transform = 'translateY(0)';
    }, 500);

    // Efecto de pulso sutil en las estrellas
    const stars = badge.querySelector('.stars');
    if (stars) {
      setInterval(() => {
        stars.style.transform = 'scale(1.1)';
        setTimeout(() => {
          stars.style.transform = 'scale(1)';
        }, 200);
      }, 3000);
    }
  }

  cleanup() {
    // Clean up observers and event listeners
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
    this.modules.clear();
    
    console.log('🧹 UX cleanup completed');
  }
}

// ========= INITIALIZE APPLICATION =========
// Initialize UX when script loads
const beautyProUX = new BeautyProUX();

// Expose globally for debugging
if (typeof window !== 'undefined') {
  window.beautyProUX = beautyProUX;
}

// Handle page visibility changes for performance
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause non-essential animations when tab is not visible
    document.body.classList.add('tab-hidden');
  } else {
    document.body.classList.remove('tab-hidden');
  }
});

// Performance monitoring
if ('performance' in window && 'measure' in performance) {
  window.addEventListener('load', () => {
    performance.measure('ux-initialization', 'navigationStart');
  });
}

export default beautyProUX;
