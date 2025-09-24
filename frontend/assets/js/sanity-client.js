// ========== SANITY CMS CLIENT - BEAUTY PRO ==========
// Cliente quirúrgico para integrar todos los datos del CMS

class SanityClient {
  constructor() {
    this.projectId = 'w0j0rtuj'
    this.dataset = 'production'
    this.apiVersion = '2023-05-03'
    this.baseUrl = `https://${this.projectId}.api.sanity.io/v${this.apiVersion}/data/query/${this.dataset}`
    this.cdnUrl = `https://cdn.sanity.io/images/${this.projectId}/${this.dataset}`
  }

  // ========== UTILITY METHODS ==========
  async query(query) {
    try {
      const url = `${this.baseUrl}?query=${encodeURIComponent(query)}`
      const response = await fetch(url)
      const data = await response.json()
      return data.result
    } catch (error) {
      console.error('Error fetching from Sanity:', error)
      return null
    }
  }

  getImageUrl(image, width = 800, height = null) {
    if (!image?.asset?._ref) return null
    
    const ref = image.asset._ref
    const [, id, dimensions, format] = ref.match(/image-([a-f\d]+)-(\d+x\d+)-(\w+)/)
    
    let url = `${this.cdnUrl}/${id}-${dimensions}.${format}`
    
    const params = new URLSearchParams()
    if (width) params.append('w', width)
    if (height) params.append('h', height)
    if (width && height) params.append('fit', 'crop')
    params.append('auto', 'format')
    params.append('q', '85')
    
    return `${url}?${params.toString()}`
  }

  // ========== DATA FETCHING METHODS ==========

  // CONFIGURACIÓN GENERAL
  async getGeneralConfig() {
    const query = `
      *[_type == "generalConfig"][0] {
        nombreNegocio,
        tagline,
        logo,
        coloresPrimarios,
        telefono,
        numeroWhatsapp,
        emailContacto,
        direccion,
        redesSociales,
        horarios,
        estadisticas,
        seoConfig,
        configuracionEmergencia
      }
    `
    return await this.query(query)
  }

  // PÁGINA PRINCIPAL
  async getHomePage() {
    const query = `
      *[_type == "homePage"][0] {
        heroTitle,
        heroSubtitle,
        heroButtonText,
        heroSecondaryButtonText,
        aboutTitle,
        aboutName,
        aboutRole,
        aboutDescription,
        aboutImage,
        servicesTitle,
        servicesSubtitle,
        galleryTitle,
        gallerySubtitle,
        testimonialsTitle,
        testimonialsSubtitle,
        contactTitle,
        contactSubtitle
      }
    `
    return await this.query(query)
  }

  // SERVICIOS
  async getServicios() {
    const query = `
      *[_type == "servicio"] | order(orden asc) {
        _id,
        nombre,
        descripcion,
        precio,
        duracion,
        icono,
        destacado,
        orden,
        whatsappText
      }
    `
    return await this.query(query)
  }

  // TRABAJOS DE GALERÍA
  async getTrabajosGaleria() {
    const query = `
      *[_type == "trabajoGaleria"] | order(orden asc) {
        _id,
        titulo,
        imagen,
        descripcion,
        categoria,
        tecnicas,
        destacado,
        orden,
        fechaRealizacion,
        duracion,
        descripcionAlt
      }
    `
    return await this.query(query)
  }

  // TESTIMONIOS
  async getTestimonios() {
    const query = `
      *[_type == "testimonio" && publicado == true] | order(orden asc) {
        _id,
        nombreCliente,
        opinion,
        calificacion,
        servicioRecibido,
        fechaTestimonio,
        ubicacion,
        fotoCliente,
        destacado,
        orden
      }
    `
    return await this.query(query)
  }

