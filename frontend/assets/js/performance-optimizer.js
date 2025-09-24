/* ========== PERFORMANCE OPTIMIZER ========== */
/* Optimizaciones específicas para Core Web Vitals */

(function() {
  'use strict';

  // Performance timing marks
  performance.mark('beauty-pro-init-start');

  // Critical Performance Class
  class WebVitalsOptimizer {
    constructor() {
      this.metrics = {
        lcp: null,
        fid: null,
        cls: null,
        fcp: null,
        ttfb: null
      };
      
      this.init();
    }

    init() {
      // Optimize LCP (Largest Contentful Paint)
      this.optimizeLCP();
      
      // Optimize FID (First Input Delay)
      this.optimizeFID();
      
      // Prevent CLS (Cumulative Layout Shift)
      this.preventCLS();
      
      // Optimize Critical Rendering Path
      this.optimizeCRP();
      
      // Monitor Web Vitals
      this.monitorWebVitals();
    }

    // LARGEST CONTENTFUL PAINT OPTIMIZATION
    optimizeLCP() {
      // Preload hero image
      const heroImage = new Image();
      heroImage.src = 'assets/images/recursos/header.webp';
      heroImage.loading = 'eager';
      heroImage.fetchPriority = 'high';
      
      // Preload critical fonts
      this.preloadFont('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700;800&display=swap');
      
      // Early resource hints
      this.addResourceHint('preconnect', 'https://fonts.googleapis.com');
      this.addResourceHint('preconnect', 'https://fonts.gstatic.com');
      this.addResourceHint('dns-prefetch', 'https://cdnjs.cloudflare.com');
    }

    // FIRST INPUT DELAY OPTIMIZATION  
    optimizeFID() {
      // Defer non-critical JavaScript
      this.deferNonCriticalJS();
      
      // Use passive event listeners
      const passiveEvents = ['scroll', 'touchstart', 'touchmove', 'wheel'];
      passiveEvents.forEach(event => {
        document.addEventListener(event, () => {}, { passive: true });
      });
      
      // Optimize event delegation
      this.optimizeEventDelegation();
    }

    // CUMULATIVE LAYOUT SHIFT PREVENTION
    preventCLS() {
      // Reserve space for images
      this.reserveImageSpace();
      
      // Prevent font loading shifts
      this.preventFontShifts();
      
      // Stabilize dynamic content
      this.stabilizeDynamicContent();
    }

    // CRITICAL RENDERING PATH OPTIMIZATION
    optimizeCRP() {
      // Inline critical CSS
      this.inlineCriticalCSS();
      
      // Defer non-critical resources
      this.deferNonCriticalResources();
      
      // Optimize JavaScript execution
      this.optimizeJSExecution();
    }

    // WEB VITALS MONITORING
    monitorWebVitals() {
      // LCP Observer
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach(entry => {
          if (entry.entryType === 'largest-contentful-paint') {
            this.metrics.lcp = entry.startTime;
            console.log('LCP:', entry.startTime + 'ms');
          }
        });
      }).observe({ entryTypes: ['largest-contentful-paint'] });

      // FID Observer  
      new PerformanceObserver((list) => {
        list.getEntries().forEach(entry => {
          if (entry.entryType === 'first-input') {
            this.metrics.fid = entry.processingStart - entry.startTime;
            console.log('FID:', this.metrics.fid + 'ms');
          }
        });
      }).observe({ entryTypes: ['first-input'] });

      // CLS Observer
      new PerformanceObserver((list) => {
        list.getEntries().forEach(entry => {
          if (entry.entryType === 'layout-shift' && !entry.hadRecentInput) {
            this.metrics.cls += entry.value;
            console.log('CLS:', this.metrics.cls);
          }
        });
      }).observe({ entryTypes: ['layout-shift'] });
    }

    // HELPER METHODS
    preloadFont(href) {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'font';
      link.href = href;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    }

    addResourceHint(rel, href) {
      const link = document.createElement('link');
      link.rel = rel;
      link.href = href;
      document.head.appendChild(link);
    }

    reserveImageSpace() {
      const images = document.querySelectorAll('img:not([width]):not([height])');
      images.forEach(img => {
        // Set default aspect ratio
        img.style.aspectRatio = '16/9';
        img.loading = 'lazy';
        img.decoding = 'async';
      });
    }

    preventFontShifts() {
      const style = document.createElement('style');
      style.textContent = `
        @font-face {
          font-family: 'fallback-font';
          size-adjust: 100.06%;
          ascent-override: 105%;
          descent-override: 35%;
          line-gap-override: 10%;
          src: local('Arial');
        }
      `;
      document.head.appendChild(style);
    }

    stabilizeDynamicContent() {
      // Use content-visibility for off-screen content
      const offScreenElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
      offScreenElements.forEach(el => {
        el.style.contentVisibility = 'auto';
        el.style.containIntrinsicSize = '300px';
      });
    }

    deferNonCriticalJS() {
      // Defer third-party scripts
      const scripts = document.querySelectorAll('script[src*="cdnjs"], script[src*="googleapis"]');
      scripts.forEach(script => {
        script.defer = true;
      });
    }

    optimizeEventDelegation() {
      // Single event listener for better performance
      document.addEventListener('click', (e) => {
        const target = e.target.closest('[data-action]');
        if (target) {
          const action = target.dataset.action;
          this.handleAction(action, target, e);
        }
      }, { passive: false });
    }

    handleAction(action, target, event) {
      switch (action) {
        case 'scroll-to':
          event.preventDefault();
          this.smoothScrollTo(target.getAttribute('href'));
          break;
        case 'toggle-menu':
          event.preventDefault();
          this.toggleMobileMenu();
          break;
      }
    }

    smoothScrollTo(target) {
      const element = document.querySelector(target);
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start',
          inline: 'nearest'
        });
      }
    }

    inlineCriticalCSS() {
      // Critical CSS for above-the-fold content
      const criticalCSS = `
        .raven-header{position:fixed;top:0;left:0;right:0;z-index:1000;background:rgba(255,255,255,0.95);backdrop-filter:blur(20px);height:80px}
        .raven-hero{min-height:100vh;display:flex;align-items:center;background-size:cover;background-position:center}
        .container{max-width:1200px;margin:0 auto;padding:0 20px}
        .hero-title-feminine{font-size:clamp(2rem,5vw,4rem);font-weight:800;color:#fff;text-align:center}
      `;
      
      const style = document.createElement('style');
      style.textContent = criticalCSS;
      document.head.appendChild(style);
    }

    deferNonCriticalResources() {
      // Defer non-critical CSS
      const links = document.querySelectorAll('link[rel="stylesheet"]:not([data-critical])');
      links.forEach(link => {
        link.media = 'print';
        link.onload = function() { this.media = 'all'; };
      });
    }

    optimizeJSExecution() {
      // Use requestIdleCallback for non-critical tasks
      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
          this.initNonCriticalFeatures();
        });
      } else {
        setTimeout(() => {
          this.initNonCriticalFeatures();
        }, 100);
      }
    }

    initNonCriticalFeatures() {
      // Initialize non-critical animations
      const animatedElements = document.querySelectorAll('.fade-in');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '50px' });

      animatedElements.forEach(el => observer.observe(el));
    }
  }

  // Image Optimization Class
  class ImageOptimizer {
    constructor() {
      this.init();
    }

    init() {
      this.lazyLoadImages();
      this.optimizeImageLoading();
      this.handleImageErrors();
    }

    lazyLoadImages() {
      const images = document.querySelectorAll('img[data-src]');
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            this.loadImage(img);
            imageObserver.unobserve(img);
          }
        });
      }, { rootMargin: '100px' });

      images.forEach(img => imageObserver.observe(img));
    }

    loadImage(img) {
      // Create placeholder while loading
      img.style.filter = 'blur(5px)';
      img.style.transition = 'filter 0.3s ease';
      
      const tempImage = new Image();
      tempImage.onload = () => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        img.style.filter = 'none';
      };
      tempImage.src = img.dataset.src;
    }

    optimizeImageLoading() {
      // Set loading attributes
      const images = document.querySelectorAll('img');
      images.forEach((img, index) => {
        if (index < 3) {
          img.loading = 'eager';
          img.fetchPriority = 'high';
        } else {
          img.loading = 'lazy';
          img.fetchPriority = 'low';
        }
        img.decoding = 'async';
      });
    }

    handleImageErrors() {
      document.addEventListener('error', (e) => {
        if (e.target.tagName === 'IMG') {
          console.warn('Image failed to load:', e.target.src);
          e.target.style.display = 'none';
        }
      }, true);
    }
  }

  // Memory Management
  class MemoryManager {
    constructor() {
      this.observers = new Set();
      this.timeouts = new Set();
      this.intervals = new Set();
      
      this.init();
    }

    init() {
      // Clean up on page unload
      window.addEventListener('beforeunload', () => {
        this.cleanup();
      });

      // Monitor memory usage
      this.monitorMemory();
    }

    addObserver(observer) {
      this.observers.add(observer);
    }

    addTimeout(timeoutId) {
      this.timeouts.add(timeoutId);
    }

    addInterval(intervalId) {
      this.intervals.add(intervalId);
    }

    cleanup() {
      // Disconnect observers
      this.observers.forEach(observer => observer.disconnect());
      
      // Clear timeouts and intervals
      this.timeouts.forEach(id => clearTimeout(id));
      this.intervals.forEach(id => clearInterval(id));
      
      console.log('🧹 Memory cleanup completed');
    }

    monitorMemory() {
      if ('memory' in performance) {
        setInterval(() => {
          const memory = performance.memory;
          if (memory.usedJSHeapSize / memory.totalJSHeapSize > 0.9) {
            console.warn('⚠️ High memory usage detected');
            this.forceGarbageCollection();
          }
        }, 30000);
      }
    }

    forceGarbageCollection() {
      // Force cleanup of unused observers
      this.observers.forEach(observer => {
        if (!document.contains(observer.root)) {
          observer.disconnect();
          this.observers.delete(observer);
        }
      });
    }
  }

  // Initialize optimizations
  document.addEventListener('DOMContentLoaded', () => {
    performance.mark('beauty-pro-init-end');
    
    const webVitals = new WebVitalsOptimizer();
    const imageOptimizer = new ImageOptimizer();
    const memoryManager = new MemoryManager();
    
    performance.measure('beauty-pro-init', 'beauty-pro-init-start', 'beauty-pro-init-end');
    
    console.log('🚀 Performance optimizations loaded');
    console.log('📊 Web Vitals monitoring active');
    console.log('🖼️ Image optimization enabled');
    console.log('🧠 Memory management initialized');
  });

})();
