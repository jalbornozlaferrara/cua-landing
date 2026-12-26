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

## Ver localmente
    python3 -m http.server 8000   # http://localhost:8000

## Flujo de cambios
Rama `main` = lo publicado. Cambios en ramas `feature/...` y merge tras revisión.
Mensajes de commit en formato Conventional Commits (feat:, fix:, docs:, chore:).
