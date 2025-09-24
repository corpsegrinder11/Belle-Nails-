# Beauty Pro | Manicurista — Notas del Proyecto

Esta es una base premium de landing page conectable a Sanity.io.

## Estructura
- `frontend/`: Sitio estático (HTML/CSS/JS) listo para desplegar (Netlify/Vercel/estático).
- `cms-sanity/`: Sanity Studio para gestionar contenido (configuración general, home, servicios, galería, testimonios).
- `template-original/`: Plantilla de referencia.

## Configuración actual
- `frontend/index.html` → `window.SITE_CONFIG`:
  - `SANITY_PROJECT_ID`: `w0j0rtuj`
  - `SANITY_DATASET`: `production`
  - `SANITY_API_VERSION`: `2023-10-01`
  - `SANITY_USE_CDN`: `true`
- `frontend/assets/js/app.min.js` usa `SITE_CONFIG` para hacer fetch a Sanity y tiene datos de respaldo (fallback) si falla la consulta.
- `cms-sanity/sanity.config.js` tiene `projectId` por defecto `w0j0rtuj` (o desde env vars `SANITY_STUDIO_PROJECT_ID`).
- `frontend/netlify.toml` incluye headers de caché y seguridad para deploy en Netlify.

## Requisitos
- Node.js 18+ (para `cms-sanity/`).
- Cuenta y proyecto en Sanity con CORS configurado para los orígenes del frontend.

## Cómo ejecutar
- Frontend local (opción recomendada para cabeceras correctas):
  ```bash
  npx serve .
  ```
  Ejecutar dentro de `frontend/` y abrir en el navegador.
- Sanity Studio (CMS):
  ```bash
  cd cms-sanity
  npm install
  npm run dev
  # Abre http://localhost:3333
  ```

## Checklist de contenido (Sanity)
- [ ] Completar `Configuración General` (logo, WhatsApp con código de país, email, Instagram, Facebook).
- [ ] Completar `Página Principal` (títulos, texto del botón, imagen principal).
- [ ] Añadir `Servicios` (nombre, descripción, SVG inline en `iconoSvg` si aplica).
- [ ] Añadir `Trabajos de Galería` (imagen + alt/descripcion).
- [ ] Añadir `Testimonios`.
- [ ] Verificar CORS en Sanity (Manage → API → CORS Origins) para el dominio local/de producción.

## Despliegue
- Netlify/Vercel: publicar `frontend/` como sitio estático. Activar compresión y HTTP/2 si es posible.
- Sanity Studio: `npm run build` en `cms-sanity/` (salida en `dist/`) si deseas hostear el Studio.

## Próximos pasos sugeridos
1. Verificar si `w0j0rtuj` es tu `projectId` real en Sanity. Si no, actualizarlo en:
   - `frontend/index.html` → `window.SITE_CONFIG`.
   - `cms-sanity/sanity.config.js` o variables de entorno.
2. Configurar CORS en Sanity para tu URL local (y de producción si aplica).
3. Cargar contenido inicial en el CMS (general, home, servicios, galería, testimonios).
4. Probar el frontend y confirmar que los datos se renderizan (servicios, galería, testimonios).
5. Desplegar el frontend (Netlify/Vercel) y validar SEO/OG/Analytics si corresponde.

## Notas
- El botón de WhatsApp se alimenta desde `numeroWhatsapp` en el CMS; se requiere número con código de país (sin símbolos), p. ej. `+569xxxxxxxx`.
- La galería usa PhotoSwipe v5.
- Imágenes de Sanity se piden con `auto=format` y tamaños adecuados.
