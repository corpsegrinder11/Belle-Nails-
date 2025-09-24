// UX Premium - Beauty Pro - Experiencia de Usuario Profesional
// Sistema avanzado de interacciones y efectos para sitio de manicurista

window.addEventListener('DOMContentLoaded', () => {
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', (e) => {
      const main = document.getElementById('main');
      if (main) {
        // Asegura que el foco pase al contenido principal al usar el skip link
        main.setAttribute('tabindex', '-1');
        main.focus();
        // Opcional: eliminar tabindex luego de enfocar
        setTimeout(() => main.removeAttribute('tabindex'), 100);
      }
    });
  }

  // Core UX Features
  installActiveNav();
  installHeaderScroll();
  installToTop();
  wireMobileCta();
  installSmartHeader();
  installScrollProgress();
  
  // Premium Features - NEW
  installParallaxEffects();
  installCardAnimations();
  installCounterAnimations();
  installTextHighlightEffect();
  installImageLazyLoading();
  installSmoothScroll();
  installGalleryHover();
  installFormValidation();
  installLoadingIndicator();
  installCursorEffect();
  installStatsCounter();
  installRevealAnimations();
  installFooterFormValidation();
  installRippleEffect();
  installAdvancedInteractions();
  installScrollProgressIndicator();
});

function installActiveNav(){
  const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
  if (!navLinks.length) return;
  const targets = navLinks.map(a => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    return el ? { a, el } : null;
  }).filter(Boolean);

  const setActive = () => {
    const y = window.scrollY + 120; // offset por header fijo
    let current = targets[0];
    for (const t of targets){
      if (t.el.offsetTop <= y) current = t;
    }
    navLinks.forEach(l => l.removeAttribute('aria-current'));
    if (current) current.a.setAttribute('aria-current', 'true');
  };

  setActive();
  window.addEventListener('scroll', setActive, { passive: true });
  window.addEventListener('resize', setActive);
}

function installHeaderScroll(){
  const header = document.querySelector('.site-header');
  if (!header) return;
  
  let lastScrollY = window.scrollY;
  let ticking = false;
  
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const scrollDown = scrollY > lastScrollY;
        const scrollThreshold = 100;
        
        // Add scrolled class for visual changes
        header.classList.toggle('site-header--scrolled', scrollY > 10);
        
        // Smart hide/show (only when scrolled past threshold)
        if (scrollY > scrollThreshold) {
          header.classList.toggle('site-header--hidden', scrollDown);
        } else {
          header.classList.remove('site-header--hidden');
        }
        
        lastScrollY = scrollY;
        ticking = false;
      });
      ticking = true;
    }
  };
  
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function installToTop(){
  const btn = document.getElementById('to-top');
  if (!btn) return;
  const onScroll = () => {
    if (window.scrollY > 300) btn.classList.add('show'); else btn.classList.remove('show');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function wireMobileCta(){
  const btn = document.getElementById('mobile-cta-btn');
  const strip = document.getElementById('cta-strip-btn');
  const nav = document.getElementById('nav-cta');
  const hero = document.getElementById('hero-cta');
  if (!btn) return;
  // Si brand.js no está activo o BRAND_OVERRIDES es false, copiar href desde #contact-whatsapp
  const cw = document.getElementById('contact-whatsapp');
  const href = cw && cw.getAttribute('href');
  if (href && href !== '#'){
    btn.setAttribute('href', href);
    btn.setAttribute('target','_blank');
    btn.setAttribute('rel','noopener');
    if (strip){ strip.setAttribute('href', href); strip.setAttribute('target','_blank'); strip.setAttribute('rel','noopener'); }
    if (nav){ nav.setAttribute('href', href); nav.setAttribute('target','_blank'); nav.setAttribute('rel','noopener'); }
    if (hero && /Reserva/i.test(hero.textContent||'')){ hero.setAttribute('href', href); hero.setAttribute('target','_blank'); hero.setAttribute('rel','noopener'); }
  }
}

// Smart header hide/reveal on scroll
function installSmartHeader(){
  const header = document.querySelector('.site-header');
  if (!header) return;
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    const goingDown = y > lastY;
    const threshold = 120;
    if (y > threshold && goingDown) header.classList.add('site-header--hidden');
    else header.classList.remove('site-header--hidden');
    lastY = y;
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Scroll progress indicator using .gradient-line
function installScrollProgress(){
  const bar = document.querySelector('.gradient-line');
  if (!bar) return;
  const calc = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    bar.style.transform = `scaleX(${p})`;
  };
  bar.style.transformOrigin = 'left';
  calc();
  window.addEventListener('scroll', calc, { passive: true });
  window.addEventListener('resize', calc);
}

// ========= PREMIUM FEATURES =========

// Parallax Effects for background elements
function installParallaxEffects() {
  const elements = document.querySelectorAll('.hero-orbs, .decor, .hero-art');
  if (!elements.length) return;
  
  let ticking = false;
  function updateParallax() {
    const scrolled = window.pageYOffset;
    const winHeight = window.innerHeight;
    
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const speed = el.classList.contains('hero-orbs') ? 0.3 : 
                    el.classList.contains('hero-art') ? 0.2 : 0.15;
      
      if (rect.bottom >= 0 && rect.top <= winHeight) {
        const yPos = -(scrolled * speed);
        el.style.transform = `translateY(${yPos}px)`;
      }
    });
    ticking = false;
  }
  
  function requestTick() {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }
  
  window.addEventListener('scroll', requestTick, { passive: true });
}

