// Página de los enlaces de ocioDEX. Si la app está instalada, Android la abre
// y esta página ni se ve. Si no, enseña lo básico y cómo conseguir la app.
const BASE = "https://ksrczbpraijlkearpiog.supabase.co";
// Clave PÚBLICA (publishable): solo deja leer lo que ya es público.
const CLAVE = "sb_publishable_Az3KKFP4g-OoJIFsOJjUEA_AwrN7BVz";
// Cuando la app esté en Google Play, pon aquí su dirección.
const TIENDA = "";
// Cuando ociodex.com esté abierta, cambia false por true.
const WEB_ABIERTA = false;

// Textos de la página, en el idioma del móvil (castellano si no está).
const TEXTOS = {
  es: {
    "hora": "es-ES",
    "ruta": "Te invitan a una ruta en ocioDEX",
    "rutad": "Si tienes la app, pulsa «Abrir en ocioDEX». Si no se abre, copia el enlace y pégalo en ocioDEX → Rutas → «Unirme a una ruta». El enlace vale 48 horas.",
    "abrir": "Abrir en ocioDEX",
    "copiar": "Copiar enlace",
    "copiado": "¡Enlace copiado!",
    "tienda": "Descargar la app",
    "pronto": "La app de ocioDEX llegará pronto a Google Play.",
    "web": "Entrar en la web",
    "llegar": "Cómo llegar",
    "pdf": "Ver el programa en PDF",
    "suweb": "Su web",
    "agotada": "agotada",
    "no": "Esto ya no está disponible",
    "lema": "Lo que hay que hacer cerca de ti",
    "fallo": "No se ha podido cargar",
    "fallod": "Revisa tu conexión y vuelve a probar."
  },
  ca: {
    "hora": "ca-ES",
    "ruta": "Et conviden a una ruta a ocioDEX",
    "rutad": "Si tens l'app, prem «Obre a ocioDEX». Si no s'obre, copia l'enllaç i enganxa'l a ocioDEX → Rutes → «Unir-me a una ruta». L'enllaç val 48 hores.",
    "abrir": "Obre a ocioDEX",
    "copiar": "Copia l'enllaç",
    "copiado": "Enllaç copiat!",
    "tienda": "Descarrega l'app",
    "pronto": "L'app d'ocioDEX arribarà aviat a Google Play.",
    "web": "Entra al web",
    "llegar": "Com arribar-hi",
    "pdf": "Veure el programa en PDF",
    "suweb": "El seu web",
    "agotada": "exhaurida",
    "no": "Això ja no està disponible",
    "lema": "Què cal fer a prop teu",
    "fallo": "No s'ha pogut carregar",
    "fallod": "Revisa la connexió i torna-ho a provar."
  },
  en: {
    "hora": "en-GB",
    "ruta": "You're invited to a route on ocioDEX",
    "rutad": "If you have the app, tap “Open in ocioDEX”. If it doesn't open, copy the link and paste it in ocioDEX → Routes → “Join a route”. The link is valid for 48 hours.",
    "abrir": "Open in ocioDEX",
    "copiar": "Copy link",
    "copiado": "Link copied!",
    "tienda": "Get the app",
    "pronto": "The ocioDEX app is coming soon to Google Play.",
    "web": "Go to the website",
    "llegar": "Get directions",
    "pdf": "See the programme (PDF)",
    "suweb": "Their website",
    "agotada": "sold out",
    "no": "This is no longer available",
    "lema": "What's on near you",
    "fallo": "It could not be loaded",
    "fallod": "Check your connection and try again."
  },
  eu: {
    "hora": "eu-ES",
    "ruta": "ocioDEXeko ibilbide batera gonbidatu zaituzte",
    "rutad": "Aplikazioa baduzu, sakatu «Ireki ocioDEXen». Irekitzen ez bada, kopiatu esteka eta itsatsi hemen: ocioDEX → Ibilbideak → «Batu ibilbide batera». Estekak 48 orduz balio du.",
    "abrir": "Ireki ocioDEXen",
    "copiar": "Kopiatu esteka",
    "copiado": "Esteka kopiatuta!",
    "tienda": "Deskargatu aplikazioa",
    "pronto": "ocioDEX aplikazioa laster iritsiko da Google Play-ra.",
    "web": "Sartu webgunera",
    "llegar": "Nola iritsi",
    "pdf": "Ikusi programa PDFan",
    "suweb": "Bere webgunea",
    "agotada": "agortuta",
    "no": "Hau jada ez dago erabilgarri",
    "lema": "Zure inguruan zer egin",
    "fallo": "Ezin izan da kargatu",
    "fallod": "Begiratu konexioa eta saiatu berriro."
  },
  gl: {
    "hora": "gl-ES",
    "ruta": "Convidáronte a unha ruta en ocioDEX",
    "rutad": "Se tes a app, preme «Abrir en ocioDEX». Se non se abre, copia a ligazón e pégaa en ocioDEX → Rutas → «Unirme a unha ruta». A ligazón vale 48 horas.",
    "abrir": "Abrir en ocioDEX",
    "copiar": "Copiar ligazón",
    "copiado": "Ligazón copiada!",
    "tienda": "Descargar a app",
    "pronto": "A app de ocioDEX chegará pronto a Google Play.",
    "web": "Entrar na web",
    "llegar": "Como chegar",
    "pdf": "Ver o programa en PDF",
    "suweb": "A súa web",
    "agotada": "esgotada",
    "no": "Isto xa non está dispoñible",
    "lema": "O que hai que facer preto de ti",
    "fallo": "Non se puido cargar",
    "fallod": "Revisa a conexión e téntao outra vez."
  },
};
const idioma = (navigator.language || "es").slice(0, 2).toLowerCase();
const T = TEXTOS[idioma] || TEXTOS.es;
document.documentElement.lang = TEXTOS[idioma] ? idioma : "es";

