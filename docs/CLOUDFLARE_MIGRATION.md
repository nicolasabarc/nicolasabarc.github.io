# Migración a Dominio Propio en Cloudflare Pages (Bloque E)

Este repositorio está diseñado para migrar de `nicolasabarc.github.io` a un dominio propio (p. ej. `datasapiens.cl` o `datasapiens.io`) en **Cloudflare Pages** sin reescribir una sola línea del sitio.

## Pasos al registrar el dominio propio

1. **Conectar repositorio en Cloudflare Pages:**
   - En Cloudflare Dashboard → *Workers & Pages* → *Create* → *Pages* → *Connect to Git*.
   - Seleccionar repositorio `nicolasabarc/nicolasabarc.github.io`, rama de producción `source`.
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variable de entorno:
     - `SITE_URL=https://datasapiens.cl` (reemplazar por tu dominio definitivo)
     - `PUBLIC_CF_ANALYTICS_TOKEN=<nuevo_token_dominio>`
2. **Dominio personalizado y SSL:**
   - En el proyecto de Cloudflare Pages → *Custom domains* → agregar `datasapiens.cl` y `www.datasapiens.cl` (Cloudflare provisiona DNS + SSL Edge automáticamente).
   - Los headers de seguridad y caché inmutable ya están configurados en `public/_headers`.
3. **Activar envío real del formulario de contacto (opcional):**
   - Agregar un Cloudflare Worker / Pages Function (`functions/api/contact.ts`) protegido con **Cloudflare Turnstile** y reenvío vía **Cloudflare Email Routing / Resend** hacia `contacto@datasapiens.cl`.
4. **Redirección limpia desde `nicolasabarc.github.io`:**
   - Una vez en vivo en tu dominio propio, reemplazar `master` de `nicolasabarc.github.io` por una redirección limpia + `<link rel="canonical">` hacia tu dominio definitivo y actualizar la propiedad en Google Search Console.
