# 🌟 BEAUTY PRO - GUÍA COMPLETA DEL CMS

## 📋 RESUMEN DEL SISTEMA
Tu sitio web de Beauty Pro ahora cuenta con un **sistema CMS profesional y quirúrgico** que te permite editar TODO el contenido de tu web de manera fácil e intuitiva, sin necesidad de tocar código.

### ✨ ¿QUÉ PUEDES CONTROLAR?
- ✅ **Información de tu negocio** (nombre, teléfono, redes sociales)
- ✅ **Textos de todas las secciones** (hero, sobre mí, títulos)
- ✅ **Servicios** (nombres, precios, descripciones, iconos)
- ✅ **Galería de trabajos** (imágenes, categorías, descripciones)
- ✅ **Testimonios** (opiniones, calificaciones, fotos de clientas)
- ✅ **Configuraciones SEO** (títulos, descripciones para Google)
- ✅ **Horarios de atención**
- ✅ **Promociones** y mensajes especiales

---

## 🚀 CONFIGURACIÓN INICIAL (SOLO UNA VEZ)

### Paso 1: Crear archivo de credenciales
1. En la carpeta `cms-sanity`, crear un archivo llamado `.env`
2. Copiar y pegar este contenido:
```
SANITY_STUDIO_PROJECT_ID=w0j0rtuj
SANITY_STUDIO_DATASET=production
SANITY_WRITE_TOKEN=tu_token_aqui
```
3. **IMPORTANTE**: Reemplazar `tu_token_aqui` con el token real de Sanity

### Paso 2: Instalar dependencias
1. Abrir terminal/consola en la carpeta `cms-sanity`
2. Ejecutar: `npm install`
3. Esperar a que termine la instalación

### Paso 3: Sembrar datos iniciales
1. En la misma consola, ejecutar: `npm run seed`
2. Esto creará todo el contenido de ejemplo con datos profesionales

### Paso 4: Iniciar el CMS
1. Ejecutar: `npm run dev`
2. Abrir navegador en: `http://localhost:3333`
3. ¡Ya puedes editar tu contenido!

---

## 📝 CÓMO USAR EL CMS

### 🏢 **CONFIGURACIÓN GENERAL**
Aquí controlas toda la información básica de tu negocio:

#### Marca e Identidad
- **Nombre del Negocio**: "Beauty Pro" (se muestra en el logo)
- **Eslogan**: Frase descriptiva de tu negocio
- **Logo**: Sube tu logo oficial
- **Colores de Marca**: Define tus colores principales

#### Información de Contacto
- **Teléfono Principal**: Para mostrar en el sitio
- **WhatsApp**: Número para las reservas (incluye código país +56)
- **Email**: Tu email profesional
- **Dirección**: Dirección completa de tu local

#### Redes Sociales
- **Instagram URL**: Link completo a tu Instagram
- **Usuario de Instagram**: Tu @usuario (sin @)
- **Facebook, TikTok**: Links a tus redes

#### Horarios de Atención
- **Configura cada día** de la semana
- **Marca como "Cerrado"** los días que no atiendes
- **Horarios precisos** (ej: 10:00 - 19:00)

#### Estadísticas del Negocio
- **Clientas Atendidas**: Número total
- **Diseños Realizados**: Cantidad de trabajos
- **Años de Experiencia**: Tu experiencia profesional
- **Satisfacción**: Porcentaje de satisfacción

#### SEO (Para Google)
- **Título del Sitio**: Lo que aparece en Google
- **Descripción**: Descripción para búsquedas
- **Palabras Clave**: Tags para encontrarte mejor
- **Imagen Open Graph**: Imagen para redes sociales

---

### 🏠 **PÁGINA PRINCIPAL**
Controla todos los textos de las secciones principales:

#### Sección Hero (Portada)
- **Título Principal**: "BIENVENIDA A BEAUTY PRO"
- **Subtítulo**: Descripción breve de tu especialidad
- **Texto Botón Principal**: "Reservar Cita"
- **Texto Botón Secundario**: "Ver Servicios"

#### Sección Sobre Mí
- **Título**: "EXCELENCIA Y PASIÓN"
- **Tu Nombre**: "Sofía Martínez"
- **Rol/Especialidad**: "Especialista en Nail Art Premium"
- **Descripción Personal**: Párrafos detallados sobre ti
- **Foto Profesional**: Tu mejor foto profesional

#### Títulos de Secciones
- **Título Servicios**: "NUESTROS SERVICIOS"
- **Subtítulo Servicios**: Descripción de tus servicios
- **Título Galería**: "GALERÍA DE TRABAJOS"
- **Título Testimonios**: "LO QUE DICEN NUESTRAS CLIENTAS"
- **Título Contacto**: "INFORMACIÓN DE CONTACTO"

---

### 💅 **SERVICIOS**
Gestiona todos tus servicios profesionales:

#### Para cada servicio puedes configurar:
- **Nombre**: "Esmaltado Gel Premium"
- **Descripción**: Explicación detallada del servicio
- **Precio**: En pesos chilenos (ej: 25000)
- **Duración**: Tiempo estimado (ej: "45 min")
- **Icono**: Elige de la lista predefinida
- **Destacado**: Marca si es un servicio premium
- **Orden**: Número para ordenar la aparición (1 = primero)
- **Texto WhatsApp**: Mensaje personalizado para este servicio

#### Iconos Disponibles:
- 💎 Diamante (Gem) - Para servicios premium
- ❤️ Corazón - Para servicios de cuidado
- ⭐ Estrella - Para servicios destacados
- 👑 Corona - Para servicios VIP
- 🖌️ Pincel - Para nail art
- 🤲 Manos - Para cuidado de manos
- ✨ Brillos - Para efectos especiales
- 🌸 Flor - Para servicios relajantes

