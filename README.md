# 🌟 Beauty Pro - Premium Manicure Website

Sitio web profesional con CMS para manicurista especializada en nail art y tratamientos premium.

## 🚀 Tecnologías

### Frontend
- **HTML5 Semántico** - Estructura accesible y SEO optimizada
- **CSS3 Avanzado** - Glassmorphism, animaciones, responsive design
- **JavaScript ES6+** - Vanilla JS modular y optimizado
- **Sanity Client** - Integración con CMS para contenido dinámico

### CMS (Content Management System)
- **Sanity Studio** - CMS headless profesional
- **Esquemas Personalizados** - Servicios, galería, testimonios, configuración
- **React 18** - Interface moderna del CMS
- **Real-time Preview** - Vista previa en tiempo real

## 📦 Estructura del Proyecto

```
beauty-pro/
├── frontend/              # Sitio web estático
│   ├── assets/
│   │   ├── css/           # Estilos optimizados
│   │   ├── js/            # JavaScript modular
│   │   └── images/        # Imágenes optimizadas
│   ├── index.html         # Página principal
│   └── package.json       # Dependencias frontend
│
├── cms-sanity/            # Sistema de gestión de contenido
│   ├── schemas/           # Esquemas de datos
│   │   ├── generalConfig.js
│   │   ├── homePage.js
│   │   ├── servicio.js
│   │   ├── trabajoGaleria.js
│   │   └── testimonio.js
│   ├── seed.js           # Datos de ejemplo
│   ├── sanity.config.js  # Configuración del CMS
│   └── package.json      # Dependencias CMS
│
├── .gitignore
├── vercel.json           # Configuración de deployment
└── package.json          # Scripts del monorepo
```

## 🛠️ Instalación y Desarrollo

### Prerrequisitos
- Node.js >= 18.0.0
- npm >= 9.0.0

### 1. Clonar e instalar dependencias
```bash
git clone https://github.com/tu-usuario/beauty-pro.git
cd beauty-pro
npm run install:all
```

### 2. Configurar variables de entorno
```bash
# En cms-sanity/
cp .env.example .env
# Editar .env con las credenciales de Sanity
```

### 3. Sembrar datos iniciales
```bash
npm run seed
```

### 4. Iniciar desarrollo
```bash
# Ambos proyectos simultáneamente
npm run dev

# O individualmente:
npm run dev:frontend  # Puerto 5500
npm run dev:cms      # Puerto 3333
```

## 🎨 Características Premium

### ✨ Frontend
- **Glassmorphism Auténtico** - Efectos de cristal profesionales
- **Micro-interacciones** - Animaciones fluidas en hover/click
- **Responsive Design** - Optimizado para todos los dispositivos
- **Performance AAA+** - Core Web Vitals optimizados
- **SEO Avanzado** - Meta tags dinámicos desde CMS
- **WhatsApp Integration** - Reservas directas personalizadas

### 🎯 CMS Funcionalidades
- **Gestión de Servicios** - Precios, iconos, mensajes WhatsApp
- **Galería Avanzada** - Categorías, técnicas, trabajos destacados
- **Testimonios** - Calificaciones, fotos, control de publicación
- **Configuración General** - Horarios, redes sociales, SEO
- **Contenido Dinámico** - Todos los textos editables desde CMS

## 🚀 Scripts Disponibles

### Desarrollo
```bash
npm run dev              # Iniciar ambos proyectos
npm run dev:frontend     # Solo frontend
npm run dev:cms          # Solo CMS
```

### Linting y Formato
```bash
npm run lint             # ESLint en ambos proyectos
npm run format           # Prettier en ambos proyectos
npm run validate         # Lint + Format
```

### Build y Deploy
```bash
npm run build            # Build de producción
npm run deploy:prepare   # Validación + Build
npm run vercel:build     # Build para Vercel
```

### Utilidades
```bash
npm run seed             # Cargar datos de ejemplo
npm run clean            # Limpiar node_modules
```

## 🌐 Deployment

### Vercel (Recomendado)
1. Conectar repositorio a Vercel
2. Configurar variables de entorno en Vercel:
   - `SANITY_STUDIO_PROJECT_ID`
   - `SANITY_STUDIO_DATASET`
   - `SANITY_WRITE_TOKEN`
3. Deploy automático en cada push

### Netlify
1. Conectar repositorio
2. Build command: `npm run build`
3. Publish directory: `frontend`
4. Configurar variables de entorno

## 📊 Performance

- **Lighthouse Score**: 95+ en todas las métricas
- **Core Web Vitals**: Optimizado para Google
- **Mobile-First**: Diseño responsive perfecto
- **Accessibility**: WCAG 2.1 AA compliant
- **SEO**: Estructura semántica + meta tags dinámicos

## 🔧 Tecnologías Detalladas

### CSS Architecture
- **Variables CSS** - Sistema de tokens de diseño
- **BEM Methodology** - Nomenclatura consistente
- **Mobile-First** - Responsive design optimizado
- **GPU Acceleration** - Animaciones hardware-accelerated

### JavaScript Patterns
- **ES6+ Modules** - Código modular y mantenible
- **Async/Await** - Operaciones asíncronas modernas
- **Intersection Observer** - Animaciones eficientes
- **Event Delegation** - Performance optimizado

### Sanity CMS
- **Esquemas TypeScript-ready** - Tipado fuerte
- **Preview Mode** - Vista previa en tiempo real
- **Image Optimization** - CDN automático
- **GROQ Queries** - Consultas optimizadas

## 📱 Responsive Breakpoints

```css
/* Mobile First */
@media (min-width: 480px)  { /* Móvil grande */ }
@media (min-width: 768px)  { /* Tablet */ }
@media (min-width: 992px)  { /* Desktop pequeño */ }
@media (min-width: 1200px) { /* Desktop grande */ }
```

## 🎨 Paleta de Colores

```css
--primary: #8B5A96;        /* Morado principal */
--primary-light: #A569BD;  /* Morado claro */
--accent: #C994D1;         /* Acento */
--bg-pure: #fdfdfe;        /* Fondo tarjetas */
--white: #ffffff;          /* Blanco puro */
```

## 👥 Equipo

**Desarrollado por**: Beauty Pro Team  
**Especialización**: Sitios premium para sector belleza  
**Tecnologías**: React, Sanity, Vanilla JS avanzado  

## 📄 Licencia

MIT - Uso libre para proyectos comerciales y personales.

---

## 🆘 Soporte

Para soporte técnico o consultas:
- 📧 Email: soporte@beautypro.dev
- 💬 WhatsApp: +56 9 XXXX XXXX
- 📚 Documentación: Ver `INSTRUCCIONES_CMS.md`

---

**🌟 Beauty Pro - Donde la tecnología se encuentra con la belleza** ✨
