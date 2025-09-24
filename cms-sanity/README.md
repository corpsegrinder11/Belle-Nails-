# Beauty Pro CMS (Sanity Studio)

Sanity Studio para gestionar el contenido del landing: configuración general, página principal, servicios, galería y testimonios.

## Requisitos
- Node.js 18+ recomendado
- Una cuenta en [Sanity.io](https://www.sanity.io/)

## Instalación
```bash
# En la carpeta cms-sanity
npm install
```

## Configuración del Proyecto
1. Crea un proyecto en Sanity si aún no tienes uno:
```bash
npm create sanity@latest -- --project "Beauty Pro CMS"
# Puedes abortar la creación si ya tienes este repo; solo necesitas el Project ID y Dataset
```
2. Abre `sanity.config.js` y reemplaza `yourProjectId` por tu `projectId`. También puedes usar variables de entorno:
   - `SANITY_STUDIO_PROJECT_ID`
   - `SANITY_STUDIO_DATASET` (por defecto `production`)

3. Inicia el Studio:
```bash
npm run dev
# Abre http://localhost:3333
```

## Estructura de Contenido
- Configuración General (singleton)
  - logo (Image, hotspot)
  - numeroWhatsapp (String, con código de país)
  - emailContacto (String)
  - enlaceInstagram (URL)
  - enlaceFacebook (URL)
- Página Principal (singleton)
  - tituloPrincipal (String)
  - imagenPrincipal (Image, hotspot)
  - textoBotonPrincipal (String)
  - tituloServicios (String)
  - tituloGaleria (String)
  - tituloTestimonios (String)
  - tituloContacto (String)
- Servicio (lista)
  - nombre (String)
  - descripcion (Text)
  - iconoSvg (Text) → pega el SVG inline
- Trabajo en Galería (lista)
  - imagen (Image, hotspot)
  - descripcionAlt (String)
- Testimonio (lista)
  - nombreCliente (String)
  - opinion (Text)

Los documentos singleton se editan desde la barra lateral y no pueden duplicarse.

## Conexión con el Frontend
El frontend consume el Content Lake vía consultas GROQ públicas (sin token). Asegúrate de:
- Agregar la URL del dominio del frontend (desarrollo y producción) a CORS en tu proyecto Sanity (Manage → API → CORS Origins).
- Configurar el `projectId` y `dataset` en `frontend/index.html` dentro de `window.SITE_CONFIG`.

## Build y Deploy
```bash
npm run build
# La carpeta dist/ contendrá el Studio listo para deploy (Netlify, Vercel, etc.)
```

## Seed de datos genéricos (Beauty Pro)
Si quieres precargar contenido de ejemplo (logo genérico, hero, servicios, galería y testimonios):

1. Crea `.env` desde `.env.example` y completa:

   ```bash
   SANITY_STUDIO_PROJECT_ID=w0j0rtuj
   SANITY_STUDIO_DATASET=production
   SANITY_WRITE_TOKEN=tu_token_de_escritura
   ```

   - Crea un token con permisos de escritura en Sanity: Manage → API → Tokens → Add API token → Editor o Write.

2. Instala dependencias y ejecuta el seed (en esta carpeta):

   ```bash
   npm install
   npm run seed
   ```

3. Inicia el Studio y revisa el contenido:

   ```bash
   npm run dev
   # Abre http://localhost:3333
   ```

Nota: el frontend consumirá estos datos si `window.SITE_CONFIG.BRAND_OVERRIDES` está en `false` (o aunque esté `true`, el script respeta listas ya renderizadas en servicios/galería/testimonios).
