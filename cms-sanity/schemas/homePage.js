export default {
  name: 'homePage',
  title: 'Página Principal',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Sección Hero'},
    {name: 'about', title: 'Sobre Mí'},
    {name: 'services', title: 'Servicios'},
    {name: 'gallery', title: 'Galería'},
    {name: 'testimonials', title: 'Testimonios'},
    {name: 'contact', title: 'Contacto'}
  ],
  fields: [
    // HERO SECTION
    {
      name: 'heroTitle',
      title: 'Título Principal Hero',
      type: 'string',
      description: 'Título principal que aparece en la sección hero',
      group: 'hero',
      validation: Rule => Rule.required()
    },
    {
      name: 'heroSubtitle',
      title: 'Subtítulo Hero',
      type: 'string',
      description: 'Subtítulo descriptivo debajo del título principal',
      group: 'hero'
    },
    {
      name: 'heroButtonText',
      title: 'Texto Botón Principal',
      type: 'string',
      description: 'Texto del botón de llamada a la acción',
      group: 'hero'
    },
    {
      name: 'heroSecondaryButtonText',
      title: 'Texto Botón Secundario',
      type: 'string',
      description: 'Texto del botón secundario',
      group: 'hero'
    },
    
    // ABOUT SECTION
    {
      name: 'aboutTitle',
      title: 'Título Sobre Mí',
      type: 'string',
      group: 'about'
    },
    {
      name: 'aboutName',
      title: 'Nombre Profesional',
      type: 'string',
      description: 'Tu nombre como aparece en la sección sobre mí',
      group: 'about'
    },
    {
      name: 'aboutRole',
      title: 'Rol/Especialidad',
      type: 'string',
      description: 'Tu especialidad profesional',
      group: 'about'
    },
    {
      name: 'aboutDescription',
      title: 'Descripción Personal',
      type: 'array',
      of: [{type: 'block'}],
      description: 'Descripción detallada sobre ti y tu experiencia',
      group: 'about'
    },
    {
      name: 'aboutImage',
      title: 'Foto Profesional',
      type: 'image',
      options: {hotspot: true},
      group: 'about'
    },
    
    // SERVICES SECTION
    {
      name: 'servicesTitle',
      title: 'Título Servicios',
      type: 'string',
      group: 'services'
    },
    {
      name: 'servicesSubtitle',
      title: 'Subtítulo Servicios',
      type: 'text',
      group: 'services'
    },
    
    // GALLERY SECTION
    {
      name: 'galleryTitle',
      title: 'Título Galería',
      type: 'string',
      group: 'gallery'
    },
    {
      name: 'gallerySubtitle',
      title: 'Subtítulo Galería',
      type: 'text',
      group: 'gallery'
    },
    
    // TESTIMONIALS SECTION
    {
      name: 'testimonialsTitle',
      title: 'Título Testimonios',
      type: 'string',
      group: 'testimonials'
    },
    {
      name: 'testimonialsSubtitle',
      title: 'Subtítulo Testimonios',
      type: 'text',
      group: 'testimonials'
    },
    
    // CONTACT SECTION
    {
      name: 'contactTitle',
      title: 'Título Contacto',
      type: 'string',
      group: 'contact'
    },
    {
      name: 'contactSubtitle',
      title: 'Subtítulo Contacto',
      type: 'text',
      group: 'contact'
    }
  ],
  preview: {
    prepare() {
      return {
        title: 'Página Principal',
        subtitle: 'Configuración de contenido principal'
      }
    }
  }
}
