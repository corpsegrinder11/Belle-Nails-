export default {
  name: 'trabajoGaleria',
  title: 'Trabajo en Galería',
  type: 'document',
  fields: [
    {
      name: 'titulo',
      title: 'Título del Trabajo',
      type: 'string',
      validation: Rule => Rule.required().max(60),
      description: 'Nombre descriptivo del trabajo realizado'
    },
    {
      name: 'imagen',
      title: 'Imagen',
      type: 'image',
      options: {hotspot: true},
      validation: Rule => Rule.required(),
      description: 'Foto de alta calidad del trabajo realizado'
    },
    {
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      validation: Rule => Rule.max(150),
      description: 'Descripción detallada del trabajo y técnicas utilizadas'
    },
    {
      name: 'categoria',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          {title: 'Artístico', value: 'artistico'},
          {title: 'Profesional', value: 'profesional'},
          {title: 'Premium', value: 'premium'},
          {title: 'Clásico', value: 'clasico'},
          {title: 'Moderno', value: 'moderno'}
        ],
        layout: 'radio'
      },
      validation: Rule => Rule.required(),
      description: 'Categoría que mejor describe el estilo del trabajo'
    },
    {
      name: 'tecnicas',
      title: 'Técnicas Utilizadas',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Esmaltado Gel', value: 'gel'},
          {title: 'Nail Art', value: 'nail-art'},
          {title: 'Acrílicas', value: 'acrilicas'},
          {title: 'Diseño Francés', value: 'frances'},
          {title: 'Cristales', value: 'cristales'},
          {title: 'Degradados', value: 'degradados'},
          {title: 'Marmolado', value: 'marmolado'},
          {title: 'Minimalista', value: 'minimalista'}
        ]
      },
      description: 'Selecciona las técnicas que se usaron en este trabajo'
    },
    {
      name: 'destacado',
      title: 'Trabajo Destacado',
      type: 'boolean',
      description: 'Marcar si es uno de tus mejores trabajos'
    },
    {
      name: 'orden',
      title: 'Orden en Galería',
      type: 'number',
      description: 'Número para ordenar en la galería (1 = primero)'
    },
    {
      name: 'fechaRealizacion',
      title: 'Fecha de Realización',
      type: 'date',
      description: 'Cuándo se realizó este trabajo'
    },
    {
      name: 'duracion',
      title: 'Tiempo de Realización',
      type: 'string',
      description: 'Tiempo que tomó realizar este trabajo'
    },
    {
      name: 'descripcionAlt',
      title: 'Descripción Alt (SEO)',
      type: 'string',
      validation: Rule => Rule.max(125),
      description: 'Descripción para accesibilidad y SEO (máx. 125 caracteres)'
    }
  ],
  orderings: [
    {
      title: 'Por Orden',
      name: 'ordenAsc',
      by: [{field: 'orden', direction: 'asc'}]
    },
    {
      title: 'Más Recientes',
      name: 'fechaDesc',
      by: [{field: 'fechaRealizacion', direction: 'desc'}]
    },
    {
      title: 'Destacados Primero',
      name: 'destacadosFirst',
      by: [{field: 'destacado', direction: 'desc'}, {field: 'orden', direction: 'asc'}]
    }
  ],
  preview: {
    select: {
      title: 'titulo',
      subtitle: 'categoria',
      media: 'imagen',
      destacado: 'destacado'
    },
    prepare(selection) {
      const {title, subtitle, destacado} = selection
      return {
        title: `${destacado ? '⭐ ' : ''}${title}`,
        subtitle: subtitle ? `Categoría: ${subtitle.charAt(0).toUpperCase() + subtitle.slice(1)}` : 'Sin categoría'
      }
    }
  }
}
