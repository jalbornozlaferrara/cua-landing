/**
 * Receptor del formulario de contacto de cua.ar
 * - Guarda cada consulta en la hoja activa (Sheet "Consultas landing")
 * - Envía un aviso a contacto@cua.ar
 * Publicar: Implementar > Nueva implementación > Aplicación web
 *   Ejecutar como: Yo (contacto@cua.ar) · Acceso: Cualquier usuario
 * Copiar la URL /exec en FORM_ENDPOINT de index.html.
 */
const DESTINO = 'contacto@cua.ar';

function doPost(e) {
  const d = JSON.parse(e.postData.contents || '{}');
  if (d.sitio_web) return ok_();                       // honeypot anti-spam
  if (!d.nombre || !d.email || !d.mensaje || !d.consentimiento) return ok_();
  const limpio = s => String(s || '').slice(0, 3000).replace(/^[=+\-@]/, "'$&"); // evita fórmulas
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(['Fecha', 'Nombre', 'Email', 'Teléfono', 'Mensaje', 'Consentimiento']);
  sh.appendRow([new Date(), limpio(d.nombre), limpio(d.email), limpio(d.telefono), limpio(d.mensaje), 'Sí']);
  MailApp.sendEmail({
    to: DESTINO,
    replyTo: String(d.email),
    subject: 'Nueva consulta web: ' + limpio(d.nombre),
    body: `Nombre: ${d.nombre}\nEmail: ${d.email}\nTeléfono: ${d.telefono || '-'}\n\n${d.mensaje}`
  });
  return ok_();
}
function ok_() { return ContentService.createTextOutput('ok'); }
