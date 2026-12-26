// CloudFront Function (cloudfront-js-2.0), evento viewer-request.
// Pide usuario y contraseña (HTTP Basic) para ver newlanding.cua.ar mientras es un borrador privado.
// Las credenciales reales se escriben SOLO en la consola de AWS; en el repo quedan estos marcadores.
var USUARIO = 'ESCRIBIR_USUARIO';
var CLAVE = 'ESCRIBIR_CLAVE';

function base64(texto) {
  var tabla = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  var bytes = [];
  for (var i = 0; i < texto.length; i++) {
    var c = texto.charCodeAt(i);
    if (c < 128) bytes.push(c);
    else if (c < 2048) bytes.push(192 | (c >> 6), 128 | (c & 63));
    else bytes.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
  }
  var salida = '';
  for (var j = 0; j < bytes.length; j += 3) {
    var n = (bytes[j] << 16) | ((bytes[j + 1] || 0) << 8) | (bytes[j + 2] || 0);
    salida += tabla[(n >> 18) & 63] + tabla[(n >> 12) & 63] +
      (j + 1 < bytes.length ? tabla[(n >> 6) & 63] : '=') +
      (j + 2 < bytes.length ? tabla[n & 63] : '=');
  }
  return salida;
}

function handler(event) {
  var esperado = 'Basic ' + base64(USUARIO + ':' + CLAVE);
  var h = event.request.headers.authorization;
  if (h && h.value === esperado) return event.request;
  return {
    statusCode: 401,
    statusDescription: 'Unauthorized',
    headers: {
      'www-authenticate': { value: 'Basic realm="CUA - borrador privado", charset="UTF-8"' },
      'cache-control': { value: 'no-store' }
    }
  };
}
