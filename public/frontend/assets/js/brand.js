// Brand overrides for generic "Manicurista en Viña del Mar"
// Runs after the main app has rendered. Only applies when SITE_CONFIG.BRAND_OVERRIDES === true
(function(){
  const CFG = window.SITE_CONFIG || {};
  if (!CFG.BRAND_OVERRIDES) return;

  const q = (s, el=document)=>el.querySelector(s);
  const qa = (s, el=document)=>Array.from(el.querySelectorAll(s));
  const setText = (el, text)=>{ if(!el) return; el.textContent = text; };
  const setHref = (el, href)=>{ if(!el || !href) return; el.setAttribute('href', href); };
  const onlyIfEmpty = (el)=> el && el.children && el.children.length === 0;
  const d = (s)=> (s||'').toString().replace(/\D+/g, '');
  const wa = (num, msg="Hola! Me gustaría reservar una cita.")=>{
    const x = d(num);
    return x ? `https://wa.me/${x}?text=${encodeURIComponent(msg)}` : '#';
  }

  const ICONS = {
    // Botella de esmalte
    esmalte: '<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2h6v5H9z"/><path d="M7 10h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6a3 3 0 0 1 3-3z"/><path d="M12 7v3"/></svg>',
    // Mano con hoja/relax (spa)
    mano: '<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10a2 2 0 0 0-4 0v2"/><path d="M17 10V7a2 2 0 0 0-4 0v3"/><path d="M13 10V6a2 2 0 0 0-4 0v6"/><path d="M9 12V7a2 2 0 0 0-4 0v8"/><path d="M22 13v1a8 8 0 0 1-8 8h-2c-2.5 0-4-.8-5.6-2.3l-3.2-3.2"/><path d="M7 18c2-.5 3.5-1.5 5-3 1.3 1 2.7 1.6 4.2 1.8"/></svg>',
    // Pincel de nail art
    arte: '<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 22s3-1 5-3 4-5 4-5l6-6a3 3 0 1 1 4 4l-6 6s-3 2-5 4-3 5-3 5"/><path d="M14 7l3 3"/></svg>',
    // Escudo para tratamiento IBX
    spa: '<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l7 3v6c0 5-3.5 9-7 11-3.5-2-7-6-7-11V5l7-3z"/><path d="M9 12l2 2 4-4"/></svg>'
  };

  const servicios = [
    {
      titulo: "Esmaltado Gel Premium",
      descripcion: "Manicura completa con esmaltado en gel de larga duración. Incluye limado, cutícula y hidratación.",
      precio: "$25.000",
      tiempo: "60 min",
      icono: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3a6.364 6.364 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
        <path d="M20 3v4"/>
        <path d="M22 5h-4"/>
        <path d="M4 17v2a2 2 0 0 0 2 2h4"/>
      </svg>`,
      whatsapp: "Hola! Me interesa el servicio de Esmaltado Gel Premium ($25.000 - 60 min). ¿Podrías darme más información?"
    },
    {
      titulo: "Manicura Spa Luxury",
      descripcion: "Experiencia completa de relajación con exfoliación, masaje de manos, tratamiento de cutículas y esmaltado.",
      precio: "$35.000", 
      tiempo: "90 min",
      icono: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8Z"/>
        <path d="M6 1v4"/>
        <path d="M10 1v4"/>
        <path d="M14 1v4"/>
      </svg>`,
      whatsapp: "Hola! Me interesa la Manicura Spa Luxury ($35.000 - 90 min). ¿Cuándo tienes disponibilidad?"
    },
    {
      titulo: "Nail Art Personalizado", 
      descripcion: "Diseños únicos y creativos adaptados a tu estilo. Desde patrones geométricos hasta arte floral.",
      precio: "$40.000",
      tiempo: "120 min", 
      icono: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
      </svg>`,
      whatsapp: "Hola! Me interesa el Nail Art Personalizado ($40.000 - 120 min). ¿Podrías mostrarme algunos diseños?"
    },
    {
      titulo: "Tratamiento IBX",
      descripcion: "Fortalecimiento intensivo de uñas débiles y quebradizas. Tratamiento profesional regenerativo.",
      precio: "$30.000",
      tiempo: "75 min",
      icono: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 12l2 2 4-4"/>
        <path d="M21 12c.552 0 1-.448 1-1V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v6c0 .552.448 1 1 1"/>
        <path d="M3 12v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
      </svg>`,
      whatsapp: "Hola! Me interesa el Tratamiento IBX ($30.000 - 75 min). ¿Es recomendable para uñas débiles?"
    }
  ];

  function setupGeneral(){
    // Genéricos para Viña del Mar
    const phone = '+56 9 9876 5432';
    const email = 'contacto@beautyprovina.cl';
    const ig = 'https://instagram.com/beautypro.vina';
    const fb = 'https://facebook.com/beautypro.vina';

    setHref(q('#contact-whatsapp'), wa(phone));
    setHref(q('#whatsapp-fab'), wa(phone));
    const mail = q('#contact-email');
    if (mail){ mail.href = `mailto:${email}`; mail.textContent = email; }
    setHref(q('#contact-ig'), ig);
    setHref(q('#contact-fb'), fb);
    
    // Topbar & Footer socials
    const topPhone = q('#topbar-phone');
    if (topPhone){
      const tel = d(phone);
      topPhone.href = tel ? `tel:+${tel}` : '#';
      topPhone.textContent = phone;
    }
    setHref(q('#topbar-ig'), ig);
    setHref(q('#topbar-fb'), fb);
    setHref(q('#footer-ig'), ig);
    setHref(q('#footer-fb'), fb);
    
    // New Footer Elements
    const footerPhone = q('#footer-phone');
    if (footerPhone) {
      footerPhone.href = `tel:${d(phone)}`;
      footerPhone.textContent = phone;
    }
    const footerEmail = q('#footer-email');
    if (footerEmail) {
      footerEmail.href = `mailto:${email}`;
      footerEmail.textContent = email;
    }
    setHref(q('#footer-wa'), wa(phone));
    
    // All CTA Buttons
    const mobileCta = q('#mobile-cta-btn');
    if (mobileCta){ mobileCta.href = wa(phone); }
    const ctaStrip = q('#cta-strip-btn');
    if (ctaStrip){ ctaStrip.href = wa(phone); }
    const navCta = q('#nav-cta');
    if (navCta){ navCta.href = wa(phone); }
    const ctaPremium = q('#cta-premium-btn');
    if (ctaPremium){ ctaPremium.href = wa(phone, 'Hola! Me interesa el servicio de Uñas Acrílicas Premium'); }
    const offerCta = q('#offer-cta');
    if (offerCta){ offerCta.href = wa(phone, 'Hola! Me interesa el producto destacado: Aceite Nutritivo para Cutículas'); }
    
    // Update current year
    const yearSpan = q('#year');
    if (yearSpan){ yearSpan.textContent = new Date().getFullYear(); }
  }

  function setupHero(){
    const title = q('#hero-title');
    const subtitle = q('#hero-subtitle');
    const cta = q('#hero-cta');
    if (title && (!title.textContent || title.textContent.trim() === 'Tu belleza, elevada')){
      setText(title, 'Manicurista en Viña del Mar');
    }
    if (subtitle && (!subtitle.textContent || /profesionales de manicura/i.test(subtitle.textContent))){
      setText(subtitle, 'Esmaltado gel, nail art y spa de manos con estándar premium.');
    }
    if (cta){ cta.textContent = 'Reserva por WhatsApp'; cta.href = wa('+56 9 9876 5432'); }
  }

  function setupServices(){
    const grid = q('#services-grid');
    if (!grid || grid.children.length > 0) return; // respetar render de Sanity si existe
    const data = [
      { 
        nombre: 'Esmaltado Gel Premium', 
        descripcion: 'Técnica profesional con productos de alta gama. Duración garantizada de 3-4 semanas con brillo espejo impecable.', 
        icon: ICONS.esmalte,
        precio: 'Desde $25.000',
        tiempo: '60 min'
      },
      { 
        nombre: 'Manicura Spa Luxury', 
        descripcion: 'Tratamiento completo: exfoliación, hidratación profunda, mascarilla rejuvenecedora y masaje relajante con aceites esenciales.', 
        icon: ICONS.spa,
        precio: 'Desde $35.000',
        tiempo: '90 min'
      },
      { 
        nombre: 'Nail Art Personalizado', 
        descripcion: 'Diseños exclusivos hechos a mano. Desde minimalista hasta elaborados con cristales Swarovski y técnicas 3D.', 
        icon: ICONS.arte,
        precio: 'Desde $30.000',
        tiempo: '75 min'
      },
      { 
        nombre: 'Tratamiento IBX', 
        descripcion: 'Sistema revolucionario de reparación y fortalecimiento. Ideal para uñas dañadas o quebradizas. Resultados visibles desde la primera sesión.', 
        icon: ICONS.mano,
        precio: 'Desde $28.000',
        tiempo: '45 min'
      }
    ];
    data.forEach((s, index) => {
      const c = document.createElement('div');
      c.className = 'card service-card';
      c.setAttribute('data-aos-delay', index * 100);
      
      const ic = document.createElement('div');
      ic.className = 'icon';
      ic.innerHTML = s.icon;
      
      const h = document.createElement('h3'); 
      h.textContent = s.nombre;
      
      const p = document.createElement('p'); 
      p.textContent = s.descripcion;
      
      const meta = document.createElement('div');
      meta.className = 'service-meta';
      meta.innerHTML = `
        <div class="service-price">${s.precio}</div>
        <div class="service-time">⏱ ${s.tiempo}</div>
      `;
      
      const btn = document.createElement('a');
      btn.className = 'service-btn';
      btn.href = wa('+56 9 9876 5432', `Hola! Me interesa el servicio de ${s.nombre}`);
      btn.textContent = 'Reservar';
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener');
      
      c.append(ic, h, p, meta, btn);
      grid.append(c);
    });
  }

  function setupGallery(){
    const grid = q('#gallery-grid');
    if (!grid) {
      // New UI uses .gallery-grid-preview with PhotoSwipe via data-pswp attributes.
      // Skip legacy grid population silently to avoid console noise.
      return;
    }
    
    console.debug('Setting up legacy gallery grid...');
    
    // Limpiar contenido existente
    grid.innerHTML = '';
    
    // Datos de galería (usando fallback directamente para garantizar funcionamiento)
    const galleryData = [
      { url:'https://images.unsplash.com/photo-1604654894613-6b57b7b9e3b6?q=80&w=1200&auto=format&fit=crop', w:1200, h:1500, alt:'Diseño de uñas elegante' },
      { url:'https://images.unsplash.com/photo-1522338140262-f46f5913618a?q=80&w=1200&auto=format&fit=crop', w:1200, h:1500, alt:'Arte en uñas colorido' },
      { url:'https://images.unsplash.com/photo-1515688594390-b649af70d282?q=80&w=1200&auto=format&fit=crop', w:1200, h:1600, alt:'Manicura francesa' },
      { url:'https://images.unsplash.com/photo-1562572159-4efc207f5aff?q=80&w=1200&auto=format&fit=crop', w:1200, h:1500, alt:'Uñas acrílicas premium' },
      { url:'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1200&auto=format&fit=crop', w:1200, h:1500, alt:'Nail art detallado' },
      { url:'https://images.unsplash.com/photo-1610992015732-2449b76344bc?q=80&w=1200&auto=format&fit=crop', w:1200, h:1500, alt:'Diseño minimalista' }
    ];
    
    // Renderizar items
    galleryData.forEach(pic => {
      const a = document.createElement('a');
      a.href = pic.url;
      a.dataset.pswpWidth = pic.w;
      a.dataset.pswpHeight = pic.h;
      a.className = 'gallery-item';
      
      const img = document.createElement('img');
      img.src = pic.url.replace('w=1200', 'w=400');
      img.alt = pic.alt;
      img.loading = 'lazy';
      
      a.appendChild(img);
      grid.appendChild(a);
    });
    
    console.debug('Gallery items rendered:', grid.children.length);
    
    // Inicializar PhotoSwipe después de un breve delay para asegurar que las imágenes estén en el DOM
    setTimeout(() => {
      initPhotoSwipe();
    }, 100);
  }

  // Función para obtener datos de galería desde Sanity
  async function fetchGalleryFromSanity() {
    try {
      // Reemplaza con tu endpoint real de Sanity
      // const response = await fetch('TU_SANITY_ENDPOINT_AQUI');
      // const data = await response.json();
      // return data.galleryImages || [];
      
      // Por ahora retorna null para usar fallback
      return null;
    } catch (error) {
      console.error('Error fetching from Sanity:', error);
      return null;
    }
  }

  // Función para renderizar items de galería
  function renderGalleryItems(images, container) {
    images.forEach(pic => {
      const a = document.createElement('a');
      a.href = pic.url;
      a.dataset.pswpWidth = pic.w;
      a.dataset.pswpHeight = pic.h;
      a.className = 'gallery-item';
      
      const img = document.createElement('img');
      img.src = pic.url.replace('w=1200', 'w=400');
      img.alt = pic.alt;
      img.loading = 'lazy';
      
      a.appendChild(img);
      container.appendChild(a);
    });
  }

  // Función para inicializar PhotoSwipe
  function initPhotoSwipe() {
    console.debug('Initializing PhotoSwipe...');
    
    // Esperar a que PhotoSwipe se cargue
    if (typeof PhotoSwipe === 'undefined') {
      console.debug('PhotoSwipe not loaded yet, retrying...');
      setTimeout(initPhotoSwipe, 200);
      return;
    }

    const galleryItems = document.querySelectorAll('.gallery-item');
    console.debug('Found gallery items:', galleryItems.length);
    
    if (!galleryItems.length) {
      console.debug('No gallery items found');
      return;
    }

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        console.debug('Gallery item clicked:', index);
        
        // Preparar datos para PhotoSwipe
        const items = Array.from(galleryItems).map(galleryItem => ({
          src: galleryItem.href,
          width: parseInt(galleryItem.dataset.pswpWidth) || 1200,
          height: parseInt(galleryItem.dataset.pswpHeight) || 1500,
          alt: galleryItem.querySelector('img').alt
        }));

        console.debug('PhotoSwipe items prepared:', items.length);

        // Inicializar PhotoSwipe
        const pswp = new PhotoSwipe({
          dataSource: items,
          index: index,
          bgOpacity: 0.9,
          showHideAnimationType: 'zoom',
          closeOnVerticalDrag: true,
          pinchToClose: true,
          hideAnimationDuration: 300,
          showAnimationDuration: 300
        });

        pswp.init();
        console.debug('PhotoSwipe initialized');
      });
    });
    
    console.debug('PhotoSwipe event listeners attached');
  }

  function setupTestimonials(){
    const list = q('#testimonials-list');
    if (!list || list.children.length > 0) return;
    const items = [
      { 
        nombre:'María González', 
        opinion:'Excelente servicio profesional. El esmaltado gel duró 4 semanas perfectas sin astillarse. La atención es personalizada y el ambiente muy relajante.',
        rating: 5,
        servicio: 'Esmaltado Gel Premium'
      },
      { 
        nombre:'Valentina Pérez', 
        opinion:'El nail art superó mis expectativas. Diseños únicos y creativos con una técnica impecable. Beauty Pro es mi lugar de confianza desde hace 2 años.',
        rating: 5,
        servicio: 'Nail Art Personalizado'
      },
      { 
        nombre:'Carolina Silva', 
        opinion:'El spa de manos es una experiencia única. Salí completamente renovada. La calidad de los productos se nota desde el primer momento.',
        rating: 5,
        servicio: 'Manicura Spa Luxury'
      },
      { 
        nombre:'Andrea Martínez', 
        opinion:'Tenía las uñas muy dañadas y el tratamiento IBX fue milagroso. En pocas sesiones recuperé uñas fuertes y saludables. 100% recomendado.',
        rating: 5,
        servicio: 'Tratamiento IBX'
      }
    ];
    items.forEach((t, index) => {
      const slide = document.createElement('div'); 
      slide.className='swiper-slide';
      
      const d = document.createElement('div'); 
      d.className='quote testimonial-card';
      d.setAttribute('data-aos-delay', index * 150);
      
      const stars = document.createElement('div');
      stars.className = 'testimonial-stars';
      stars.innerHTML = '★★★★★';
      
      const p = document.createElement('p'); 
      p.textContent = `"${t.opinion}"`;
      
      const meta = document.createElement('div');
      meta.className = 'testimonial-meta';
      
      const by = document.createElement('div'); 
      by.className='by'; 
      by.textContent = t.nombre;
      
      const service = document.createElement('div');
      service.className = 'testimonial-service';
      service.textContent = t.servicio;
      
      meta.append(by, service);
      d.append(stars, p, meta);
      slide.append(d);
      list.append(slide);
    });
    
    // Initialize Swiper after adding testimonials
    if (window.Swiper && list.children.length > 0) {
      setTimeout(() => {
        initTestimonialsSwiper();
      }, 100);
    }
  }

  // Initialize all components
  document.addEventListener('DOMContentLoaded', function() {
    try{
      setupServices();
      setupGallery();
      initGallerySwiper();
      setupTestimonials();
      setupStatsAnimation();
      setupGalleryLightbox();
    }catch(e){ console.warn('Brand overrides error', e); }
  });

  // Función para animar estadísticas
  function setupStatsAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    if (!statNumbers.length) return;

    const animateNumber = (element, target) => {
      const duration = 2500; // 2.5 segundos
      const start = 0;
      const increment = target / (duration / 16); // 60fps
      let current = start;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
          element.classList.add('stat-completed');
        }
        
        // Agregar variación aleatoria durante la animación
        const displayValue = current < target ? 
          Math.floor(current + (Math.random() * 2 - 1)) : 
          target;
        
        element.textContent = Math.max(0, displayValue);
      }, 16);
    };

    // Usar Intersection Observer para activar cuando sea visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
          entry.target.classList.add('animated');
          const target = parseInt(entry.target.dataset.target);
          animateNumber(entry.target, target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
  }

  // Initialize Testimonials Swiper
  function initTestimonialsSwiper() {
    if (!window.Swiper) return;
    
    const testimonialsSwiper = new Swiper('.testimonials-swiper', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-btn-next',
        prevEl: '.swiper-btn-prev',
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 50,
        }
      },
      effect: 'slide',
      speed: 600,
    });
  }

  // Make function globally available
  window.initTestimonialsSwiper = initTestimonialsSwiper;

  // Setup Gallery Lightbox con PhotoSwipe
  function setupGalleryLightbox() {
    const galleryContainer = document.querySelector('[data-pswp-gallery="galeria-principal"]');
    if (!galleryContainer) return;
    // Si existe PhotoSwipeLightbox (manejada por ux-optimized.js), evitar doble inicialización
    if (typeof window.PhotoSwipeLightbox !== 'undefined') {
      return;
    }

    // Inicializar PhotoSwipe para la galería
    galleryContainer.addEventListener('click', (e) => {
      e.preventDefault();
      
      const clickedItem = e.target.closest('a[data-pswp-width]');
      if (!clickedItem) return;

      // Solo abrir lightbox si se hace click en la slide activa (central)
      const slide = clickedItem.closest('.swiper-slide');
      if (slide && !slide.classList.contains('swiper-slide-active')) {
        // Permitir que Swiper maneje el click para centrar la tarjeta
        return;
      }

      // Recopilar todas las imágenes (visibles + ocultas)
      const visibleItems = Array.from(galleryContainer.querySelectorAll('.gallery-swiper .swiper-slide a[data-pswp-width], .gallery-grid-preview a[data-pswp-width]'));
      const hiddenItems = Array.from(galleryContainer.querySelectorAll('.gallery-hidden a[data-pswp-width]'));
      const allItems = [...visibleItems, ...hiddenItems];

      const items = allItems.map(item => ({
        src: item.href,
        width: parseInt(item.dataset.pswpWidth),
        height: parseInt(item.dataset.pswpHeight),
        caption: item.dataset.pswpCaption || ''
      }));

      const index = visibleItems.indexOf(clickedItem);
      
      if (window.PhotoSwipe) {
        const pswp = new PhotoSwipe({
          dataSource: items,
          index: index >= 0 ? index : 0,
          showHideAnimationType: 'zoom',
          bgOpacity: 0.9,
          spacing: 0.1,
          allowPanToNext: true,
          loop: true,
          closeOnVerticalDrag: true,
          pinchToClose: true,
          clickToCloseNonZoomable: true,
          wheelToZoom: true,
          initialZoomLevel: 'fit',
          secondaryZoomLevel: 1.7,
          maxZoomLevel: 3,
          zoomAnimationDuration: 300
        });
        
        pswp.init();
      }
    });
  }

  // Función global para abrir la galería desde el botón
  window.openGalleryLightbox = function() {
    const galleryContainer = document.querySelector('[data-pswp-gallery="galeria-principal"]');
    if (!galleryContainer) return;

    const visibleItems = Array.from(galleryContainer.querySelectorAll('.gallery-swiper .swiper-slide a[data-pswp-width], .gallery-grid-preview a[data-pswp-width]'));
    const hiddenItems = Array.from(galleryContainer.querySelectorAll('.gallery-hidden a[data-pswp-width]'));
    const allItems = [...visibleItems, ...hiddenItems];

    if (!allItems.length) return;

    const activeAnchor = galleryContainer.querySelector('.gallery-swiper .swiper-slide-active a[data-pswp-width]') || visibleItems[0] || allItems[0];
    const items = allItems.map(item => ({
      src: item.href,
      width: parseInt(item.dataset.pswpWidth),
      height: parseInt(item.dataset.pswpHeight),
      caption: item.dataset.pswpCaption || ''
    }));
    const startIndex = Math.max(0, visibleItems.indexOf(activeAnchor));

    if (window.PhotoSwipe) {
      const pswp = new PhotoSwipe({
        dataSource: items,
        index: isNaN(startIndex) ? 0 : startIndex,
        showHideAnimationType: 'zoom',
        bgOpacity: 0.9,
        spacing: 0.1,
        allowPanToNext: true,
        loop: true,
        closeOnVerticalDrag: true,
        pinchToClose: true,
        clickToCloseNonZoomable: true,
        wheelToZoom: true,
        initialZoomLevel: 'fit',
        secondaryZoomLevel: 1.7,
        maxZoomLevel: 3,
        zoomAnimationDuration: 300
      });
      pswp.init();
    }
  };

  // Inicializador del carrusel de galería (Swiper)
  function initGallerySwiper(){
    const el = document.querySelector('.gallery-swiper');
    if (!el) return;
    if (!window.Swiper) {
      // esperar a que cargue Swiper
      setTimeout(initGallerySwiper, 200);
      return;
    }

    new Swiper(el, {
      effect: 'creative',
      slidesPerView: 1,
      centeredSlides: true,
      centeredSlidesBounds: true,
      grabCursor: true,
      slideToClickedSlide: true,
      loop: true,
      loopAdditionalSlides: 2,
      speed: 650,
      watchSlidesProgress: true,
      creativeEffect: {
        limitProgress: 5,
        perspective: true,
        prev: {
          translate: ['-50%', 0, -200],
          rotate: [0, -12, 0],
          scale: 0.92,
          origin: 'right center',
          shadow: false
        },
        next: {
          translate: ['50%', 0, -200],
          rotate: [0, 12, 0],
          scale: 0.92,
          origin: 'left center',
          shadow: false
        }
      },
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      pagination: {
        el: '.gallery-swiper-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.gallery-swiper-next',
        prevEl: '.gallery-swiper-prev'
      }
    });
  }

  // Make gallery tabs function globally available if defined elsewhere
  if (typeof setupGalleryTabs === 'function') {
    window.setupGalleryTabs = setupGalleryTabs;
  }
})();