---

### 🎨 **GALERÍA DE TRABAJOS**
Muestra tus mejores trabajos:

#### Para cada trabajo configura:
- **Título**: "Nail Art Floral"
- **Imagen**: Foto de alta calidad del trabajo
- **Descripción**: Detalles del trabajo realizado
- **Categoría**: Artístico, Profesional, Premium, Clásico, Moderno
- **Técnicas Utilizadas**: Selecciona múltiples (Gel, Nail Art, Acrílicas, etc.)
- **Destacado**: Marca tus mejores trabajos
- **Orden**: Para organizar la galería
- **Fecha**: Cuándo se realizó
- **Duración**: Tiempo que tomó realizarlo
- **Descripción Alt**: Para SEO y accesibilidad

#### Categorías de Trabajos:
- **Artístico**: Diseños creativos y únicos
- **Profesional**: Trabajos técnicos avanzados
- **Premium**: Servicios de lujo con elementos especiales
- **Clásico**: Técnicas tradicionales elegantes
- **Moderno**: Diseños contemporáneos

#### Técnicas Disponibles:
- Esmaltado Gel, Nail Art, Acrílicas, Diseño Francés
- Cristales, Degradados, Marmolado, Minimalista

---

### ⭐ **TESTIMONIOS**
Gestiona las opiniones de tus clientas:

#### Para cada testimonio:
- **Nombre del Cliente**: "María González"
- **Testimonio**: Opinión completa (50-300 caracteres)
- **Calificación**: 1-5 estrellas
- **Servicio Recibido**: Qué servicio le hiciste
- **Fecha**: Cuándo dejó el testimonio
- **Ubicación**: Ciudad o zona del cliente (opcional)
- **Foto del Cliente**: Con su consentimiento
- **Destacado**: Para mostrar primero
- **Orden**: Para organizar los testimonios
- **Publicado**: Para mostrar/ocultar en la web

---

## 🔧 FUNCIONES ESPECIALES

### 🚨 **Configuración de Emergencia**
- **Sitio en Mantenimiento**: Activa/desactiva modo mantenimiento
- **Mensaje de Mantenimiento**: Qué mostrar cuando está en mantenimiento
- **Mostrar Promoción**: Activa/desactiva banner de promoción
- **Texto de Promoción**: Mensaje promocional (ej: "¡20% descuento en tu primera cita!")

### 📱 **Integración Automática**
El CMS se conecta automáticamente con tu sitio web:
- **WhatsApp**: Todos los botones se actualizan con tu número
- **Redes Sociales**: Enlaces se actualizan automáticamente
- **SEO**: Google ve la información actualizada
- **Imágenes**: Se optimizan automáticamente para web
- **Estadísticas**: Contadores se actualizan en tiempo real

---

## 🎯 CONSEJOS PARA ÉXITO

### 📸 **Para Fotos**
- **Formato**: JPG o PNG, máximo 2MB por imagen
- **Tamaño recomendado**: 800px de ancho mínimo
- **Calidad**: Usa buena iluminación, fotos nítidas
- **Galería**: Muestra variedad de trabajos y técnicas

### ✍️ **Para Textos**
- **Testimonios**: Pide a clientas satisfechas que escriban reseñas
- **Servicios**: Usa palabras que buscan tus clientas
- **Descripciones**: Sé específica sobre técnicas y productos
- **SEO**: Incluye "manicura viña del mar", "nail art", etc.

### 💰 **Para Precios**
- **Transparencia**: Muestra precios claros
- **Actualización**: Mantén precios actualizados
- **Destacados**: Marca servicios más populares
- **WhatsApp**: Personaliza mensajes por servicio

### 📈 **Para Conversiones**
- **Promociones**: Actualiza ofertas regularmente
- **Horarios**: Mantén horarios actualizados
- **Contacto**: Verifica que todos los datos sean correctos
- **Testimonios**: Agrega nuevos testimonios regularmente

---

## 🆘 SOPORTE Y MANTENIMIENTO

### ✅ **Tareas Regulares** (Semanal)
- [ ] Revisar y responder mensajes del formulario
- [ ] Actualizar promociones si es necesario
- [ ] Agregar nuevos trabajos a la galería
- [ ] Verificar que horarios estén correctos

### ✅ **Tareas Mensuales**
- [ ] Agregar nuevos testimonios
- [ ] Revisar y actualizar precios
- [ ] Actualizar estadísticas del negocio
- [ ] Revisar palabras clave SEO

### 📞 **¿Necesitas Ayuda?**
Si tienes problemas:
1. **Revisa esta guía** primero
2. **Verifica tu conexión** a internet
3. **Reinicia el navegador** y vuelve a intentar
4. **Contacta soporte técnico** si persiste el problema

---

## 🏆 ¡TU SITIO ESTÁ LISTO!

Con este sistema CMS profesional, tu sitio web de Beauty Pro:
- ✅ **Se actualiza en tiempo real** cuando cambias contenido
- ✅ **Está optimizado para Google** automáticamente
- ✅ **Es completamente responsivo** en móviles
- ✅ **Tiene performance AAA+** para carga rápida
- ✅ **Integra WhatsApp** para reservas directas
- ✅ **Proyecta profesionalismo** de nivel premium

**¡Ahora puedes enfocarte en lo que haces mejor: crear uñas hermosas!** 🎨💅✨

Tu sitio web se gestiona solo, y tú tienes control total del contenido desde una interfaz simple y elegante.

---

*Creado con ❤️ para el éxito de Beauty Pro*
