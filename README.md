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

### Al migrar a cua.ar (si se aprueba la propuesta)
- Publicar en S3 + CloudFront con **plan Free** y asociarle la zona DNS `cua.ar` (el plan cubre el DNS: costo mensual US$ 0, como dice la propuesta). Hoy `cua-ar-entrada` (E3KV1DKZKIXKL5) está en pago por uso y la zona se paga aparte (~US$ 0,50/mes).
- Quitar `<meta name="robots" content="noindex…">` de las 3 páginas y `X-Robots-Tag` de `infra/_headers`.
- No llevar a producción `functions/_middleware.js` (acceso con clave).
- Recuperar el workflow de publicación desde el historial (ver sección "Publicación anterior en AWS") y adaptarlo a la nueva distribución.
- Validar y recién después dar de baja el WordPress en Lightsail.

## Ver localmente
    python3 -m http.server 8000   # http://localhost:8000

## Flujo de cambios
Rama `main` = lo publicado. Cambios en ramas `feature/...` y merge tras revisión.
Mensajes de commit en formato Conventional Commits (feat:, fix:, docs:, chore:).

## Publicación anterior en AWS (dada de baja)
- Entre el 26 y el 29/12/2026 hubo una revisión en newlanding.cua.ar (S3 + CloudFront en la cuenta de CUA). Se dio de baja para no mostrar la demo desde la infraestructura del cliente.
- Para recuperar el workflow de publicación y la función de acceso: `git show cf0aeba:.github/workflows/publicar.yml` y `git show cf0aeba:infra/cloudfront-acceso.js`.

## Demo en Cloudflare Pages

La demo para mostrar se publica en Cloudflare Pages (fuera del AWS de CUA), conectada a este repo.

- Comando de compilación: `bash infra/armar-sitio.sh` · Carpeta de salida: `_sitio`
- Acceso con usuario y clave: `functions/_middleware.js`. Las credenciales se cargan en Cloudflare como variables cifradas `ACCESO_USUARIO` y `ACCESO_CLAVE`. Sin ellas el sitio queda cerrado.
- `infra/_headers` agrega `X-Robots-Tag: noindex` (quitar al lanzar en cua.ar).
