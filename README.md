# 💅 Belle Nails Studio - Sitio Web Profesional para Manicurista

[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

Sitio web profesional para **Belle Nails Studio**, una manicurista especializada en Viña del Mar, Chile. Diseño premium con estética moderna y funcionalidades optimizadas.

## ✨ Características Principales

### 🎨 **Diseño RAVEN Premium**
- **Paleta Morada Profesional**: #8B5A96 optimizada para público femenino
- **Glassmorphism Effects**: Efectos modernos con backdrop-filter
- **Tipografía OpenSans**: Elegante y legible
- **Responsive Design**: Mobile-first con breakpoints optimizados

### 🚀 **Funcionalidades**
- ✅ **Header Sticky Inteligente**: Se oculta/muestra dinámicamente
- ✅ **Hero Full-Screen**: Imagen de fondo con overlay y CTA
- ✅ **Galería de Trabajos**: 6 trabajos destacados sin lightbox
- ✅ **Sección de Testimonios**: Incluye avatar de la fundadora
- ✅ **Formulario de Contacto**: Validación en tiempo real
- ✅ **WhatsApp FAB**: Botón flotante con animación pulse
- ✅ **Animaciones Scroll**: IntersectionObserver para revelado progresivo

### 📱 **Servicios Destacados**
1. **Esmaltado Gel Premium** - $25.000
2. **Manicura Spa Luxury** - $30.000  
3. **Nail Art Personalizado** - $35.000
4. **Tratamiento IBX** - $40.000
5. **Manicura Francesa** - $22.000
6. **Cuidado de Cutículas** - $18.000

## 🛠️ Tecnologías

- **HTML5 Semántico**
- **CSS3 con Variables Personalizadas**
- **JavaScript Vanilla ES6+**
- **Font Awesome 6.0**
- **Google Fonts (OpenSans)**
- **Intersection Observer API**
- **CSS Grid & Flexbox**

## 📁 Estructura del Proyecto

```
beauty-pro-manicurista/
├── index.html              # Página principal (raíz para Vercel)
├── frontend/               # Archivos del frontend
│   ├── assets/
│   │   ├── css/
│   │   │   └── raven-style.css
│   │   ├── js/
│   │   │   ├── raven-script.js
│   │   │   ├── sanity-client.js
│   │   │   └── ux-optimized.js
│   │   └── images/
│   │       └── recursos/    # Imágenes locales
│   └── index.html          # Versión frontend
├── cms-sanity/             # CMS Sanity (opcional)
├── vercel.json             # Configuración Vercel
├── package.json            # Metadatos del proyecto
└── README.md               # Documentación
```

## 🚀 Despliegue en Vercel

### Paso 1: Preparar el repositorio
```bash
# Inicializar Git (si no está inicializado)
git init

# Agregar todos los archivos
git add .

# Commit inicial
git commit -m "🎉 Deploy: Beauty Pro website v1.0

✨ Features:
- Sitio web completo para manicurista profesional
- Diseño RAVEN con paleta morada premium
- Galería de trabajos con imágenes locales
- Sección de testimonios con avatar de fundadora
- Formulario de contacto funcional
- WhatsApp integration
- Responsive design optimizado
- Animaciones y efectos premium

🛠️ Tech Stack:
- HTML5, CSS3, JavaScript ES6+
- Font Awesome, Google Fonts
- Intersection Observer API
- CSS Grid & Flexbox

📱 Sections:
- Hero con imagen de fondo
- 6 servicios profesionales con precios
- Galería de 6 trabajos destacados
- Sobre nosotros con estadísticas
- Testimonios con avatar circular
- Formulario de contacto
- Footer premium con redes sociales"

# Conectar con GitHub (reemplaza con tu repositorio)
git remote add origin https://github.com/tu-usuario/beauty-pro-manicurista.git
git push -u origin main
```

### Paso 2: Desplegar en Vercel
1. **Ir a [vercel.com](https://vercel.com)** y hacer login
2. **Importar proyecto** desde GitHub
3. **Seleccionar repositorio** `beauty-pro-manicurista`
4. **Configuración automática** (Vercel detecta el HTML estático)
5. **Deploy** - ¡Listo en 30 segundos!

### ⚙️ Configuración Vercel

El archivo `vercel.json` está optimizado para:
- ✅ URLs limpias sin .html
- ✅ Cache de assets estáticos
- ✅ Redirecciones automáticas
- ✅ Headers de performance

## 🎯 SEO y Performance

### Meta Tags Optimizados
```html
<meta name="description" content="Beauty Pro • Manicurista premium en Viña del Mar: esmaltado gel, nail art, spa de manos. Reserva por WhatsApp." />
<meta property="og:title" content="Beauty Pro | Manicurista Profesional" />
<meta property="og:description" content="Manicurista premium: esmaltado gel, nail art personalizado y spa de manos." />
```

### Performance Features
- ✅ **Lazy Loading** de imágenes
- ✅ **Passive Event Listeners**
- ✅ **RequestAnimationFrame** para animaciones
- ✅ **CSS Variables** para consistencia
- ✅ **Throttled Scroll Events**

## 📞 Información de Contacto

- **📍 Ubicación**: Viña del Mar, Chile
- **📱 WhatsApp**: +56 9 1234 5678
- **📧 Email**: info@beautypro.cl
- **📸 Instagram**: @beautypro.vinadelmar

## 👩‍💼 Sobre Beauty Pro

**Sofía Martínez** - Fundadora & Nail Artist  
Con más de 5 años de experiencia especializándose en el arte del cuidado y embellecimiento de uñas. Utiliza productos premium y técnicas avanzadas del mercado internacional.

### 📊 Estadísticas
- 300+ Clientas Satisfechas
- 500+ Diseños Creados  
- 100% Satisfacción Garantizada
- 98% Recomendaciones

## 🤝 Contribuir

Este proyecto fue desarrollado para Beauty Pro. Para sugerencias o mejoras:

1. Fork el proyecto
2. Crear branch feature (`git checkout -b feature/mejora`)
3. Commit cambios (`git commit -m 'Add: nueva funcionalidad'`)
4. Push al branch (`git push origin feature/mejora`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

---

**Desarrollado con ❤️ para Beauty Pro**  
*Sitio web profesional by Kurfurst Dev*

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/tu-usuario/beauty-pro-manicurista)
