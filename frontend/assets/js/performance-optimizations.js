/* ========= BEAUTY PRO - OPTIMIZACIONES DE PERFORMANCE JS ========= */

// OPTIMIZED PERFORMANCE SCRIPT
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 Beauty Pro - Performance optimizations loading...');
  
  // LAZY LOADING DE IMÁGENES
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.classList.add('loaded');
            observer.unobserve(img);
          }
        }
      });
    }, {
      rootMargin: '50px 0px',
      threshold: 0.01
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  // MOBILE MENU OPTIMIZADO
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileToggle && mobileMenuOverlay) {
    mobileToggle.addEventListener('click', function(e) {
      e.preventDefault();
      toggleMobileMenu();
    });

    // Cerrar menú al hacer click en los enlaces
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', function() {
        closeMobileMenu();
      });
    });

    // Cerrar menú al hacer click fuera
    mobileMenuOverlay.addEventListener('click', function(e) {
      if (e.target === mobileMenuOverlay) {
        closeMobileMenu();
      }
    });
  }

  function toggleMobileMenu() {
    mobileToggle.classList.toggle('active');
    mobileMenuOverlay.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  }

  function closeMobileMenu() {
    mobileToggle.classList.remove('active');
    mobileMenuOverlay.classList.remove('active');
    document.body.classList.remove('menu-open');
  }

  // HEADER SCROLL OPTIMIZADO con throttling
  let isScrolling = false;
  const header = document.getElementById('header');

  function handleScroll() {
    if (!isScrolling) {
      requestAnimationFrame(() => {
        if (window.scrollY > 50) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
        isScrolling = false;
      });
      isScrolling = true;
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ANIMACIONES OPTIMIZADAS
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animationObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observer para elementos con animación
  document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
    animationObserver.observe(el);
  });

  // SMOOTH SCROLL OPTIMIZADO
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerHeight = header.offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // BACK TO TOP OPTIMIZADO
  const backToTop = document.getElementById('back-to-top');
  let backToTopVisible = false;

  function toggleBackToTop() {
    const shouldShow = window.scrollY > 300;
    
    if (shouldShow && !backToTopVisible) {
      backToTop.style.display = 'flex';
      backToTop.classList.add('visible');
      backToTopVisible = true;
    } else if (!shouldShow && backToTopVisible) {
      backToTop.classList.remove('visible');
      setTimeout(() => {
        if (!backToTopVisible) {
          backToTop.style.display = 'none';
        }
      }, 300);
      backToTopVisible = false;
    }
  }

  window.addEventListener('scroll', toggleBackToTop, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // FORM OPTIMIZADO
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Recopilar datos del formulario
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);
      
      // Simular envío (aquí conectarías con tu backend)
      console.log('Form data:', data);
      
      // Feedback visual
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;
      
      // Simular respuesta del servidor
      setTimeout(() => {
        submitBtn.textContent = '¡Mensaje Enviado!';
        submitBtn.style.background = '#28a745';
        
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          submitBtn.style.background = '';
          contactForm.reset();
        }, 2000);
      }, 1000);
    });
  }

  // PRELOAD CRITICAL RESOURCES
  function preloadCriticalResources() {
    // Preload hero image
    const heroImage = new Image();
    heroImage.src = 'assets/images/recursos/header.webp';
    
    // Preload critical CSS fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&display=swap';
    fontLink.as = 'style';
    document.head.appendChild(fontLink);
  }

  preloadCriticalResources();

  // INTERSECTION OBSERVER PARA LAZY SERVICE ICONS
  const iconObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const icon = entry.target.querySelector('i');
        if (icon && !icon.classList.contains('loaded')) {
          icon.classList.add('loaded');
          iconObserver.unobserve(entry.target);
        }
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.service-item, .feature-item').forEach(item => {
    iconObserver.observe(item);
  });

  // STATS COUNTER ANIMATION
  const stats = document.querySelectorAll('.stat-number');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        animateCounter(entry.target);
        entry.target.classList.add('counted');
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => {
    statsObserver.observe(stat);
  });

  function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      
      if (element.textContent.includes('%')) {
        element.textContent = Math.floor(current) + '%';
      } else if (element.textContent.includes('+')) {
        element.textContent = Math.floor(current) + '+';
      } else {
        element.textContent = Math.floor(current);
      }
    }, 16);
  }

  // ERROR HANDLING
  window.addEventListener('error', function(e) {
    console.warn('Beauty Pro - Error captured:', e.error);
  });

  // PERFORMANCE MONITORING
  if ('performance' in window) {
    window.addEventListener('load', function() {
      setTimeout(() => {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('🔄 Beauty Pro Performance Metrics:');
        console.log(`DOM Content Loaded: ${perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart}ms`);
        console.log(`Load Complete: ${perfData.loadEventEnd - perfData.loadEventStart}ms`);
        
        // First Contentful Paint
        const fcpEntry = performance.getEntriesByName('first-contentful-paint')[0];
        if (fcpEntry) {
          console.log(`First Contentful Paint: ${fcpEntry.startTime}ms`);
        }
      }, 0);
    });
  }

  console.log('✅ Beauty Pro - Performance optimizations loaded successfully!');
});

// PREVENT MEMORY LEAKS
document.addEventListener('beforeunload', function() {
  // Cleanup event listeners if needed
  console.log('🧹 Beauty Pro - Cleaning up resources...');
});

// SERVICE WORKER REGISTRATION (opcional para PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    // Uncomment to enable service worker
    // navigator.serviceWorker.register('/sw.js')
    //   .then(registration => console.log('SW registered'))
    //   .catch(error => console.log('SW registration failed'));
  });
}
