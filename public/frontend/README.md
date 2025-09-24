# Beauty Pro Frontend

Landing page premium, moderna y lista para conectarse a Sanity.io. Incluye animaciones sutiles, galería con PhotoSwipe y botón flotante de WhatsApp.

## Estructura
- `index.html`: estructura principal y configuración `SITE_CONFIG`.
- `assets/css/styles.min.css`: estilos minificados (edita `styles.css` en desarrollo).
- `assets/js/app.min.js`: lógica de UI, fetch de Sanity, render dinámico y PhotoSwipe.

## Configuración de Contenido (Sanity)
Edita `window.SITE_CONFIG` en `index.html`:
```html
<script>
  window.SITE_CONFIG = {
    SANITY_PROJECT_ID: "tuProjectId",
    SANITY_DATASET: "production",
    SANITY_API_VERSION: "2023-10-01",
    SANITY_USE_CDN: true
  };
</script>
```
Asegúrate de configurar CORS en Sanity para tu dominio.

## Desarrollo local
- Opción 1: abrir `index.html` directamente en el navegador.
- Opción 2: usar un servidor estático para cabeceras correctas:
```bash
npx serve .
```

## PhotoSwipe
La galería usa [PhotoSwipe v5](https://photoswipe.com/). Las imágenes se cargan en una cuadrícula responsive y abren en un lightbox fluido.

## Despliegue
- Vercel/Netlify: despliega la carpeta `frontend/` como sitio estático.
- Recomendado: activar compresión Gzip/Brotli y HTTP/2 en el hosting.

## Performance
- Google Fonts cargado con `preconnect` y `display=swap`.
- CSS y JS minificados.
- Imágenes desde Sanity con `auto=format` (WebP/AVIF automáticos según navegador).
- `loading="lazy"` y `decoding="async"` en imágenes.

## Personalización de Iconos
En Servicios, pega SVGs inline (Lucide/Heroicons) en el CMS (`iconoSvg`). El estilo (color/grosor) se controla por CSS del frontend.

## Secciones
- Header (navegación simplificada)
- Hero (título, imagen principal, CTA)
- Servicios (cards con iconos SVG)
- Galería (PhotoSwipe)
- Testimonios
- Contacto (links a WhatsApp, Email, Instagram, Facebook)
- Footer
