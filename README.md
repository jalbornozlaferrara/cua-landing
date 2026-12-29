# Landing CUA (cua.ar)

Landing estática de una página basada en el boceto de Figma (archivo "CUA", página "User test", frame "Boceto").

## Estructura
- `index.html` — página completa (HTML + CSS + JS, sin dependencias de build)
- `assets/img/` — imágenes optimizadas (WebP)
- `apps-script/Code.gs` — receptor del formulario (Google Apps Script → Sheet + correo a contacto@cua.ar)
- `originales/` — PNG originales exportados de Figma (no se publican)

## Pendientes (marcados con borde naranja punteado en el borrador)
- Revisión legal de terminos.html (texto provisto por CUA, ver docs/legal/)
- Enlaces a redes sociales
- Logo CUA en SVG (hoy es texto)
- Conectar el formulario: publicar `Code.gs` y completar `FORM_ENDPOINT`
- **Al publicar en cua.ar:** quitar `<meta name="robots" content="noindex…">` de las 3 páginas y no asociar la función de acceso privado a la distribución de cua.ar

## Ver localmente
    python3 -m http.server 8000   # http://localhost:8000

## Flujo de cambios
Rama `main` = lo publicado. Cambios en ramas `feature/...` y merge tras revisión.
Mensajes de commit en formato Conventional Commits (feat:, fix:, docs:, chore:).

## Publicación (AWS)
- Revisión: https://newlanding.cua.ar
- Infraestructura: bucket S3 privado `cua-landing-web-788133988354` (sa-east-1) + CloudFront `EK1L4LXFDTGRM` (plan Free, US$0/mes) con OAC y certificado ACM.
- Cada push a `main` dispara `.github/workflows/publicar.yml`: sube `index.html`, `terminos.html`, `ayuda.html` y `assets/` e invalida la caché.
- Autenticación por OIDC con el rol `CUA-GitHub-PublicarLanding` (sin claves guardadas; limitado a este repo y rama `main`).
- Acceso privado: newlanding.cua.ar pide usuario y contraseña mediante la CloudFront Function `cua-newlanding-acceso` (viewer-request, código en `infra/cloudfront-acceso.js` sin credenciales; la contraseña real solo está en la consola de AWS).
- `docs/`, `originales/` y `apps-script/` quedan en el repo pero **no** se publican.

## Demo en Cloudflare Pages

La demo para mostrar se publica en Cloudflare Pages (fuera del AWS de CUA), conectada a este repo.

- Comando de compilación: `bash infra/armar-sitio.sh` · Carpeta de salida: `_sitio`
- Acceso con usuario y clave: `functions/_middleware.js`. Las credenciales se cargan en Cloudflare como variables cifradas `ACCESO_USUARIO` y `ACCESO_CLAVE`. Sin ellas el sitio queda cerrado.
- `infra/_headers` agrega `X-Robots-Tag: noindex` (quitar al lanzar en cua.ar).
