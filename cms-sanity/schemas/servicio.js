export default {
  name: 'servicio',
  title: 'Servicio',
  type: 'document',
  fields: [
    {
      name: 'nombre',
      title: 'Nombre del Servicio',
      type: 'string',
      validation: Rule => Rule.required().max(50),
      description: 'Nombre corto y descriptivo del servicio'
    },
    {
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      validation: Rule => Rule.required().max(200),
      description: 'Descripción detallada del servicio (máx. 200 caracteres)'
    },
    {
      name: 'precio',
      title: 'Precio',
      type: 'number',
      validation: Rule => Rule.required().positive(),
      description: 'Precio en pesos chilenos (sin puntos ni comas)'
    },
    {
      name: 'duracion',
      title: 'Duración',
      type: 'string',
      description: 'Tiempo estimado del servicio (ej: "45 min", "1.5 hrs")'
    },
    {
      name: 'icono',
      title: 'Icono',
      type: 'string',
      options: {
        list: [
          {title: 'Diamante (Gem)', value: 'fas fa-gem'},
          {title: 'Corazón', value: 'fas fa-heart'},
          {title: 'Estrella', value: 'fas fa-star'},
          {title: 'Corona', value: 'fas fa-crown'},
          {title: 'Pincel', value: 'fas fa-paint-brush'},
          {title: 'Manos', value: 'fas fa-hands'},
          {title: 'Brillos', value: 'fas fa-sparkles'},
          {title: 'Flor', value: 'fas fa-flower'}
        ],
        layout: 'radio'
      },
      validation: Rule => Rule.required(),
      description: 'Selecciona el icono que mejor represente tu servicio'
    },
    {
      name: 'destacado',
      title: 'Servicio Destacado',
      type: 'boolean',
      description: 'Marcar si es un servicio premium o destacado'
    },
    {
      name: 'orden',
      title: 'Orden de Aparición',
      type: 'number',
      description: 'Número para ordenar los servicios (1 = primero)'
    },
    {
      name: 'whatsappText',
      title: 'Texto WhatsApp',
      type: 'string',
      description: 'Texto personalizado para el mensaje de WhatsApp de este servicio'
    }
  ],
  orderings: [
    {
      title: 'Por Orden',
      name: 'ordenAsc',
      by: [{field: 'orden', direction: 'asc'}]
    },
    {
      title: 'Por Precio',
      name: 'precioAsc',
      by: [{field: 'precio', direction: 'asc'}]
    }
  ],
  preview: {
    select: {
      title: 'nombre',
      subtitle: 'precio',
      media: 'icono'
    },
    prepare(selection) {
      const {title, subtitle} = selection
      return {
        title,
        subtitle: `$${subtitle?.toLocaleString('es-CL') || 'Sin precio'}`
      }
    }
  }
}