// Animate cards on scroll
function installCardAnimations() {
  const cards = document.querySelectorAll('.card, .quote');
  if (!cards.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('card-animated');
        }, index * 100);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  cards.forEach(card => observer.observe(card));
}

// Counter animations for stats
function installCounterAnimations() {
  const rating = document.querySelector('.rating small');
  if (!rating) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        animateCounter(entry.target, 120);
        entry.target.dataset.counted = 'true';
      }
    });
  }, { threshold: 0.5 });
  
  function animateCounter(el, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = `5.0 (${Math.floor(current)}+ reseñas)`;
    }, 20);
  }
  
  observer.observe(rating);
}

// Text highlight effect
function installTextHighlightEffect() {
  const titles = document.querySelectorAll('.section-title');
  
  titles.forEach(title => {
    const text = title.textContent;
    const words = text.split(' ');
    
    if (words.length > 1 && !title.querySelector('span')) {
      const highlighted = words.map((word, i) => 
        i === words.length - 1 ? `<span class="text-gradient">${word}</span>` : word
      ).join(' ');
      title.innerHTML = highlighted;
    }
  });
}

// Enhanced image lazy loading with blur effect
function installImageLazyLoading() {
  const images = document.querySelectorAll('img[loading="lazy"]');
  
  images.forEach(img => {
    if (img.dataset.blurInit === '1') return;
    img.dataset.blurInit = '1';

    // If already loaded (from cache), ensure no blur remains
    if (img.complete && img.naturalWidth > 0) {
      img.style.removeProperty('filter');
      return;
    }

    img.style.filter = 'blur(5px)';
    img.style.transition = 'filter 0.3s ease';

    img.addEventListener('load', function() {
      // Clear inline filter so CSS hover effects (e.g., saturate) can apply
      this.style.removeProperty('filter');
    }, { once: true });

    img.addEventListener('error', function() {
      this.style.removeProperty('filter');
    }, { once: true });
  });
}

// Smooth scroll with easing
function installSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        const offset = 90;
        const targetPosition = target.offsetTop - offset;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 800;
        let start = null;
        
        function ease(t, b, c, d) {
          t /= d / 2;
          if (t < 1) return c / 2 * t * t + b;
          t--;
          return -c / 2 * (t * (t - 2) - 1) + b;
        }
        
        function animation(currentTime) {
          if (start === null) start = currentTime;
          const timeElapsed = currentTime - start;
          const run = ease(timeElapsed, startPosition, distance, duration);
          window.scrollTo(0, run);
          if (timeElapsed < duration) requestAnimationFrame(animation);
        }
        
        requestAnimationFrame(animation);
      }
    });
  });
}

// Gallery hover effect enhancement
function installGalleryHover() {
  const galleryItems = document.querySelectorAll('.gallery-grid a');
  
  galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      this.style.zIndex = '10';
      const img = this.querySelector('img');
      if (img) {
        img.style.filter = 'brightness(1.1) saturate(1.2)';
      }
    });
    
    item.addEventListener('mouseleave', function() {
      this.style.zIndex = '';
      const img = this.querySelector('img');
      if (img) {
        img.style.filter = '';
      }
    });
  });
}

