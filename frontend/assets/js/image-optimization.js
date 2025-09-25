/* ========= BEAUTY PRO - OPTIMIZACIÓN DE IMÁGENES ========= */
/* Optimización avanzada de lazy loading y manejo de imágenes */

(function() {
  'use strict';

  // Configuration
  const config = {
    lazyThreshold: '50px',
    fadeInDuration: 300,
    retryAttempts: 3,
    webpSupport: null,
    avifSupport: null
  };

  // Check WebP and AVIF support
  function checkImageSupport() {
    // Check WebP support
    const webpCanvas = document.createElement('canvas');
    webpCanvas.width = 1;
    webpCanvas.height = 1;
    config.webpSupport = webpCanvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;

    // Check AVIF support (basic test)
    const avifImage = new Image();
    avifImage.onload = () => config.avifSupport = true;
    avifImage.onerror = () => config.avifSupport = false;
    avifImage.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgABogQEAwgMg8f8D///8WfhwB8+ErK42A=';
  }

  // Advanced Lazy Loading with Intersection Observer
  function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if (!('IntersectionObserver' in window)) {
      // Fallback for older browsers
      lazyImages.forEach(loadImage);
      return;
    }

    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          loadImageWithRetry(img)
            .then(() => observer.unobserve(img))
            .catch(err => console.warn('Failed to load image:', err));
        }
      });
    }, {
      rootMargin: config.lazyThreshold,
      threshold: 0.01
    });

    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // Load image with retry mechanism
  function loadImageWithRetry(img, attempt = 1) {
    return new Promise((resolve, reject) => {
      const tempImg = new Image();
      
      tempImg.onload = () => {
        // Apply fade-in effect
        img.style.opacity = '0';
        img.src = tempImg.src;
        img.classList.add('loaded');
        
        // Smooth fade-in
        requestAnimationFrame(() => {
          img.style.transition = `opacity ${config.fadeInDuration}ms ease`;
          img.style.opacity = '1';
        });
        
        resolve();
      };
      
      tempImg.onerror = () => {
        if (attempt < config.retryAttempts) {
          setTimeout(() => {
            loadImageWithRetry(img, attempt + 1)
              .then(resolve)
              .catch(reject);
          }, 1000 * attempt);
        } else {
          // Show fallback or error placeholder
          img.style.backgroundColor = '#f0f0f0';
          img.alt = 'Error al cargar imagen';
          reject(new Error(`Failed to load image after ${config.retryAttempts} attempts`));
        }
      };
      
      // Get optimized image source
      tempImg.src = getOptimizedImageSrc(img);
    });
  }

  // Get optimized image source based on format support
  function getOptimizedImageSrc(img) {
    const originalSrc = img.dataset.src;
    
    // If browser supports modern formats, try to use them
    if (config.avifSupport && originalSrc.includes('.jpg')) {
      const avifSrc = originalSrc.replace(/\.(jpg|jpeg)$/i, '.avif');
      return avifSrc;
    }
    
    if (config.webpSupport && (originalSrc.includes('.jpg') || originalSrc.includes('.png'))) {
      const webpSrc = originalSrc.replace(/\.(jpg|jpeg|png)$/i, '.webp');
      return webpSrc;
    }
    
    return originalSrc;
  }

  // Fallback image loading for older browsers
  function loadImage(img) {
    img.src = img.dataset.src;
    img.classList.add('loaded');
  }

  // Preload critical images
  function preloadCriticalImages() {
    const criticalImages = [
      'assets/images/recursos/header.webp',
      'assets/images/recursos/Sofia ejemplo.jpg'
    ];

    criticalImages.forEach(src => {
      const img = new Image();
      img.src = src;
      // Store in browser cache
    });
  }

  // Image placeholder generator
  function generatePlaceholder(width, height, color = '#e2e8f0') {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = width;
    canvas.height = height;
    
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, width, height);
    
    // Add loading indicator
    ctx.fillStyle = '#8B5A96';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Cargando...', width / 2, height / 2);
    
    return canvas.toDataURL();
  }

  // Add placeholders to images without src
  function addPlaceholders() {
    const images = document.querySelectorAll('img[data-src]:not([src])');
    
    images.forEach(img => {
      const rect = img.getBoundingClientRect();
      const width = rect.width || 300;
      const height = rect.height || 200;
      
      img.src = generatePlaceholder(width, height);
      img.style.backgroundColor = '#f8f9fa';
    });
  }

  // Progressive image loading for galleries
  function initProgressiveLoading() {
    const galleryImages = document.querySelectorAll('.project-item img[data-src]');
    
    galleryImages.forEach(img => {
      // Create low-quality placeholder
      const lowQualitySrc = img.dataset.src.replace(/\.(jpg|jpeg|png|webp)$/i, '_thumb.$1');
      
      // Load thumbnail first
      const thumbnailImg = new Image();
      thumbnailImg.onload = () => {
        img.src = thumbnailImg.src;
        img.style.filter = 'blur(2px)';
        img.classList.add('thumbnail-loaded');
      };
      thumbnailImg.src = lowQualitySrc;
    });
  }

  // Optimize background images
  function optimizeBackgroundImages() {
    const bgElements = document.querySelectorAll('[style*="background-image"]');
    
    bgElements.forEach(element => {
      const style = element.getAttribute('style');
      const match = style.match(/url\(['"]?([^'"]*?)['"]?\)/);
      
      if (match) {
        const originalUrl = match[1];
        const optimizedUrl = getOptimizedImageSrc({ dataset: { src: originalUrl } });
        
        if (optimizedUrl !== originalUrl) {
          const newStyle = style.replace(match[0], `url('${optimizedUrl}')`);
          element.setAttribute('style', newStyle);
        }
      }
    });
  }

  // Image error handling
  function handleImageErrors() {
    document.addEventListener('error', (e) => {
      if (e.target.tagName === 'IMG') {
        const img = e.target;
        
        // Try fallback formats
        if (img.src.includes('.avif')) {
          img.src = img.src.replace('.avif', '.webp');
        } else if (img.src.includes('.webp')) {
          img.src = img.src.replace('.webp', '.jpg');
        } else {
          // Show error placeholder
          img.style.backgroundColor = '#f8d7da';
          img.style.color = '#721c24';
          img.alt = 'Error al cargar imagen';
          console.warn('Image failed to load:', img.src);
        }
      }
    }, true);
  }

  // Performance monitoring for images
  function monitorImagePerformance() {
    if ('PerformanceObserver' in window) {
      const imageObserver = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (entry.initiatorType === 'img') {
            console.log(`Image loaded: ${entry.name} - ${entry.duration}ms`);
          }
        });
      });
      
      imageObserver.observe({ entryTypes: ['resource'] });
    }
  }

  // Initialize all image optimizations
  function init() {
    // Check format support first
    checkImageSupport();
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initializeOptimizations, 100);
      });
    } else {
      setTimeout(initializeOptimizations, 100);
    }
  }

  function initializeOptimizations() {
    console.log('🖼️ Initializing image optimizations...');
    
    // Add placeholders
    addPlaceholders();
    
    // Initialize lazy loading
    initLazyLoading();
    
    // Preload critical images
    preloadCriticalImages();
    
    // Progressive loading for galleries
    initProgressiveLoading();
    
    // Optimize background images
    optimizeBackgroundImages();
    
    // Handle image errors
    handleImageErrors();
    
    // Monitor performance
    if (window.location.search.includes('debug=1')) {
      monitorImagePerformance();
    }
    
    console.log('✅ Image optimizations initialized');
    console.log(`WebP support: ${config.webpSupport ? 'Yes' : 'No'}`);
    console.log(`AVIF support: ${config.avifSupport ? 'Yes' : 'No'}`);
  }

  // Export for manual initialization if needed
  window.BeautyProImageOptimization = {
    init,
    loadImageWithRetry,
    config
  };

  // Auto-initialize
  init();

})();

/* ========= ADDITIONAL IMAGE UTILITIES ========= */

// Service Worker registration for image caching
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment to enable service worker for image caching
    /*
    navigator.serviceWorker.register('/sw-images.js')
      .then(registration => {
        console.log('Image SW registered:', registration);
      })
      .catch(error => {
        console.log('Image SW registration failed:', error);
      });
    */
  });
}

// Image compression utility
function compressImage(file, quality = 0.8, maxWidth = 1200) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
      canvas.width = img.width * ratio;
      canvas.height = img.height * ratio;
      
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      
      canvas.toBlob(resolve, 'image/jpeg', quality);
    };
    
    img.src = URL.createObjectURL(file);
  });
}