  // ========== INITIALIZATION METHOD ==========
  async initializeWebsite() {
    try {
      console.log('🚀 Inicializando datos del CMS...')
      
      const [config, homepage, servicios, galeria, testimonios] = await Promise.all([
        this.getGeneralConfig(),
        this.getHomePage(),
        this.getServicios(),
        this.getTrabajosGaleria(),
        this.getTestimonios()
      ])

      // Renderizar contenido
      this.renderGeneralConfig(config)
      this.renderHomePage(homepage)
      this.renderServicios(servicios)
      this.renderGaleria(galeria)
      this.renderTestimonios(testimonios)

      console.log('✅ CMS inicializado correctamente')
      return { config, homepage, servicios, galeria, testimonios }
    } catch (error) {
      console.error('❌ Error inicializando CMS:', error)
      return null
    }
  }

  // ========== RENDERING METHODS ==========

  renderGeneralConfig(config) {
    if (!config) return

    // Actualizar SEO
    if (config.seoConfig?.tituloSitio) {
      document.title = config.seoConfig.tituloSitio
    }
    
    if (config.seoConfig?.descripcionSitio) {
      const metaDesc = document.querySelector('meta[name="description"]')
      if (metaDesc) metaDesc.content = config.seoConfig.descripcionSitio
    }

    // Actualizar información de contacto
    if (config.numeroWhatsapp) {
      const whatsappLinks = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]')
      whatsappLinks.forEach(link => {
        const currentHref = link.getAttribute('href')
        const message = encodeURIComponent('Hola, me gustaría agendar una cita para manicura')
        link.href = `https://wa.me/${config.numeroWhatsapp.replace(/[^0-9]/g, '')}?text=${message}`
      })
    }

    // Actualizar redes sociales
    if (config.redesSociales?.instagram) {
      const igLinks = document.querySelectorAll('a[href*="instagram"]')
      igLinks.forEach(link => link.href = config.redesSociales.instagram)
    }

    if (config.redesSociales?.instagramHandle) {
      const igHandle = document.querySelector('.contact-details p')
      if (igHandle && igHandle.textContent.includes('@')) {
        igHandle.textContent = `@${config.redesSociales.instagramHandle}`
      }
    }