// Form validation with visual feedback
function installFormValidation() {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  
  const inputs = form.querySelectorAll('input, textarea');
  
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      if (this.value.trim()) {
        this.classList.add('has-value');
      } else {
        this.classList.remove('has-value');
      }
    });
    
    input.addEventListener('input', function() {
      if (this.validity.valid) {
        this.classList.remove('error');
        this.classList.add('valid');
      } else {
        this.classList.remove('valid');
        this.classList.add('error');
      }
    });
  });
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Animate button
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = '✓ Enviado';
    btn.classList.add('sent');
    
    setTimeout(() => {
      btn.textContent = originalText;
      btn.classList.remove('sent');
      form.reset();
      inputs.forEach(input => {
        input.classList.remove('valid', 'has-value');
      });
    }, 3000);
  });
}

// Page loading indicator
function installLoadingIndicator() {
  const loader = document.createElement('div');
  loader.className = 'page-loader';
  loader.innerHTML = '<div class="loader-spinner"></div>';
  document.body.appendChild(loader);
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('fade-out');
      setTimeout(() => loader.remove(), 300);
    }, 500);
  });
}

// Custom cursor effect for desktop
function installCursorEffect() {
  if ('ontouchstart' in window) return; // Skip on touch devices
  
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);
  
  const cursorDot = document.createElement('div');
  cursorDot.className = 'cursor-dot';
  document.body.appendChild(cursorDot);
  
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  function animate() {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    
    cursorX += dx * 0.1;
    cursorY += dy * 0.1;
    
    cursor.style.transform = `translate(${cursorX - 20}px, ${cursorY - 20}px)`;
    cursorDot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
    
    requestAnimationFrame(animate);
  }
  animate();
  
  // Hover effects
  const hoverElements = document.querySelectorAll('a, button, .card, .gallery-grid a');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('cursor-hover');
    });
  });
}

// Stats Counter Animation
function installStatsCounter() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        const target = parseInt(entry.target.dataset.target);
        animateValue(entry.target, 0, target, 2000);
        entry.target.dataset.counted = 'true';
      }
    });
  }, { threshold: 0.5 });
  
  function animateValue(element, start, end, duration) {
    const startTime = performance.now();
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(start + (end - start) * easeOutQuart);
      
      element.textContent = current.toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        // Add a "+" for certain stats
        if (element.dataset.target === '500' || element.dataset.target === '1200') {
          element.textContent = current.toLocaleString() + '+';
        }
        if (element.dataset.target === '100') {
          element.textContent = current + '%';
        }
      }
    }
    
    requestAnimationFrame(update);
  }
  
  counters.forEach(counter => observer.observe(counter));
}

// Advanced Reveal animations with Stagger Effect
function installRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Check if it's a services grid for stagger effect
        if (entry.target.id === 'services-grid') {
          animateServicesStagger(entry.target);
        } else {
          // Regular reveal animation
          entry.target.classList.add('revealed');
        }
        observer.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  reveals.forEach(element => observer.observe(element));
}

// Stagger animation for services
function animateServicesStagger(servicesGrid) {
  const serviceCards = servicesGrid.querySelectorAll('.service-card, .card');
  
  serviceCards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('revealed');
      card.style.animationDelay = `${index * 0.15}s`;
      card.style.animation = 'staggerIn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards';
    }, index * 100);
  });
  
  // Mark the grid as revealed
  servicesGrid.classList.add('revealed');
}

// Enhanced Stats Counter with Better Animation
function installStatsCounter() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        const target = parseInt(entry.target.dataset.target);
        animateCounterAdvanced(entry.target, 0, target, 2500);
        entry.target.dataset.counted = 'true';
      }
    });
  }, { threshold: 0.5 });
  
  function animateCounterAdvanced(element, start, end, duration) {
    const startTime = performance.now();
    
    // Add pulsing effect during count
    element.style.animation = 'counterPulse 2.5s ease-out';
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Advanced easing - starts slow, accelerates, then decelerates
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (end - start) * easeOutCubic);
      
      // Add subtle random variation for more dynamic feel
      const variation = progress < 0.9 ? Math.floor(Math.random() * 2) : 0;
      const displayValue = Math.min(current + variation, end);
      
      element.textContent = displayValue.toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        // Final formatting with suffixes
        if (element.dataset.target === '500' || element.dataset.target === '1200') {
          element.textContent = end.toLocaleString() + '+';
        }
        if (element.dataset.target === '100') {
          element.textContent = end + '%';
        }
        
        // Add completion effect
        element.style.animation = 'counterComplete 0.5s ease-out';
      }
    }
    
    requestAnimationFrame(update);
  }
  
  counters.forEach(counter => observer.observe(counter));
}

