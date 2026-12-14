/* =====================================================================
   CONFIG: facts from the owners' brochure. Prices still pending:
   null shows "Precio por cotizar".
   ===================================================================== */
const CONFIG = {
  whatsappNumber: "573045924759", // +57 304 592 4759, from the brochure
  prices: {
    fincaPerNight: null,
    habitacionPerNight: null,
    pasadiaPerPerson: null,
  },
  house: { bedrooms: 7, bathrooms: 8, maxGuests: 15, minNights: null },
  extras: [
    { id: "aves", es: "Avistamiento de aves", en: "Birdwatching" },
    { id: "museo", es: "Museo del Café", en: "Coffee museum" },
    { id: "flores", es: "Cultivo de flores", en: "Flower farm walk" },
    { id: "rio", es: "Caminata al río", en: "River walk" },
    { id: "caminata", es: "Caminata ecológica", en: "Nature walk" },
    { id: "des-campesino", es: "Desayuno campesino", en: "Farm breakfast" },
    { id: "des-monaco", es: "Desayuno Mónaco", en: "Mónaco breakfast" },
    { id: "alm-colibri", es: "Almuerzo Colibrí", en: "Colibrí lunch" },
    { id: "alm-arriero", es: "Almuerzo Arriero", en: "Arriero lunch" },
  ],
};

/* ===================================================================== */

const EN = {
  "skip": "Skip to booking", "nav.menu": "Menu", "cta.book": "Book", "cta.fotos": "See all the photos",
  "nav.aves": "Birds at dawn", "nav.cafe": "The coffee museum", "nav.noon": "Pool and lunch", "nav.rio": "River walk",
  "nav.eventos": "Events", "nav.casa": "The house", "nav.fotos": "Photos",
  "hero.lead": "A coffee finca 10 km from Pereira, all to your group.",
  "q1": "“An incredible place to unplug. The service was excellent and the landscape is a dream. We'll be back for sure!”",
  "aves.h": "At dawn, we go out to see birds.",
  "aves.p": "Binoculars on the lawn while the finca wakes up. Hummingbirds in the flowers, toucans in the trees.",
  "q4": "“The birdwatching was a unique experience. We saw toucans and many other species. A paradise for nature lovers!”",
  "cafe.h": "In the morning, coffee.",
  "cafe.p": "The hacienda's Coffee Museum holds more than 100 years of the region's coffee history and tradition.",
  "q5": "“The hacienda's museum is fascinating. We learned a lot about the region's history. Highly recommended!”",
  "s1.h": "The cherry", "s1.p": "Coffee starts as a cherry that ripens from green to red.",
  "s2.h": "The harvest", "s2.p": "Pickers choose only the ripe cherries, by hand.",
  "s3.h": "The roast", "s3.p": "The dried bean meets the fire and takes on its color and smell.",
  "s4.h": "The flowers", "s4.p": "Then a walk through the finca's flower farm.",
  "noon.h": "At noon, pool and lunch.",
  "q3": "“The day pass was great. The nature is spectacular and the food delicious. A 10/10 weekend plan.”", "q3.by": "A group of friends",
  "mesa.h": "The table",
  "d1.h": "Farm breakfast", "d1.p": "Coffee, bread and eggs.",
  "d2.h": "Mónaco breakfast", "d2.p": "The farm breakfast, plus hot chocolate and calentado.",
  "d3.h": "Colibrí lunch", "d3.p": "Protein, rice, fresh salad, plantain and fresh juice.",
  "d4.h": "Arriero lunch", "d4.p": "Ask about it for your group size.",
  "d5.h": "Snack", "d5.p": "Soda or fresh juice with pandebono, buñuelos or pastries.",
  "mesa.note": "Packages from 10 people. Add them when you book.",
  "dusk.h": "In the afternoon, to the river.",
  "dusk.p": "Nature walks among fruit trees and green fields, down to the river. Or a nap in the corridor hammocks.",
  "night.h": "At night, the party.",
  "night.p": "Weddings, kids' and adults' birthdays, baptisms, team days and trainings. We provide the space and the logistics.",
  "t1": "Weddings", "t2": "Birthdays", "t3": "Baptisms", "t4": "Team days", "t5": "Trainings",
  "night.emp": "Company plans: breakfast with a snack from 8 to 12, lunch with a snack from 12 to 4.",
  "q2": "“We celebrated our wedding here and it was magical. The team took care of everything and the place is simply perfect. Thank you!”",
  "q6": "“We held our corporate event here and it was a total success. The space is ideal for the team to relax and connect. The service was impeccable!”",
  "q6.by": "Juanita, corporate event",
  "casa.h": "Then, sleep at the house.",
  "f1": "bedrooms", "f2": "bathrooms", "f3": "guests",
  "casa.amen": "Living room, dining room, full kitchen, kiosk, charcoal BBQ, TV, sound system and parking. Weekdays or weekends.",
  "rs.h": "Save your date.",
  "rs.p": "Pick the plan and the day, and your booking arrives written out in our WhatsApp. We reply with availability and price.",
  "w1": "Where", "w1.v": "10 km from Pereira, Risaralda.", "w1.a": "Open in Google Maps", "w3": "Email",
  "foot.loc": "Hacienda Mónaco, Pereira, Risaralda", "foot.credits": "Reference photos of coffee, flowers and birds:",
};
const EN_HTML = {
  "intro.h": 'You wake to <span class="pic"><img src="img/m-aves-480.webp" alt="" width="480" height="640"></span> birdsong, swim among <span class="pic"><img src="img/piscina-palmas-480.webp" alt="" width="480" height="640"></span> palms and end the day with <span class="pic"><img src="img/m-museo-480.webp" alt="" width="480" height="640"></span> coffee from the house.',
};

