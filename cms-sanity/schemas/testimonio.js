export default {
  name: 'testimonio',
  title: 'Testimonio',
  type: 'document',
  fields: [
    {
      name: 'nombreCliente',
      title: 'Nombre del Cliente',
      type: 'string',
      validation: Rule => Rule.required().max(50),
      description: 'Nombre completo o solo nombre de pila'
    },
    {
      name: 'opinion',
      title: 'Testimonio',
      type: 'text',
      validation: Rule => Rule.required().min(50).max(300),
      description: 'Opinión detallada del cliente sobre tu servicio (50-300 caracteres)'
    },
    {
      name: 'calificacion',
      title: 'Calificación',
      type: 'number',
      validation: Rule => Rule.required().min(1).max(5),
      options: {
        list: [
          {title: '⭐ (1 estrella)', value: 1},
          {title: '⭐⭐ (2 estrellas)', value: 2},
          {title: '⭐⭐⭐ (3 estrellas)', value: 3},
          {title: '⭐⭐⭐⭐ (4 estrellas)', value: 4},
          {title: '⭐⭐⭐⭐⭐ (5 estrellas)', value: 5}
        ],
        layout: 'radio'
      },
      description: 'Calificación en estrellas (1-5)'
    },
    {
      name: 'servicioRecibido',
      title: 'Servicio Recibido',
      type: 'string',
      description: 'Qué servicio recibió esta cliente'
    },
    {
      name: 'fechaTestimonio',
      title: 'Fecha del Testimonio',
      type: 'date',
      description: 'Cuándo la cliente dejó este testimonio'
    },
    {
      name: 'ubicacion',
      title: 'Ubicación del Cliente',
      type: 'string',
      description: 'Ciudad o zona del cliente (opcional)'
    },
    {
      name: 'fotoCliente',
      title: 'Foto del Cliente',
      type: 'image',
      options: {hotspot: true},
      description: 'Foto del cliente (opcional, con su consentimiento)'
    },
    {
      name: 'destacado',
      title: 'Testimonio Destacado',
      type: 'boolean',
      description: 'Marcar si es uno de los mejores testimonios'
    },
    {
      name: 'orden',
      title: 'Orden de Aparición',
      type: 'number',
      description: 'Número para ordenar los testimonios (1 = primero)'
    },
    {
      name: 'publicado',
      title: 'Publicado',
      type: 'boolean',
      initialValue: true,
      description: 'Mostrar este testimonio en la web'
    }
  ],
  orderings: [
    {
      title: 'Por Orden',
      name: 'ordenAsc',
      by: [{field: 'orden', direction: 'asc'}]
    },
    {
      title: 'Por Calificación',
      name: 'calificacionDesc',
      by: [{field: 'calificacion', direction: 'desc'}]
    },
    {
      title: 'Más Recientes',
      name: 'fechaDesc',
      by: [{field: 'fechaTestimonio', direction: 'desc'}]
    }
  ],
  preview: {
    select: {
      title: 'nombreCliente',
      subtitle: 'calificacion',
      media: 'fotoCliente',
      destacado: 'destacado',
      publicado: 'publicado'
    },
    prepare(selection) {
      const {title, subtitle, destacado, publicado} = selection
      const estrellas = subtitle ? '⭐'.repeat(subtitle) : 'Sin calificación'
      const estado = !publicado ? ' (OCULTO)' : ''
      
      return {
        title: `${destacado ? '🏆 ' : ''}${title}${estado}`,
        subtitle: estrellas
      }
    }
  }
}