    // Actualizar estadísticas
    if (config.estadisticas) {
      const stats = [
        { selector: '[data-stat="500"]', value: config.estadisticas.clientasAtendidas || 500 },
        { selector: '[data-stat="1200"]', value: config.estadisticas.disenosRealizados || 1200 },
        { selector: '[data-stat="5"]', value: config.estadisticas.anosExperiencia || 5 },
        { selector: '[data-stat="100"]', value: config.estadisticas.satisfaccionClientes || 100 }
      ]

      stats.forEach(stat => {
        const element = document.querySelector(stat.selector)
        if (element) {
          element.setAttribute('data-stat', stat.value)
          element.querySelector('.stat-number').textContent = stat.value
        }
      })
    }
  }

  renderHomePage(homepage) {
    if (!homepage) return

    // Hero section
    if (homepage.heroTitle) {
      const heroTitle = document.querySelector('.hero-title-feminine, h1')
      if (heroTitle) heroTitle.textContent = homepage.heroTitle
    }

    if (homepage.heroSubtitle) {
      const heroSubtitle = document.querySelector('.hero-subtitle-enhanced')
      if (heroSubtitle) heroSubtitle.textContent = homepage.heroSubtitle
    }

    if (homepage.heroButtonText) {
      const primaryBtn = document.querySelector('.btn-primary')
      if (primaryBtn) primaryBtn.textContent = homepage.heroButtonText
    }

    if (homepage.heroSecondaryButtonText) {
      const secondaryBtn = document.querySelector('.btn-outline')
      if (secondaryBtn) secondaryBtn.textContent = homepage.heroSecondaryButtonText
    }

    // About section
    if (homepage.aboutName) {
      const nameElement = document.querySelector('.sofia-name')
      if (nameElement) nameElement.textContent = homepage.aboutName
    }

    if (homepage.aboutRole) {
      const roleElement = document.querySelector('.about-title')
      if (roleElement) roleElement.textContent = homepage.aboutRole
    }

    // Section titles
    const titleMappings = [
      { key: 'servicesTitle', selector: '#services h2' },
      { key: 'galleryTitle', selector: '#projects h2' },
      { key: 'testimonialsTitle', selector: '.testimonials h2' },
      { key: 'contactTitle', selector: '#contact h2' }
    ]

    titleMappings.forEach(mapping => {
      if (homepage[mapping.key]) {
        const element = document.querySelector(mapping.selector)
        if (element) element.textContent = homepage[mapping.key]
      }
    })
  }

  renderServicios(servicios) {
    if (!servicios?.length) return

    const servicesGrid = document.querySelector('.services-grid')
    if (!servicesGrid) return

    servicesGrid.innerHTML = servicios.map(servicio => `
      <div class="service-item fade-in">
        <div class="service-icon">
          <i class="${servicio.icono || 'fas fa-gem'}"></i>
        </div>
        <h3>${servicio.nombre}</h3>
        <p>${servicio.descripcion}</p>
        <div class="service-price">$${servicio.precio?.toLocaleString('es-CL') || '0'}</div>
        ${servicio.duracion ? `<div class="service-duration">${servicio.duracion}</div>` : ''}
        ${servicio.destacado ? `<div class="service-badge">⭐ Destacado</div>` : ''}
      </div>
    `).join('')
  }

  renderGaleria(trabajos) {
    if (!trabajos?.length) return

    const galleryGrid = document.querySelector('.projects-grid')
    if (!galleryGrid) return

    const categoryMap = {
      'artistico': 'artistic-badge',
      'profesional': 'professional-badge', 
      'premium': 'premium-badge',
      'clasico': 'classic-badge',
      'moderno': 'modern-badge'
    }

    galleryGrid.innerHTML = trabajos.map(trabajo => {
      const imageUrl = this.getImageUrl(trabajo.imagen, 800, 1000)
      const badgeClass = categoryMap[trabajo.categoria] || 'professional-badge'
      const badgeText = trabajo.categoria?.charAt(0).toUpperCase() + trabajo.categoria?.slice(1) || 'Profesional'

      return `
        <div class="project-item fade-in">
          <img src="${imageUrl}" alt="${trabajo.descripcionAlt || trabajo.titulo}">
          <div class="project-info">
            <h4>${trabajo.titulo}</h4>
            <p>${trabajo.descripcion}</p>
            <div class="project-actions">
              <span class="project-badge ${badgeClass}">${badgeText}</span>
              <a href="${imageUrl}" class="project-view-btn" data-pswp-width="800" data-pswp-height="1000">
                <i class="fas fa-expand-alt"></i>
              </a>
            </div>
          </div>
        </div>
      `
    }).join('')
  }

  renderTestimonios(testimonios) {
    if (!testimonios?.length) return

    const testimonialsContainer = document.querySelector('.testimonials-grid, .testimonials-swiper .swiper-wrapper')
    if (!testimonialsContainer) return

    const testimonialsHTML = testimonios.map(testimonio => {
      const fotoUrl = testimonio.fotoCliente ? this.getImageUrl(testimonio.fotoCliente, 80, 80) : null
      const estrellas = '⭐'.repeat(testimonio.calificacion || 5)

      return `
        <div class="testimonial-card">
          <div class="testimonial-stars">${estrellas}</div>
          <p>"${testimonio.opinion}"</p>
          <div class="testimonial-author">
            ${fotoUrl ? `<img src="${fotoUrl}" alt="${testimonio.nombreCliente}" class="author-photo">` : ''}
            <div class="author-info">
              <strong class="by">${testimonio.nombreCliente}</strong>
              ${testimonio.servicioRecibido ? `<span class="service">${testimonio.servicioRecibido}</span>` : ''}
              ${testimonio.ubicacion ? `<span class="location">${testimonio.ubicacion}</span>` : ''}
            </div>
          </div>
        </div>
      `
    }).join('')

    if (testimonialsContainer.classList.contains('swiper-wrapper')) {
      testimonialsContainer.innerHTML = testimonios.map(t => `<div class="swiper-slide">${testimonialsHTML}</div>`).join('')
    } else {
      testimonialsContainer.innerHTML = testimonialsHTML
    }
  }
}

// ========== GLOBAL INITIALIZATION ==========
window.sanityClient = new SanityClient()

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  window.sanityClient.initializeWebsite()
})

// Exportar para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SanityClient
}