const caja = document.getElementById("caja");
const partes = location.pathname.split("/").filter(Boolean);
const [tipo, id] = partes;
const esId = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id || "");

function poner(etiqueta, texto, clase) {
  const e = document.createElement(etiqueta);
  if (texto) e.textContent = texto;       // siempre como texto, nunca como HTML
  if (clase) e.className = clase;
  caja.append(e);
  return e;
}
function boton(texto, enlace, clase) { const b = poner("a", texto, "boton " + (clase || "")); b.href = enlace; }
function foto(url) { if (/^https:\/\//.test(url || "")) { const i = new Image(); i.src = url; i.alt = ""; i.className = "cartel"; caja.prepend(i); } }
// El logo vive en /marca: al cambiarlo allí, cambia también aquí.
function limpia() { caja.replaceChildren(Object.assign(new Image(), { src: "/marca/logo-apaisado-fondo-oscuro.svg", alt: "ocioDEX", className: "marca" })); }
const pedir = (ruta) => fetch(BASE + "/rest/v1/" + ruta, { headers: { apikey: CLAVE } }).then(r => r.ok ? r.json() : []);
const dia = (d) => new Date(d).toLocaleDateString(T.hora, { weekday: "long", day: "numeric", month: "long" });
const hora = (d) => new Date(d).toLocaleTimeString(T.hora, { hour: "2-digit", minute: "2-digit" });

// Contar la lectura del QR: solo suma uno, sin datos de quien mira.
if (new URLSearchParams(location.search).get("qr") === "1" && (["app", "web"].includes(tipo) || esId)) {
  fetch(BASE + "/rest/v1/rpc/registrar_lectura_qr", { method: "POST", keepalive: true,
    headers: { apikey: CLAVE, "Content-Type": "application/json" },
    body: JSON.stringify({ p_tipo: tipo, p_ref: esId ? id : null }) }).catch(() => {});
}

// «Abrir en ocioDEX» y «Copiar enlace»: por si el lector de QR o la app de
// mensajes abre el enlace dentro de su propio navegador.
function abrirEnApp() {
  const limpio = location.origin + location.pathname;
  if (/android/i.test(navigator.userAgent)) {
    boton(T.abrir, "intent://" + location.host + location.pathname +
      "#Intent;scheme=https;package=com.neurhex.ociodex;S.browser_fallback_url=" + encodeURIComponent(limpio) + ";end");
  }
  const c = poner("button", T.copiar, "boton otro");
  c.onclick = async () => { try { await navigator.clipboard.writeText(limpio); c.textContent = T.copiado; } catch (_) { prompt(T.copiar, limpio); } };
}

function pie() {
  if ((tipo === "ruta" && id) || (encontrado && esId)) abrirEnApp();
  if (TIENDA) boton(T.tienda, TIENDA);
  else poner("p", T.pronto, "suave");
  if (WEB_ABIERTA) boton(T.web, "https://ociodex.com", "otro");
}

let encontrado = false;

async function ver() {
  if (tipo === "app" && TIENDA) return location.replace(TIENDA);
  if (tipo === "web" && WEB_ABIERTA) return location.replace("https://ociodex.com");
  limpia();
  if (tipo === "ruta") {
    poner("h1", T.ruta);
    poner("p", T.rutad);
    return pie();
  }
  if (tipo === "acto" && esId) {
    const [a] = await pedir("actos?id=eq." + id + "&publicado=eq.true&select=titulo,descripcion,direccion,lat,lng,inicio,fin,imagen_url");
    if (a) {
      encontrado = true;
      const s = (await pedir("acto_sesiones?acto_id=eq." + id + "&estado=neq.cancelada&fin=gte." + new Date().toISOString() + "&order=inicio&limit=8&select=inicio,fin,estado"));
      document.title = a.titulo + " · ocioDEX";
      foto(a.imagen_url);
      poner("h1", a.titulo);
      for (const x of s.length ? s : [a]) poner("p", dia(x.inicio) + " · " + hora(x.inicio) + (x.estado === "agotada" ? " (" + T.agotada + ")" : ""), "dato");
      if (a.direccion) poner("p", a.direccion, "suave");
      if (a.descripcion) poner("p", a.descripcion, "texto");
      boton(T.llegar, "https://www.google.com/maps/dir/?api=1&destination=" + a.lat + "," + a.lng, "otro");
      return pie();
    }
  }
  if (tipo === "programa" && esId) {
    const [p] = await pedir("fiestas?id=eq." + id + "&publicada=eq.true&select=nombre,descripcion,municipio,fecha_inicio,fecha_fin,cartel_url,programa_pdf_url");
    if (p) {
      encontrado = true;
      document.title = p.nombre + " · ocioDEX";
      foto(p.cartel_url);
      poner("h1", p.nombre);
      poner("p", dia(p.fecha_inicio + "T12:00") + (p.fecha_fin !== p.fecha_inicio ? " – " + dia(p.fecha_fin + "T12:00") : ""), "dato");
      poner("p", p.municipio, "suave");
      if (p.descripcion) poner("p", p.descripcion, "texto");
      const actos = await pedir("actos?fiesta_id=eq." + id + "&publicado=eq.true&order=inicio&limit=60&select=titulo,inicio");
      for (const a of actos) poner("p", dia(a.inicio) + " · " + hora(a.inicio) + " — " + a.titulo, "texto");
      if (/^https:\/\//.test(p.programa_pdf_url || "")) boton(T.pdf, p.programa_pdf_url, "otro");
      return pie();
    }
  }
  if (tipo === "entidad" && esId) {
    const [e] = await pedir("organizadores?id=eq." + id + "&select=nombre,descripcion,web,logo_url");
    if (e) {
      encontrado = true;
      document.title = e.nombre + " · ocioDEX";
      foto(e.logo_url);
      poner("h1", e.nombre);
      if (e.descripcion) poner("p", e.descripcion.replace(/^\[PRUEBA\]\s*/, ""), "texto");
      if (/^https?:\/\//.test(e.web || "")) boton(T.suweb, e.web, "otro");
      return pie();
    }
  }
  if (["acto", "programa", "entidad"].includes(tipo)) poner("h1", T.no);
  else poner("h1", T.lema);
  pie();
}
ver().catch(() => { limpia(); encontrado = false; poner("h1", T.fallo); poner("p", T.fallod, "suave"); pie(); });
