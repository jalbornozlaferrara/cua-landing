// Acceso con usuario y clave (Basic Auth) para la demo en Cloudflare Pages.
// Las credenciales NO están en el repo: se cargan en Cloudflare como variables
// cifradas ACCESO_USUARIO y ACCESO_CLAVE (Settings > Variables and Secrets).
// Si faltan, el sitio queda cerrado (falla segura).

function iguales(a, b) {
  // Comparación de tiempo constante para no filtrar información por timing.
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  let dif = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) dif |= (x[i] || 0) ^ (y[i] || 0);
  return dif === 0;
}

function pedirAcceso() {
  return new Response("Acceso restringido", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="CUA", charset="UTF-8"', "Cache-Control": "no-store" },
  });
}

export async function onRequest({ request, env, next }) {
  const usuario = env.ACCESO_USUARIO, clave = env.ACCESO_CLAVE;
  if (!usuario || !clave) return pedirAcceso();

  const auth = request.headers.get("Authorization") || "";
  if (!auth.startsWith("Basic ")) return pedirAcceso();

  let dato;
  try { dato = atob(auth.slice(6)); } catch { return pedirAcceso(); }
  const i = dato.indexOf(":");
  if (i < 0) return pedirAcceso();

  const okU = iguales(dato.slice(0, i), usuario);
  const okC = iguales(dato.slice(i + 1), clave);
  if (!(okU && okC)) return pedirAcceso();

  const resp = await next();
  const r = new Response(resp.body, resp);
  r.headers.set("Cache-Control", "private, no-store");
  return r;
}
