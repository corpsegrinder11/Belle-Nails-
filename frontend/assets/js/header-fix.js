/* ========= BEAUTY PRO - HEADER FIX JAVASCRIPT ========= */
/* Script crítico para asegurar funcionamiento del header en Vercel */

(function() {
  'use strict';
  
  console.log('🔧 Header Fix Loading...');
  
  // Función para inicializar el header inmediatamente
  function initHeader() {
    console.log('📱 Initializing Header...');
    
    // Elementos críticos
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileClose = document.getElementById('mobile-close');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Verificar que elementos existen
    if (!header) {
      console.error('❌ Header element not found!');
      return;
    }
    
    console.log('✅ Header elements found:', {
      header: !!header,
      mobileToggle: !!mobileToggle,
      mobileClose: !!mobileClose,
      mobileMenuOverlay: !!mobileMenuOverlay,
      navLinks: navLinks.length,
      mobileNavLinks: mobileNavLinks.length
    });
    
    // Mobile Menu Toggle Functionality
    if (mobileToggle && mobileMenuOverlay) {
      mobileToggle.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        console.log('📱 Mobile toggle clicked');
        
        // Show menu and close button
        mobileToggle.classList.add('active');
        mobileMenuOverlay.classList.add('active');
        if (mobileClose) mobileClose.classList.add('active');
        document.body.classList.add('menu-open');
        
        console.log('📱 Menu state:', {
          toggleActive: mobileToggle.classList.contains('active'),
          overlayActive: mobileMenuOverlay.classList.contains('active'),
          bodyMenuOpen: document.body.classList.contains('menu-open')
        });
      });
      
      // Close menu when clicking on overlay
      mobileMenuOverlay.addEventListener('click', function(e) {
        if (e.target === mobileMenuOverlay) {
          closeMobileMenu();
        }
      });
      
      // Close button functionality
      if (mobileClose) {
        mobileClose.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          closeMobileMenu();
        });
      }
      
      // Close menu when clicking on nav links
      mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
          closeMobileMenu();
        });
      });
    }
    
    // Función para cerrar menú móvil
    function closeMobileMenu() {
      if (mobileToggle) mobileToggle.classList.remove('active');
      if (mobileClose) mobileClose.classList.remove('active');
      if (mobileMenuOverlay) mobileMenuOverlay.classList.remove('active');
      document.body.classList.remove('menu-open');
      console.log('📱 Mobile menu closed');
    }
    
    // Scroll header effect with hide/show animation
    let lastScrollY = window.scrollY;
    let isScrolling = false;
    
    function handleScroll() {
      if (!isScrolling) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const scrollDifference = currentScrollY - lastScrollY;
          
          // Show/hide header based on scroll direction
          if (currentScrollY > 150) {
            if (scrollDifference > 5) {
              // Scrolling down - hide header
              header.classList.add('header-hidden');
              header.classList.remove('header-compact');
            } else if (scrollDifference < -5) {
              // Scrolling up - show header with compact style
              header.classList.remove('header-hidden');
              header.classList.add('header-compact');
            }
          } else {
            // Near top - show full header
            header.classList.remove('header-hidden');
            header.classList.remove('header-compact');
          }
          
          lastScrollY = currentScrollY;
          isScrolling = false;
        });
        isScrolling = true;
      }
    }
    
    // Smooth scroll for nav links
    function initSmoothScroll() {
      const allNavLinks = [...navLinks, ...mobileNavLinks];
      
      allNavLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
              const headerHeight = header.offsetHeight || 80;
              const targetPosition = targetElement.offsetTop - headerHeight;
              
              window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
              });
              
              console.log(`📍 Scrolling to: ${targetId}`);
            }
          });
        }
      });
    }
    
    // Hero scroll indicator eliminado

    // Active link highlighting
    function updateActiveLink() {
      const sections = document.querySelectorAll('section[id]');
      const headerHeight = header.offsetHeight || 80;
      
      let currentSection = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop - headerHeight - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
          currentSection = section.id;
        }
      });
      
      // Update nav links
      const allNavLinks = [...navLinks, ...mobileNavLinks];
      allNavLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === `#${currentSection}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
    
    // Event listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scroll', updateActiveLink, { passive: true });
    
    // Initialize smooth scroll
    initSmoothScroll();
    
    // Force header visibility
    header.style.visibility = 'visible';
    header.style.opacity = '1';
    header.style.display = 'block';
    
    console.log('✅ Header initialized successfully!');
  }
  
  // Ensure header is visible immediately
  function forceHeaderVisibility() {
    const style = document.createElement('style');
    style.textContent = `
      .raven-header {
        visibility: visible !important;
        opacity: 1 !important;
        display: block !important;
      }
      .header-content {
        visibility: visible !important;
        opacity: 1 !important;
        display: flex !important;
      }
      .logo, .main-nav, .mobile-toggle {
        visibility: visible !important;
        opacity: 1 !important;
      }
    `;
    document.head.appendChild(style);
  }
  
  // Initialize immediately if DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      forceHeaderVisibility();
      setTimeout(initHeader, 100);
    });
  } else {
    forceHeaderVisibility();
    setTimeout(initHeader, 100);
  }
  
  // Fallback initialization
  window.addEventListener('load', function() {
    setTimeout(() => {
      const header = document.getElementById('header');
      if (header && !header.classList.contains('initialized')) {
        header.classList.add('initialized');
        initHeader();
      }
    }, 500);
  });
  
  // Debug function
  window.debugHeader = function() {
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    
    console.log('🔍 Header Debug Info:', {
      header: {
        exists: !!header,
        visible: header ? getComputedStyle(header).visibility : 'N/A',
        display: header ? getComputedStyle(header).display : 'N/A',
        opacity: header ? getComputedStyle(header).opacity : 'N/A',
        zIndex: header ? getComputedStyle(header).zIndex : 'N/A'
      },
      mobileToggle: {
        exists: !!mobileToggle,
        visible: mobileToggle ? getComputedStyle(mobileToggle).visibility : 'N/A',
        display: mobileToggle ? getComputedStyle(mobileToggle).display : 'N/A'
      },
      mobileMenuOverlay: {
        exists: !!mobileMenuOverlay,
        visible: mobileMenuOverlay ? getComputedStyle(mobileMenuOverlay).visibility : 'N/A',
        display: mobileMenuOverlay ? getComputedStyle(mobileMenuOverlay).display : 'N/A'
      }
    });
  };
  
  console.log('🔧 Header Fix JavaScript Loaded');
  
})();
