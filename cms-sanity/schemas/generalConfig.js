export default {
  name: 'generalConfig',
  title: 'Configuración General',
  type: 'document',
  groups: [
    {name: 'branding', title: 'Marca e Identidad'},
    {name: 'contact', title: 'Información de Contacto'},
    {name: 'social', title: 'Redes Sociales'},
    {name: 'business', title: 'Información del Negocio'},
    {name: 'seo', title: 'SEO y Metadatos'}
  ],
  fields: [
    // BRANDING
    {
      name: 'nombreNegocio',
      title: 'Nombre del Negocio',
      type: 'string',
      validation: Rule => Rule.required(),
      group: 'branding',
      description: 'Nombre principal de tu negocio (ej: Beauty Pro)'
    },
    {
      name: 'tagline',
      title: 'Eslogan/Tagline',
      type: 'string',
      group: 'branding',
      description: 'Frase que describe tu negocio brevemente'
    },
    {
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {hotspot: true},
      group: 'branding',
      description: 'Logo principal de tu negocio (formato PNG o SVG recomendado)'
    },
    {
      name: 'coloresPrimarios',
      title: 'Colores de Marca',
      type: 'object',
      group: 'branding',
      fields: [
        {name: 'primario', title: 'Color Primario', type: 'string', description: 'Color principal (ej: #8B5A96)'},
        {name: 'secundario', title: 'Color Secundario', type: 'string', description: 'Color de apoyo'}
      ]
    },
    
    // CONTACT INFO
    {
      name: 'telefono',
      title: 'Teléfono Principal',
      type: 'string',
      group: 'contact',
      description: 'Número de teléfono para mostrar'
    },
    {
      name: 'numeroWhatsapp',
      title: 'Número de WhatsApp',
      type: 'string',
      validation: Rule => Rule.required(),
      group: 'contact',
      description: 'Incluye el código de país. Ej: +56912345678'
    },
    {
      name: 'emailContacto',
      title: 'Email de Contacto',
      type: 'string',
      validation: Rule => Rule.email().warning('Debe ser un email válido'),
      group: 'contact'
    },
    {
      name: 'direccion',
      title: 'Dirección',
      type: 'object',
      group: 'contact',
      fields: [
        {name: 'calle', title: 'Calle y Número', type: 'string'},
        {name: 'ciudad', title: 'Ciudad', type: 'string'},
        {name: 'region', title: 'Región/Estado', type: 'string'},
        {name: 'codigoPostal', title: 'Código Postal', type: 'string'}
      ]
    },
    
    // SOCIAL MEDIA
    {
      name: 'redesSociales',
      title: 'Redes Sociales',
      type: 'object',
      group: 'social',
      fields: [
        {name: 'instagram', title: 'Instagram URL', type: 'url'},
        {name: 'facebook', title: 'Facebook URL', type: 'url'},
        {name: 'tiktok', title: 'TikTok URL', type: 'url'},
        {name: 'youtube', title: 'YouTube URL', type: 'url'},
        {name: 'instagramHandle', title: 'Usuario de Instagram', type: 'string', description: 'Sin @ (ej: beautypro.vinadelmar)'}
      ]
    },
    
    // BUSINESS INFO
    {
      name: 'horarios',
      title: 'Horarios de Atención',
      type: 'array',
      group: 'business',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'dia', title: 'Día', type: 'string'},
            {name: 'apertura', title: 'Hora Apertura', type: 'string'},
            {name: 'cierre', title: 'Hora Cierre', type: 'string'},
            {name: 'cerrado', title: 'Cerrado', type: 'boolean'}
          ]
        }
      ]
    },
    {
      name: 'estadisticas',
      title: 'Estadísticas del Negocio',
      type: 'object',
      group: 'business',
      fields: [
        {name: 'clientasAtendidas', title: 'Clientas Atendidas', type: 'number'},
        {name: 'disenosRealizados', title: 'Diseños Realizados', type: 'number'},
        {name: 'anosExperiencia', title: 'Años de Experiencia', type: 'number'},
        {name: 'satisfaccionClientes', title: 'Satisfacción (%)', type: 'number'}
      ]
    },
    
    // SEO
    {
      name: 'seoConfig',
      title: 'Configuración SEO',
      type: 'object',
      group: 'seo',
      fields: [
        {name: 'tituloSitio', title: 'Título del Sitio', type: 'string', description: 'Para la etiqueta <title>'},
        {name: 'descripcionSitio', title: 'Descripción del Sitio', type: 'text', description: 'Meta description'},
        {name: 'palabrasClave', title: 'Palabras Clave', type: 'array', of: [{type: 'string'}]},
        {name: 'imagenOG', title: 'Imagen Open Graph', type: 'image', description: 'Para compartir en redes sociales'}
      ]
    },
    
    // EMERGENCY INFO
    {
      name: 'configuracionEmergencia',
      title: 'Configuración de Emergencia',
      type: 'object',
      group: 'business',
      fields: [
        {name: 'sitioEnMantenimiento', title: 'Sitio en Mantenimiento', type: 'boolean'},
        {name: 'mensajeMantenimiento', title: 'Mensaje de Mantenimiento', type: 'text'},
        {name: 'mostrarPromocion', title: 'Mostrar Promoción', type: 'boolean'},
        {name: 'textoPromocion', title: 'Texto de Promoción', type: 'string'}
      ]
    }
  ],
  preview: {
    select: {
      title: 'nombreNegocio',
      subtitle: 'tagline'
    },
    prepare(selection) {
      const {title, subtitle} = selection
      return {
        title: title || 'Configuración General',
        subtitle: subtitle || 'Configuración del sitio web'
      }
    }
  }
}
