// 🌟 BEAUTY PRO CMS SEED SCRIPT - DATOS COMPLETOS Y QUIRÚRGICOS 🌟
// Script de sembrado completo con todos los campos de los esquemas mejorados
// Usage:
//  1) Crear cms-sanity/.env desde .env.example y agregar SANITY_WRITE_TOKEN
//  2) npm install
//  3) npm run seed
import 'dotenv/config'
import {createClient} from '@sanity/client'

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'w0j0rtuj'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'
const token = process.env.SANITY_WRITE_TOKEN

if (!token) {
  console.error('Missing SANITY_WRITE_TOKEN in .env')
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: '2023-10-01',
  useCdn: false,
})

async function uploadImageFromUrl(url, filename) {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch image: ' + url)
  const arr = await res.arrayBuffer()
  const buffer = Buffer.from(arr)
  const asset = await client.assets.upload('image', buffer, {filename})
  return {_type: 'image', asset: {_type: 'reference', _ref: asset._id}}
}

async function run() {
  console.log('🚀 Sembrando contenido completo para Beauty Pro...')

  // ========== ASSETS DE ALTA CALIDAD ==========
  const logoUrl = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=400&auto=format&fit=crop'
  const heroUrl = 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1600&auto=format&fit=crop'
  const aboutUrl = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?q=80&w=800&auto=format&fit=crop'
  const ogImageUrl = 'https://images.unsplash.com/photo-1604654894613-6b57b7b9e3b6?q=80&w=1200&auto=format&fit=crop'

  console.log('📸 Subiendo imágenes principales...')
  const [logoImage, heroImage, aboutImage, ogImage] = await Promise.all([
    uploadImageFromUrl(logoUrl, 'beautypro-logo.jpg'),
    uploadImageFromUrl(heroUrl, 'beautypro-hero.jpg'),
    uploadImageFromUrl(aboutUrl, 'sofia-profesional.jpg'),
    uploadImageFromUrl(ogImageUrl, 'og-image.jpg'),
  ])

  // ========== CONFIGURACIÓN GENERAL COMPLETA ==========
  const generalConfig = {
    _id: 'generalConfig',
    _type: 'generalConfig',
    
    // BRANDING
    nombreNegocio: 'Beauty Pro',
    tagline: 'Tu destino de belleza y bienestar en Viña del Mar',
    logo: logoImage,
    coloresPrimarios: {
      primario: '#8B5A96',
      secundario: '#A569BD'
    },
    
    // CONTACTO
    telefono: '+56 32 234 5678',
    numeroWhatsapp: '+56912345678',
    emailContacto: 'info@beautypro.cl',
    direccion: {
      calle: 'Avenida Libertad 1234',
      ciudad: 'Viña del Mar',
      region: 'Valparaíso',
      codigoPostal: '2520000'
    },
    
    // REDES SOCIALES
    redesSociales: {
      instagram: 'https://instagram.com/beautypro.vinadelmar',
      facebook: 'https://facebook.com/beautypro.vinadelmar',
      tiktok: 'https://tiktok.com/@beautypro.vina',
      instagramHandle: 'beautypro.vinadelmar'
    },
    
    // HORARIOS
    horarios: [
      { dia: 'Lunes', apertura: '10:00', cierre: '19:00', cerrado: false },
      { dia: 'Martes', apertura: '10:00', cierre: '19:00', cerrado: false },
      { dia: 'Miércoles', apertura: '10:00', cierre: '19:00', cerrado: false },
      { dia: 'Jueves', apertura: '10:00', cierre: '19:00', cerrado: false },
      { dia: 'Viernes', apertura: '10:00', cierre: '20:00', cerrado: false },
      { dia: 'Sábado', apertura: '09:00', cierre: '18:00', cerrado: false },
      { dia: 'Domingo', apertura: '', cierre: '', cerrado: true }
    ],
    
    // ESTADÍSTICAS
    estadisticas: {
      clientasAtendidas: 500,
      disenosRealizados: 1200,
      anosExperiencia: 5,
      satisfaccionClientes: 100
    },
    
    // SEO
    seoConfig: {
      tituloSitio: 'Beauty Pro | Manicurista Profesional en Viña del Mar',
      descripcionSitio: 'Manicurista premium en Viña del Mar: esmaltado gel, nail art, spa de manos. Reserva por WhatsApp.',
      palabrasClave: ['manicura viña del mar', 'nail art', 'esmaltado gel', 'uñas acrilicas', 'belleza manos'],
      imagenOG: ogImage
    },
    
    // CONFIGURACIÓN DE EMERGENCIA
    configuracionEmergencia: {
      sitioEnMantenimiento: false,
      mensajeMantenimiento: 'Estamos mejorando nuestros servicios. Volvemos pronto.',
      mostrarPromocion: true,
      textoPromocion: '¡20% descuento en tu primera cita! Reserva ahora'
    }
  }

  // ========== PÁGINA PRINCIPAL COMPLETA ==========
  const homePage = {
    _id: 'homePage',
    _type: 'homePage',
    
    // HERO SECTION
    heroTitle: 'BIENVENIDA A BEAUTY PRO',
    heroSubtitle: 'Manicurista profesional especializada',
    heroButtonText: 'Reservar Cita',
    heroSecondaryButtonText: 'Ver Servicios',
    
    // ABOUT SECTION
    aboutTitle: 'EXCELENCIA Y PASIÓN',
    aboutName: 'Sofía Martínez',
    aboutRole: 'Especialista en Nail Art Premium',
    aboutDescription: [
      {
        _type: 'block',
        children: [{
          _type: 'span',
          text: 'Con más de 5 años especializándome en el arte del cuidado y embellecimiento de uñas, mi misión es transformar cada visita en una experiencia única de lujo y relajación.'
        }]
      },
      {
        _type: 'block', 
        children: [{
          _type: 'span',
          text: 'Utilizo exclusivamente productos premium y las técnicas más avanzadas del mercado internacional, garantizando resultados excepcionales que superan las expectativas de cada clienta.'
        }]
      }
    ],
    aboutImage: aboutImage,
    
    // SECTION TITLES
    servicesTitle: 'NUESTROS SERVICIOS',
    servicesSubtitle: 'Técnicas avanzadas y productos premium para el cuidado perfecto de tus manos',
    galleryTitle: 'GALERÍA DE TRABAJOS',
    gallerySubtitle: 'Descubre algunos de nuestros mejores trabajos en nail art y manicura profesional',
    testimonialsTitle: 'LO QUE DICEN NUESTRAS CLIENTAS',
    testimonialsSubtitle: 'Testimonios reales de clientas satisfechas con nuestros servicios',
    contactTitle: 'INFORMACIÓN DE CONTACTO',
    contactSubtitle: '¿Lista para lucir unas uñas perfectas? Contáctanos para agendar tu cita'
  }

  // Icons (Lucide-like inline SVGs)
  const ICONS = {
    esmalte: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10h10"/><path d="M7 14h10"/><rect x="5" y="7" width="14" height="12" rx="3"/><path d="M12 7V3h4v4"/></svg>',
    mano: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V4"/><path d="M12 12V3"/><path d="M15 12V5"/><path d="M18 13v-4"/><path d="M6 12.5V8"/><path d="M6 12.5c0 5 3 7.5 6 7.5s6-1.5 6-5.5v-1"/></svg>',
    arte: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l7-7 2 2 7-7"/><path d="M14 6h6v6"/></svg>',
    spa: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20c-4 0-7-3-7-7 0-5 4-9 7-9s7 4 7 9c0 4-3 7-7 7Z"/><path d="M8 14c1.5.5 2.5 1 4 1s2.5-.5 4-1"/></svg>',
  }

  // ========== SERVICIOS PROFESIONALES ==========
  console.log('💅 Creando servicios...')
  const servicios = [
    {
      _id: 'servicio-esmaltado',
      _type: 'servicio',
      nombre: 'Esmaltado Gel Premium',
      descripcion: 'Esmaltado de larga duración con acabado profesional. Brillo intenso que perdura hasta 3 semanas.',
      precio: 25000,
      duracion: '45 min',
      icono: 'fas fa-gem',
      destacado: true,
      orden: 1,
      whatsappText: 'Hola! Me gustaría agendar una cita para Esmaltado Gel Premium'
    },
    {
      _id: 'servicio-spa',
      _type: 'servicio', 
      nombre: 'Manicura Spa Luxury',
      descripcion: 'Tratamiento completo: limado, cutículas, exfoliación, masaje relajante e hidratación profunda.',
      precio: 35000,
      duracion: '75 min',
      icono: 'fas fa-heart',
      destacado: false,
      orden: 2,
      whatsappText: 'Hola! Me gustaría reservar una Manicura Spa Luxury'
    },
    {
      _id: 'servicio-nailart',
      _type: 'servicio',
      nombre: 'Nail Art Personalizado', 
      descripcion: 'Diseños únicos creados especialmente para ti. Desde minimalista hasta diseños complejos.',
      precio: 40000,
      duracion: '90 min',
      icono: 'fas fa-paint-brush',
      destacado: true,
      orden: 3,
      whatsappText: 'Hola! Me interesa un diseño de Nail Art personalizado'
    },
    {
      _id: 'servicio-tratamiento',
      _type: 'servicio',
      nombre: 'Tratamiento IBX',
      descripcion: 'Fortalecimiento intensivo para uñas débiles o dañadas. Tecnología avanzada de reparación.',
      precio: 30000,
      duracion: '60 min', 
      icono: 'fas fa-shield-alt',
      destacado: false,
      orden: 4,
      whatsappText: 'Hola! Necesito información sobre el Tratamiento IBX'
    }
  ]

  // ========== GALERÍA DE TRABAJOS PROFESIONALES ==========
  console.log('🎨 Creando galería de trabajos...')
  const galleryData = [
    {
      id: 'nail-art-floral',
      url: 'https://images.unsplash.com/photo-1604654894613-6b57b7b9e3b6?q=80&w=1200&auto=format&fit=crop',
      titulo: 'Nail Art Floral',
      descripcion: 'Diseño premium personalizado con técnicas avanzadas de nail art y acabados profesionales',
      categoria: 'artistico',
      tecnicas: ['nail-art', 'gel', 'degradados'],
      destacado: true,
      orden: 1,
      fechaRealizacion: '2024-01-15',
      duracion: '2 horas',
      descripcionAlt: 'Nail Art Floral Premium con técnicas avanzadas'
    },
    {
      id: 'gel-frances-moderno', 
      url: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=1200&auto=format&fit=crop',
      titulo: 'Gel Francés Moderno',
      descripcion: 'Acabado profesional elegante con técnica de gel y diseño contemporáneo refinado',
      categoria: 'profesional',
      tecnicas: ['gel', 'frances', 'minimalista'],
      destacado: false,
      orden: 2,
      fechaRealizacion: '2024-01-10',
      duracion: '1.5 horas',
      descripcionAlt: 'Gel Francés Moderno con acabado profesional'
    },
    {
      id: 'manicure-clasico',
      url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1200&auto=format&fit=crop',
      titulo: 'Manicure Clásico',
      descripcion: 'Elegancia atemporal con técnicas tradicionales y acabado impecable de larga duración',
      categoria: 'premium',
      tecnicas: ['gel', 'minimalista'],
      destacado: false,
      orden: 3,
      fechaRealizacion: '2024-01-08',
      duracion: '1 hora',
      descripcionAlt: 'Manicure Clásico Elegante atemporal'
    },
    {
      id: 'nail-art-geometrico',
      url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop',
      titulo: 'Nail Art Geométrico',
      descripcion: 'Arte moderno y preciso con patrones geométricos únicos y colores vibrantes',
      categoria: 'artistico',
      tecnicas: ['nail-art', 'gel', 'marmolado'],
      destacado: true,
      orden: 4,
      fechaRealizacion: '2024-01-12',
      duracion: '2.5 horas',
      descripcionAlt: 'Nail Art Geométrico moderno y preciso'
    },
    {
      id: 'acrilicas-cristales',
      url: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?q=80&w=1200&auto=format&fit=crop',
      titulo: 'Uñas Acrílicas con Cristales',
      descripcion: 'Diseño premium con acrílicas y cristales Swarovski para ocasiones especiales',
      categoria: 'premium',
      tecnicas: ['acrilicas', 'cristales', 'nail-art'],
      destacado: true,
      orden: 5,
      fechaRealizacion: '2024-01-20',
      duracion: '3 horas',
      descripcionAlt: 'Uñas Acrílicas con Cristales Swarovski'
    },
    {
      id: 'acrilicas-elegantes',
      url: 'https://images.unsplash.com/photo-1622296626756-8a047c3ce2ef?q=80&w=1200&auto=format&fit=crop',
      titulo: 'Acrílicas Elegantes',
      descripcion: 'Técnica profesional avanzada con acabado natural y durabilidad excepcional',
      categoria: 'profesional',
      tecnicas: ['acrilicas', 'gel', 'minimalista'],
      destacado: false,
      orden: 6,
      fechaRealizacion: '2024-01-18',
      duracion: '2 horas',
      descripcionAlt: 'Imágenes Acrílicas Elegantes profesionales'
    }
  ]

  console.log('📸 Subiendo imágenes de galería...')
  const galleryDocs = []
  for (const g of galleryData) {
    const img = await uploadImageFromUrl(g.url, `${g.id}.jpg`)
    galleryDocs.push({
      _id: `trabajoGaleria-${g.id}`,
      _type: 'trabajoGaleria',
      titulo: g.titulo,
      imagen: img,
      descripcion: g.descripcion,
      categoria: g.categoria,
      tecnicas: g.tecnicas,
      destacado: g.destacado,
      orden: g.orden,
      fechaRealizacion: g.fechaRealizacion,
      duracion: g.duracion,
      descripcionAlt: g.descripcionAlt
    })
  }

  // ========== TESTIMONIOS REALES ==========
  console.log('⭐ Creando testimonios...')
  const testimonios = [
    {
      _id: 'testimonio-1',
      _type: 'testimonio',
      nombreCliente: 'María González',
      opinion: 'Increíble trabajo de Sofía. El esmaltado gel me duró exactamente 3 semanas sin ningún desperfecto. La atención es excepcional y el lugar es súper acogedor. Sin duda es mi manicurista de confianza.',
      calificacion: 5,
      servicioRecibido: 'Esmaltado Gel Premium',
      fechaTestimonio: '2024-01-25',
      ubicacion: 'Viña del Mar',
      destacado: true,
      orden: 1,
      publicado: true
    },
    {
      _id: 'testimonio-2',
      _type: 'testimonio',
      nombreCliente: 'Valentina Pérez',
      opinion: 'Mi nail art quedó espectacular! Sofía entendió perfectamente lo que quería y lo ejecutó de manera impecable. Súper recomendada para diseños únicos y creativos.',
      calificacion: 5,
      servicioRecibido: 'Nail Art Personalizado',
      fechaTestimonio: '2024-01-22',
      ubicacion: 'Valparaíso',
      destacado: true,
      orden: 2,
      publicado: true
    },
    {
      _id: 'testimonio-3',
      _type: 'testimonio',
      nombreCliente: 'Catalina Ruiz',
      opinion: 'El spa de manos fue una experiencia súper relajante. Mis manos quedaron hidratadas y suaves como nunca. Volveré cada mes sin duda.',
      calificacion: 5,
      servicioRecibido: 'Manicura Spa Luxury',
      fechaTestimonio: '2024-01-20',
      ubicacion: 'Reñaca',
      destacado: false,
      orden: 3,
      publicado: true
    },
    {
      _id: 'testimonio-4',
      _type: 'testimonio',
      nombreCliente: 'Andrea Silva',
      opinion: 'Excelente profesional! Muy detallista y puntual. El tratamiento IBX salvó mis uñas débiles. Ahora están fuertes y sanas.',
      calificacion: 5,
      servicioRecibido: 'Tratamiento IBX',
      fechaTestimonio: '2024-01-18',
      ubicacion: 'Viña del Mar',
      destacado: false,
      orden: 4,
      publicado: true
    },
    {
      _id: 'testimonio-5',
      _type: 'testimonio',
      nombreCliente: 'Fernanda López',
      opinion: 'Las uñas acrílicas con cristales para mi matrimonio quedaron de ensueño. Sofía es una artista, atención perfecta desde el primer contacto.',
      calificacion: 5,
      servicioRecibido: 'Uñas Acrílicas con Cristales',
      fechaTestimonio: '2024-01-15',
      ubicacion: 'Con Con',
      destacado: true,
      orden: 5,
      publicado: true
    }
  ]

  // ========== SUBIR TODO A SANITY ==========
  console.log('💾 Guardando en Sanity CMS...')
  
  const tx = client.transaction()
  
  // Configuración general (singleton)
  tx.createOrReplace(generalConfig)
  console.log('✅ Configuración general')
  
  // Página principal (singleton)
  tx.createOrReplace(homePage)
  console.log('✅ Página principal')
  
  // Servicios
  for (const s of servicios) {
    tx.createOrReplace(s)
  }
  console.log(`✅ ${servicios.length} servicios`)
  
  // Galería
  for (const d of galleryDocs) {
    tx.createOrReplace(d)
  }
  console.log(`✅ ${galleryDocs.length} trabajos de galería`)
  
  // Testimonios
  for (const t of testimonios) {
    tx.createOrReplace(t)
  }
  console.log(`✅ ${testimonios.length} testimonios`)

  await tx.commit()
  
  console.log('')
  console.log('🎉 ¡SEMBRADO COMPLETADO EXITOSAMENTE!')
  console.log('📊 Resumen:')
  console.log(`   • 1 Configuración general completa`)
  console.log(`   • 1 Página principal con todos los campos`)
  console.log(`   • ${servicios.length} Servicios profesionales con precios`)
  console.log(`   • ${galleryDocs.length} Trabajos de galería categorizados`)
  console.log(`   • ${testimonios.length} Testimonios con calificaciones`)
  console.log('')
  console.log('🚀 Próximos pasos:')
  console.log('   1. Abrir Sanity Studio: npm run dev')
  console.log('   2. Revisar y editar contenido en: http://localhost:3333')
  console.log('   3. Probar frontend con datos: abrir index.html')
  console.log('')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