const T = {
  es: {
    type: "Plan", types: { finca: "Finca", habitacion: "Habitación", pasadia: "Pasadía", evento: "Evento" },
    llegada: "Llegada", salida: "Salida", fecha: "Fecha", tipoEvento: "Tipo de evento", personas: "Personas",
    extras: "Agrega actividades y comida", nota: "Algo más (opcional)", notaPh: "Hora de llegada, mascotas, una pregunta",
    evTypes: { boda: "Boda", cumple: "Cumpleaños", bautizo: "Bautizo", empresa: "Empresa o capacitación", otro: "Otro" },
    submit: "Reservar por WhatsApp", submitEv: "Cotizar por WhatsApp",
    fine: "No pagas nada aquí.", less: "Menos personas", more: "Más personas",
    nights: n => `${n} ${n === 1 ? "noche" : "noches"}`, people: n => `${n} ${n === 1 ? "persona" : "personas"}`,
    quote: "Precio por cotizar",
    errDates: "Elige la llegada y la salida.", errOrder: "La salida va después de la llegada.",
    errDate: "Elige la fecha.", errMin: n => `La estadía mínima es de ${n} noches.`, errMax: n => `La finca recibe hasta ${n} personas.`,
    copied: "Copiamos tu reserva. Pégala en el chat de WhatsApp.",
    msgType: { finca: "la finca completa", habitacion: "una habitación", pasadia: "un pasadía", evento: "un evento" },
    msg: d => [
      `Hola, Hacienda Mónaco. Quiero reservar ${d.typeLabel}.`,
      d.stay ? `Llegada: ${d.llegada}\nSalida: ${d.salida} (${d.nightsLabel})` : `Fecha: ${d.fecha}`,
      d.tipo === "evento" && `Tipo: ${d.evLabel}`,
      `Personas: ${d.personas}`,
      d.extras.length && `Me interesa: ${d.extras.join(", ")}`,
      d.estimate && `Estimado en la web: ${d.estimate}`,
      d.nota && `Nota: ${d.nota}`,
      "¿Tienen disponibilidad?",
    ].filter(Boolean).join("\n"),
    hello: "Hola, Hacienda Mónaco. Tengo una pregunta.",
    gallery: "Fotos de la finca", close: "Cerrar", prev: "Anterior", next: "Siguiente", of: "de",
    pause: "Pausar fotos", play: "Reanudar fotos", photo: "Foto", closeMenu: "Cerrar menú",
    locale: "es-CO",
  },
  en: {
    type: "Plan", types: { finca: "Whole finca", habitacion: "Room", pasadia: "Day pass", evento: "Event" },
    llegada: "Check-in", salida: "Check-out", fecha: "Date", tipoEvento: "Type of event", personas: "Guests",
    extras: "Add activities and food", nota: "Anything else (optional)", notaPh: "Arrival time, pets, a question",
    evTypes: { boda: "Wedding", cumple: "Birthday", bautizo: "Baptism", empresa: "Company or training", otro: "Other" },
    submit: "Book on WhatsApp", submitEv: "Get a quote on WhatsApp",
    fine: "You pay nothing here.", less: "Fewer guests", more: "More guests",
    nights: n => `${n} ${n === 1 ? "night" : "nights"}`, people: n => `${n} ${n === 1 ? "guest" : "guests"}`,
    quote: "Price on request",
    errDates: "Pick check-in and check-out.", errOrder: "Check-out comes after check-in.",
    errDate: "Pick a date.", errMin: n => `Minimum stay is ${n} nights.`, errMax: n => `The finca sleeps up to ${n} guests.`,
    copied: "We copied your booking. Paste it into the WhatsApp chat.",
    msgType: { finca: "the whole finca", habitacion: "a room", pasadia: "a day pass", evento: "an event" },
    msg: d => [
      `Hi Hacienda Mónaco, I'd like to book ${d.typeLabel}.`,
      d.stay ? `Check-in: ${d.llegada}\nCheck-out: ${d.salida} (${d.nightsLabel})` : `Date: ${d.fecha}`,
      d.tipo === "evento" && `Type: ${d.evLabel}`,
      `Guests: ${d.personas}`,
      d.extras.length && `Interested in: ${d.extras.join(", ")}`,
      d.estimate && `Website estimate: ${d.estimate}`,
      d.nota && `Note: ${d.nota}`,
      "Do you have availability?",
    ].filter(Boolean).join("\n"),
    hello: "Hi Hacienda Mónaco, I have a question.",
    gallery: "Photos of the finca", close: "Close", prev: "Previous", next: "Next", of: "of",
    pause: "Pause photos", play: "Play photos", photo: "Photo", closeMenu: "Close menu",
    locale: "en-US",
  },
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let lang = "es";

const money = n => new Intl.NumberFormat(T[lang].locale, { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);
const todayIso = (() => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); })();
const waLink = text => `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
const isStay = t => t === "finca" || t === "habitacion";

/* ---------- booking forms ---------- */
const forms = [];

function stepper(t, st) {
  return `<label class="field"><span>${t.personas}</span><span class="stepper">
    <button type="button" data-step="-1" aria-label="${t.less}">−</button>
    <input type="number" name="personas" value="${st.personas}" min="1" inputmode="numeric">
    <button type="button" data-step="1" aria-label="${t.more}">+</button></span></label>`;
}
function dateFields(t, st) {
  return isStay(st.tipo)
    ? `<label class="field"><span>${t.llegada}</span><input type="date" name="llegada" min="${todayIso}" value="${st.llegada}"></label>
       <label class="field"><span>${t.salida}</span><input type="date" name="salida" min="${st.llegada || todayIso}" value="${st.salida}"></label>`
    : `<label class="field"><span>${t.fecha}</span><input type="date" name="fecha" min="${todayIso}" value="${st.fecha}"></label>`;
}
function submitBtn(t, st) {
  return `<button class="btn btn--red" type="submit"><span class="ico ico--wa" aria-hidden="true"></span>${st.tipo === "evento" ? t.submitEv : t.submit}</button>`;
}

function formHTML(f) {
  const t = T[lang], st = f.state;
  if (f.bar) {
    const sel = `<label class="field"><span>${t.type}</span><select name="tipo">${Object.keys(t.types).map(k => `<option value="${k}" ${k === st.tipo ? "selected" : ""}>${t.types[k]}</option>`).join("")}</select></label>`;
    return `<form class="bk" novalidate>${sel}<div class="bk-dates">${isStay(st.tipo) ? dateFields(t, st) : dateFields(t, st) + '<span aria-hidden="true"></span>'}</div>${stepper(t, st)}${submitBtn(t, st)}
      <div class="bk-sum" aria-live="polite"></div><p class="bk-err" role="alert" hidden></p></form>`;
  }
  const seg = Object.keys(t.types).map(k =>
    `<div class="seg-opt"><input type="radio" name="tipo" id="full-${k}" value="${k}" ${k === st.tipo ? "checked" : ""}><label for="full-${k}">${t.types[k]}</label></div>`).join("");
  const second = st.tipo === "evento"
    ? `<label class="field"><span>${t.tipoEvento}</span><select name="tipoEvento">${Object.entries(t.evTypes).map(([k, v]) => `<option value="${k}" ${k === st.tipoEvento ? "selected" : ""}>${v}</option>`).join("")}</select></label>`
    : stepper(t, st);
  const rows = isStay(st.tipo)
    ? `<div class="bk-row">${dateFields(t, st)}</div><div class="bk-row">${stepper(t, st)}</div>`
    : `<div class="bk-row">${dateFields(t, st)}${second}</div>${st.tipo === "evento" ? `<div class="bk-row">${stepper(t, st)}</div>` : ""}`;
  const extras = `<fieldset class="extras"><legend>${t.extras}</legend><div class="extras-list">${CONFIG.extras.map(x =>
    `<label><input type="checkbox" name="extra" value="${x.id}" ${st.extras.includes(x.id) ? "checked" : ""}>${esc(x[lang])}</label>`).join("")}</div></fieldset>`;
  return `<form class="bk" novalidate>
    <fieldset class="seg"><legend>${t.type}</legend>${seg}</fieldset>
    ${rows}${extras}
    <label class="field"><span>${t.nota}</span><textarea name="nota" rows="2" placeholder="${t.notaPh}">${esc(st.nota)}</textarea></label>
    <div class="bk-sum" aria-live="polite"></div>
    <p class="bk-err" role="alert" hidden></p>
    ${submitBtn(t, st)}
    <p class="bk-fine">${t.fine}</p>
  </form>`;
}

const nights = st => (!st.llegada || !st.salida) ? 0 : Math.round((new Date(st.salida) - new Date(st.llegada)) / 864e5);
function estimate(st) {
  const p = CONFIG.prices, n = nights(st);
  if (st.tipo === "finca" && p.fincaPerNight && n > 0) return money(p.fincaPerNight * n);
  if (st.tipo === "habitacion" && p.habitacionPerNight && n > 0) return money(p.habitacionPerNight * n);
  if (st.tipo === "pasadia" && p.pasadiaPerPerson) return money(p.pasadiaPerPerson * st.personas);
  return "";
}
function summary(f) {
  const t = T[lang], st = f.state, bits = [];
  if (isStay(st.tipo) && nights(st) > 0) bits.push(t.nights(nights(st)));
  bits.push(t.people(st.personas));
  $(".bk-sum", f.el).innerHTML = `<span>${bits.join(", ")}</span><span>${estimate(st) || t.quote}</span>`;
}
function render(f) { f.el.innerHTML = formHTML(f); summary(f); }
function readInto(f) {
  const form = $("form", f.el), st = f.state;
  if (!form) return;
  ["llegada", "salida", "fecha", "tipoEvento", "nota"].forEach(n => { if (form[n]) st[n] = form[n].value; });
  if (form.personas) st.personas = Math.max(1, parseInt(form.personas.value, 10) || 1);
  if (!f.bar) st.extras = $$("input[name=extra]:checked", form).map(i => i.value);
}
function fmtDate(v) {
  if (!v) return "";
  const [y, m, d] = v.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(T[lang].locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}
function validate(f) {
  const t = T[lang], st = f.state, h = CONFIG.house, form = $("form", f.el);
  $$("[aria-invalid]", form).forEach(el => el.removeAttribute("aria-invalid"));
  const bad = (name, msg) => { const el = form[name]; if (el) { el.setAttribute("aria-invalid", "true"); el.focus(); } return msg; };
  if (isStay(st.tipo)) {
    if (!st.llegada) return bad("llegada", t.errDates);
    if (!st.salida) return bad("salida", t.errDates);
    if (nights(st) < 1) return bad("salida", t.errOrder);
    if (h.minNights && nights(st) < h.minNights) return bad("salida", t.errMin(h.minNights));
    if (st.tipo === "finca" && h.maxGuests && st.personas > h.maxGuests) return bad("personas", t.errMax(h.maxGuests));
  } else if (!st.fecha) return bad("fecha", t.errDate);
  return "";
}
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg; el.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 6000);
}
function submit(f) {
  readInto(f);
  const err = validate(f), box = $(".bk-err", f.el);
  box.hidden = !err; box.textContent = err;
  if (err) return;
  const t = T[lang], st = f.state;
  const text = t.msg({
    tipo: st.tipo, stay: isStay(st.tipo), typeLabel: t.msgType[st.tipo],
    llegada: fmtDate(st.llegada), salida: fmtDate(st.salida), nightsLabel: t.nights(nights(st)),
    fecha: fmtDate(st.fecha), evLabel: t.evTypes[st.tipoEvento].toLowerCase(), personas: st.personas,
    extras: st.extras.map(id => CONFIG.extras.find(x => x.id === id)?.[lang]).filter(Boolean),
    estimate: estimate(st), nota: (st.nota || "").trim(),
  });
  window.open(waLink(text), "_blank", "noopener");
}
function mountForm(el) {
  const f = { el, bar: el.dataset.booking === "bar", state: { tipo: "finca", llegada: "", salida: "", fecha: "", tipoEvento: "boda", personas: 10, nota: "", extras: [] } };
  forms.push(f);
  el.addEventListener("change", e => {
    if (e.target.name === "tipo") { readInto(f); f.state.tipo = e.target.value; if (f.state.tipo === "habitacion" && f.state.personas === 10) f.state.personas = 2; render(f); $("[name=tipo]" + (f.bar ? "" : `[value=${f.state.tipo}]`), el).focus(); return; }
    readInto(f);
    if (e.target.name === "llegada" && f.state.llegada) {
      const d = new Date(f.state.llegada); d.setDate(d.getDate() + 1);
      const next = d.toISOString().slice(0, 10), out = $("form", el).salida;
      out.min = next;
      if (!f.state.salida || f.state.salida < next) { out.value = next; f.state.salida = next; }
    }
    summary(f);
  });
  el.addEventListener("input", () => { readInto(f); summary(f); });
  el.addEventListener("click", e => {
    const b = e.target.closest("[data-step]"); if (!b) return;
    const i = $("form", el).personas;
    i.value = Math.max(1, (parseInt(i.value, 10) || 0) + +b.dataset.step);
    readInto(f); summary(f);
  });
  el.addEventListener("submit", e => { e.preventDefault(); submit(f); });
  render(f);
}
$$("[data-booking]").forEach(mountForm);

/* ---------- hero slideshow ---------- */
const hero = $(".hero"), slides = $$(".slide"), dots = $(".slide-dots"), pauseBtn = $(".slide-pause");
let si = 0, timer = null, paused = still;
slides.forEach((s, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.addEventListener("click", () => { go(i); restart(); });
  dots.append(b);
});
function go(i) {
  si = (i + slides.length) % slides.length;
  slides.forEach((s, k) => s.classList.toggle("is-on", k === si));
  $$("button", dots).forEach((b, k) => {
    b.removeAttribute("aria-current");
    if (k === si) { void b.offsetWidth; b.setAttribute("aria-current", "true"); }
  });
  $(".slide-name").textContent = slides[si].dataset[lang];
  $("img", slides[(si + 1) % slides.length]).loading = "eager";
}
function restart() { clearInterval(timer); if (!paused) timer = setInterval(() => go(si + 1), 6000); }
function setPaused(v) {
  paused = v; hero.classList.toggle("is-paused", v);
  pauseBtn.setAttribute("aria-label", v ? T[lang].play : T[lang].pause);
  $(".ico", pauseBtn).className = `ico ${v ? "ico--play" : "ico--pause"}`;
  if (v) clearInterval(timer); else { go(si + 1); restart(); }
}
pauseBtn.addEventListener("click", () => setPaused(!paused));
document.addEventListener("visibilitychange", () => { if (document.hidden) clearInterval(timer); else restart(); });

/* ---------- nav, mobile bar, time of day ---------- */
const nav = $("#nav"), mbar = $(".mbar");
new IntersectionObserver(([e]) => {
  nav.classList.toggle("is-solid", !e.isIntersecting);
  mbar.classList.toggle("is-on", !e.isIntersecting);
  if (e.isIntersecting) restart(); else clearInterval(timer);
}, { rootMargin: "-80px 0px 0px 0px" }).observe(hero);

const timeIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) document.body.dataset.time = e.target.dataset.time;
}), { rootMargin: "-50% 0px -50% 0px" });
$$("[data-time]").filter(el => el !== document.body).forEach(el => timeIO.observe(el));

/* ---------- menu ---------- */
const menu = $("#menu");
$("#menuOpen").addEventListener("click", () => menu.showModal());
$(".menu-close", menu).addEventListener("click", () => menu.close());
menu.addEventListener("click", e => { if (e.target.closest("a[href^='#'], [data-gallery]")) menu.close(); });

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
$$("[data-reveal]").forEach(el => io.observe(el));

/* ---------- coffee story ---------- */
const steps = $$(".step"), stageImgs = $$(".story-img");
const so = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const i = +e.target.dataset.stepI;
  steps.forEach((s, k) => s.classList.toggle("is-on", k === i));
  stageImgs.forEach((s, k) => s.classList.toggle("is-on", k === i));
}), { rootMargin: "-45% 0px -45% 0px" });
steps.forEach(s => so.observe(s));

/* ---------- gallery ---------- */
const PHOTOS = [
  "m-casa-piscina-1600", "m-vista-960", "m-aves-960", "m-museo-1600", "m-eventos-1600",
  ...["piscina-palmas", "corredor-mecedoras", "patio-largo", "sala", "glorieta", "habitacion-king",
    "kiosko-comedor-piscina", "corredor-jardin", "comedor", "hamacas", "habitacion-doble-cuadro", "billar-jardin",
    "patio-mosaico", "sala-cuero", "piscina-casa", "habitacion-principal", "cocina", "glorieta-vista",
    "corredor-hamaca", "habitacion-bano", "jardin-casa", "comedor-redondo", "habitacion-doble", "sendero-arboles",
    "corredor-banca", "bano", "patio-entrada", "habitacion-sencilla", "corredor-mecedoras-2", "bano-lavamanos",
    "habitacion-sencilla-jardin", "patio-entrada-2", "billar-corredor", "patio-largo-2"].map(n => n + "-1440"),
];
const lb = $("#lightbox"), lbImg = $("img", lb);
let cur = 0;
const altFor = n => `Hacienda Mónaco, ${n.replace(/^m-/, "").replace(/-\d+$/, "").replace(/-\d$/, "").replace(/-/g, " ")}`;
function show(i) {
  cur = (i + PHOTOS.length) % PHOTOS.length;
  lbImg.src = `img/${PHOTOS[cur]}.webp`; lbImg.alt = altFor(PHOTOS[cur]);
  $(".lb-count", lb).textContent = `${cur + 1} ${T[lang].of} ${PHOTOS.length}`;
  new Image().src = `img/${PHOTOS[(cur + 1) % PHOTOS.length]}.webp`;
}
$$("[data-gallery]").forEach(b => b.addEventListener("click", () => { show(0); lb.showModal(); }));
$(".lb-close", lb).onclick = () => lb.close();
$(".lb-prev", lb).onclick = () => show(cur - 1);
$(".lb-next", lb).onclick = () => show(cur + 1);
lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
document.addEventListener("keydown", e => {
  if (!lb.open) return;
  if (e.key === "ArrowRight") show(cur + 1);
  if (e.key === "ArrowLeft") show(cur - 1);
});
let sx = 0;
lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); });

/* ---------- i18n ---------- */
function applyLang(next) {
  lang = next;
  const t = T[lang];
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => {
    if (el.dataset.es == null) el.dataset.es = el.textContent;
    el.textContent = lang === "en" ? (EN[el.dataset.i18n] ?? el.dataset.es) : el.dataset.es;
  });
  $$("[data-i18n-html]").forEach(el => {
    if (el.dataset.esHtml == null) el.dataset.esHtml = el.innerHTML;
    el.innerHTML = lang === "en" ? (EN_HTML[el.dataset.i18nHtml] ?? el.dataset.esHtml) : el.dataset.esHtml;
  });
  const btn = $("#langToggle");
  btn.textContent = lang === "en" ? "ES" : "EN";
  btn.lang = lang === "en" ? "es" : "en";
  btn.setAttribute("aria-label", lang === "en" ? "Cambiar a español" : "Change language to English");
  lb.setAttribute("aria-label", t.gallery);
  $(".lb-close", lb).setAttribute("aria-label", t.close);
  $(".lb-prev", lb).setAttribute("aria-label", t.prev);
  $(".lb-next", lb).setAttribute("aria-label", t.next);
  $(".menu-close", menu).setAttribute("aria-label", t.closeMenu);
  $$(".wa-link").forEach(a => { a.href = waLink(t.hello); });
  $(".slide-name").textContent = slides[si].dataset[lang];
  $$("button", dots).forEach((b, k) => b.setAttribute("aria-label", `${t.photo}: ${slides[k].dataset[lang]}`));
  pauseBtn.setAttribute("aria-label", paused ? t.play : t.pause);
  forms.forEach(f => { readInto(f); render(f); });
  try { localStorage.setItem("hm-lang", lang); } catch {}
}
$("#langToggle").addEventListener("click", () => applyLang(lang === "en" ? "es" : "en"));

let start = "es";
try {
  const q = new URLSearchParams(location.search).get("lang");
  start = q || localStorage.getItem("hm-lang") || (navigator.language.toLowerCase().startsWith("es") ? "es" : "en");
} catch {}
applyLang(start === "en" ? "en" : "es");
go(0); if (paused) setPaused(true); else restart();