// Footer Form Validation and Enhancement
function installFooterFormValidation() {
  const form = document.querySelector('.footer-contact-form');
  if (!form) return;
  
  const inputs = form.querySelectorAll('input, select, textarea');
  const submitBtn = form.querySelector('.footer-submit-btn');
  
  // Enhanced validation for each input
  inputs.forEach(input => {
    input.addEventListener('blur', function() {
      validateField(this);
    });
    
    input.addEventListener('input', function() {
      if (this.classList.contains('error')) {
        validateField(this);
      }
    });
  });
  
  function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Remove previous validation classes
    field.classList.remove('valid', 'error');
    
    if (field.hasAttribute('required') && !value) {
      isValid = false;
    } else if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(value);
    } else if (field.type === 'tel' && value) {
      const phoneRegex = /^(\+56|56)?\s*[2-9]\s*\d{4}\s*\d{4}$/;
      isValid = phoneRegex.test(value.replace(/\s/g, ''));
    }
    
    field.classList.add(isValid ? 'valid' : 'error');
    return isValid;
  }
  
  // Form submission
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isFormValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) {
        isFormValid = false;
      }
    });
    
    if (isFormValid) {
      // Animate button
      const originalText = submitBtn.textContent;
      submitBtn.textContent = '✓ Solicitud Enviada';
      submitBtn.classList.add('sent');
      submitBtn.disabled = true;
      
      // Show success message
      showNotification('¡Solicitud enviada! Te contactaremos pronto.', 'success');
      
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.classList.remove('sent');
        submitBtn.disabled = false;
        form.reset();
        inputs.forEach(input => {
          input.classList.remove('valid', 'error');
        });
      }, 4000);
    } else {
      showNotification('Por favor, completa todos los campos correctamente.', 'error');
    }
  });
  
  function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 20px;
      border-radius: 8px;
      color: white;
      font-weight: 500;
      z-index: 10000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      ${type === 'success' ? 'background: linear-gradient(90deg, #4ade80, #22c55e);' : 'background: linear-gradient(90deg, #f87171, #ef4444);'}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
}

// Ripple Effect for Buttons
function installRippleEffect() {
  const buttons = document.querySelectorAll('.btn, .service-btn, .social');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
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
      
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

// Advanced Interactions
function installAdvancedInteractions() {
  // Parallax effect for decorative elements
  const decorElements = document.querySelectorAll('.decor, .hero-orbs, .hero-art');
  
  if (decorElements.length > 0) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      
      decorElements.forEach((element, index) => {
        const speed = (index + 1) * 0.3;
        element.style.transform = `translateY(${rate * speed}px)`;
      });
    }, { passive: true });
  }
  
  // Magnetic effect for important buttons
  const magneticButtons = document.querySelectorAll('.btn-gradient, .whatsapp-fab');
  
  magneticButtons.forEach(button => {
    button.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      this.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.02)`;
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'translate(0px, 0px) scale(1)';
    });
  });
  
  // Text reveal effect for section titles
  const titles = document.querySelectorAll('.section-title');
  
  const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const title = entry.target;
        const text = title.textContent;
        title.innerHTML = '';
        
        text.split('').forEach((char, index) => {
          const span = document.createElement('span');
          span.textContent = char === ' ' ? '\u00A0' : char;
          span.style.cssText = `
            display: inline-block;
            opacity: 0;
            transform: translateY(20px);
            animation: letterReveal 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
            animation-delay: ${index * 0.05}s;
          `;
          title.appendChild(span);
        });
        
        titleObserver.unobserve(title);
      }
    });
  }, { threshold: 0.8 });
  
  titles.forEach(title => titleObserver.observe(title));
  
  // Smooth image loading with blur effect
  const images = document.querySelectorAll('img[loading="lazy"]');
  
  images.forEach(img => {
    if (img.dataset.blurInit === '1') return;
    img.dataset.blurInit = '1';

    if (img.complete && img.naturalWidth > 0) {
      img.style.removeProperty('filter');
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
  });
  
  // Enhanced scroll-to-top behavior
  const scrollToTop = document.getElementById('to-top');
  if (scrollToTop) {
    scrollToTop.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      
      // Add visual feedback
      this.style.transform = 'scale(0.9)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });
  }
}

// Scroll Progress Indicator
function installScrollProgressIndicator() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;
  
  function updateProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    progressBar.style.transform = `scaleX(${scrollPercent / 100})`;
  }
  
  // Throttle scroll events for better performance
  let ticking = false;
  
  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateProgress);
      ticking = true;
      setTimeout(() => { ticking = false; }, 16);
    }
  }
  
  window.addEventListener('scroll', requestTick, { passive: true });
  updateProgress(); // Initial call
}
