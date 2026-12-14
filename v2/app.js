/* =====================================================================
   CONFIG: fill these in when the owners send the details.
   Anything left as null or "" stays hidden or shows "por cotizar".
   ===================================================================== */
const CONFIG = {
  // WhatsApp number with country code, digits only. Example: "573001234567".
  // While empty, the form copies the message and opens the short link below.
  whatsappNumber: "",
  whatsappFallback: "https://wa.me/message/RD2JR42HZDJHG1",

  // Prices in Colombian pesos. null = "por cotizar".
  prices: {
    fincaPerNight: null,     // whole finca, per night
    pasadiaPerPerson: null,  // day pass, per person
  },

  house: {
    bedrooms: null,   // e.g. 7
    bathrooms: null,  // e.g. 5
    maxGuests: null,  // overnight capacity
    minNights: null,  // e.g. 2
  },

  pasadia: {
    hours: "",        // e.g. "9:00 a. m. a 5:00 p. m."
    includesEs: "",   // e.g. "Piscina, almuerzo y zonas verdes"
    includesEn: "",
  },

  eventMaxGuests: null,

  // Optional extras shown as checkboxes in the booking form.
  // Example: { id: "almuerzo", es: "Almuerzo típico", en: "Local lunch", for: ["finca","pasadia"] }
  extras: [],

  links: {
    maps: "https://maps.app.goo.gl/Rs2EHXrqJMfVN9T86?g_st=aw",
  },
};

/* ===================================================================== */

const EN = {
  "skip": "Skip to booking",
  "nav.finca": "The finca", "nav.cafe": "Coffee", "nav.naturaleza": "Flowers and birds", "nav.casa": "The house", "nav.planes": "Stays",
  "nav.llegar": "Getting here", "nav.fotos": "Photos", "nav.menu": "Menu",
  "cta.book": "Book", "cta.quote": "Get an event quote", "cta.fotos": "See all 34 photos",
  "hero.h": "Leave the noise in the city.",
  "hero.lead": "A former coffee finca 10 km from Pereira, just for your group.",
  "es.h": "You wake to birdsong, swim under palms and end the day with coffee you saw grow.",
  "cf.h": "From the coffee tree to your cup",
  "cf.lead": "Hacienda Mónaco was a coffee finca. On the tour we show you how coffee is made.",
  "cf.s1": "The tree", "cf.p1": "Coffee starts as a cherry that ripens from green to red.",
  "cf.s2": "The harvest", "cf.p2": "Pickers choose only the ripe cherries, by hand.",
  "cf.s3": "The roast", "cf.p3": "The dried bean meets the fire and takes on its color and smell.",
  "cf.s4": "The cup", "cf.p4": "Then a tinto on the corridor, looking at the mountains.",
  "nt.h": "Flowers and birds of the coffee region",
  "nt.lead": "We walk the garden with you and show you the tropical flowers and the birds that come to feed on them.",
  "nt.c1": "Hummingbird", "nt.c2": "Heliconia", "nt.c3": "Toucanet",
  "idx.h": "What's in the house",
  "pl.h": "Choose how to come",
  "tab.finca": "Stay", "tab.pasadia": "Day pass", "tab.evento": "Event",
  "finca.h": "The whole house for your group",
  "finca.p": "The bedrooms, kitchen, pool and lawns are yours for the whole stay.",
  "room.1": "Large double bed", "room.2": "Wooden bed and wardrobe", "room.3": "Private bathroom", "room.4": "Two beds and a desk",
  "room.5": "Two single beds", "room.6": "Single with a window", "room.7": "Opens onto the corridor",
  "pas.h": "A day of pool and lawns",
  "pas.p": "Arrive in the morning, swim, have lunch by the pool and head back to Pereira in the afternoon.",
  "ev.h": "Weddings, birthdays and company days",
  "ev.p": "The covered courtyard handles the rain, the lawn takes the ceremony and the corridor takes the party.",
  "ll.h": "Getting here", "ll.d1": "Distance", "ll.v1": "10 km from Pereira, Risaralda", "ll.d2": "Parking", "ll.v2": "Inside the finca",
  "ll.d3": "Exact location", "ll.v3": "We send it on WhatsApp once you confirm.", "ll.maps": "Open in Google Maps",
  "rs.h": "Save your date", "rs.lead": "We reply on WhatsApp with availability and price.",
  "foot.loc": "Pereira, Risaralda, Colombia", "foot.credits": "Coffee, flower and bird photos:",
};

const SPACES = [
  { es: ["Habitaciones", "Camas dobles y sencillas, ventilador y closet."], en: ["Bedrooms", "Double and single beds, fans and closets."], count: () => CONFIG.house.bedrooms },
  { es: ["Corredores", "Mecedoras y hamacas bajo techo de esterilla."], en: ["Corridors", "Rocking chairs and hammocks under cane."] },
  { es: ["Piscina", "Entre palmas, con las montañas enfrente."], en: ["Pool", "Among palms, facing the mountains."] },
  { es: ["Sala y comedores", "Sofás, dos mesas adentro y una junto a la piscina."], en: ["Living and dining", "Sofas, two tables inside and one by the pool."] },
  { es: ["Cocina", "Estufa con horno y doble lavaplatos."], en: ["Kitchen", "A stove with oven and a double sink."] },
  { es: ["Billar", "En el corredor, junto al comedor exterior."], en: ["Pool table", "On the corridor, by the outdoor dining."] },
  { es: ["Patio cubierto", "Baldosa y mosaico bajo techo traslúcido."], en: ["Covered courtyard", "Tile and mosaic under a clear roof."] },
  { es: ["Glorieta", "Mesa para ocho en medio del prado."], en: ["Gazebo", "A table for eight out on the lawn."] },
];

const T = {
  es: {
    type: "Qué quieres reservar", types: { finca: "Finca", pasadia: "Pasadía", evento: "Evento" },
    llegada: "Llegada", salida: "Salida", fecha: "Fecha", tipoEvento: "Tipo de evento", personas: "Personas",
    extras: "Extras", nota: "Algo más (opcional)", notaPh: "Mascotas, hora de llegada, una pregunta",
    evTypes: { boda: "Boda", cumple: "Cumpleaños", empresa: "Empresa o retiro", familia: "Reunión familiar", otro: "Otro" },
    submit: "Reservar por WhatsApp", submitEv: "Cotizar por WhatsApp",
    fine: "No cobramos nada aquí.", less: "Menos personas", more: "Más personas",
    nights: n => `${n} ${n === 1 ? "noche" : "noches"}`, people: n => `${n} ${n === 1 ? "persona" : "personas"}`,
    quote: "Precio por cotizar",
    errDates: "Elige la llegada y la salida.", errOrder: "La salida va después de la llegada.",
    errDate: "Elige la fecha.", errMin: n => `La estadía mínima es de ${n} noches.`, errMax: n => `La finca recibe hasta ${n} personas.`,
    copied: "Copiamos tu reserva. Pégala en el chat de WhatsApp.",
    f: { bedrooms: "Habitaciones", bathrooms: "Baños", maxGuests: "Huéspedes", minNights: "Estadía mínima", price: "Precio", hours: "Horario", includes: "Incluye", eventMax: "Invitados" },
    upTo: n => `Hasta ${n}`, perNight: "por noche", perPerson: "por persona",
    msgType: { finca: "la finca completa", pasadia: "un pasadía", evento: "un evento" },
    msg: d => [
      `Hola, Hacienda Mónaco. Quiero reservar ${d.typeLabel}.`,
      d.tipo === "finca" ? `Llegada: ${d.llegada}\nSalida: ${d.salida} (${d.nightsLabel})` : `Fecha: ${d.fecha}`,
      d.tipo === "evento" && `Tipo: ${d.evLabel}`,
      `Personas: ${d.personas}`,
      d.extras.length && `Extras: ${d.extras.join(", ")}`,
      d.estimate && `Estimado en la web: ${d.estimate}`,
      d.nota && `Nota: ${d.nota}`,
      "¿Tienen disponibilidad?",
    ].filter(Boolean).join("\n"),
    hello: "Hola, Hacienda Mónaco. Tengo una pregunta.",
    gallery: "Fotos de la finca", close: "Cerrar", prev: "Anterior", next: "Siguiente", of: "de", pause: "Pausar fotos", play: "Reanudar fotos", photo: "Foto", closeMenu: "Cerrar menú", plan: "Plan",
    locale: "es-CO",
  },
  en: {
    type: "What to book", types: { finca: "Stay", pasadia: "Day pass", evento: "Event" },
    llegada: "Check-in", salida: "Check-out", fecha: "Date", tipoEvento: "Type of event", personas: "Guests",
    extras: "Extras", nota: "Anything else (optional)", notaPh: "Pets, arrival time, a question",
    evTypes: { boda: "Wedding", cumple: "Birthday", empresa: "Company or retreat", familia: "Family gathering", otro: "Other" },
    submit: "Book on WhatsApp", submitEv: "Get a quote on WhatsApp",
    fine: "You pay nothing here.", less: "Fewer guests", more: "More guests",
    nights: n => `${n} ${n === 1 ? "night" : "nights"}`, people: n => `${n} ${n === 1 ? "guest" : "guests"}`,
    quote: "Price on request",
    errDates: "Pick check-in and check-out.", errOrder: "Check-out comes after check-in.",
    errDate: "Pick a date.", errMin: n => `Minimum stay is ${n} nights.`, errMax: n => `The finca sleeps up to ${n} guests.`,
    copied: "We copied your booking. Paste it into the WhatsApp chat.",
    f: { bedrooms: "Bedrooms", bathrooms: "Bathrooms", maxGuests: "Guests", minNights: "Minimum stay", price: "Price", hours: "Hours", includes: "Includes", eventMax: "Guests" },
    upTo: n => `Up to ${n}`, perNight: "per night", perPerson: "per person",
    msgType: { finca: "the whole finca", pasadia: "a day pass", evento: "an event" },
    msg: d => [
      `Hi Hacienda Mónaco, I'd like to book ${d.typeLabel}.`,
      d.tipo === "finca" ? `Check-in: ${d.llegada}\nCheck-out: ${d.salida} (${d.nightsLabel})` : `Date: ${d.fecha}`,
      d.tipo === "evento" && `Type: ${d.evLabel}`,
      `Guests: ${d.personas}`,
      d.extras.length && `Extras: ${d.extras.join(", ")}`,
      d.estimate && `Website estimate: ${d.estimate}`,
      d.nota && `Note: ${d.nota}`,
      "Do you have availability?",
    ].filter(Boolean).join("\n"),
    hello: "Hi Hacienda Mónaco, I have a question.",
    gallery: "Photos of the finca", close: "Close", prev: "Previous", next: "Next", of: "of", pause: "Pause photos", play: "Play photos", photo: "Photo", closeMenu: "Close menu", plan: "Plan",
    locale: "en-US",
  },
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let lang = "es";
document.documentElement.classList.add("js");

const money = n => new Intl.NumberFormat(T[lang].locale, { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);
const todayIso = (() => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); })();
const waLink = text => CONFIG.whatsappNumber
  ? `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`
  : CONFIG.whatsappFallback;

/* ---------- booking forms ---------- */
const forms = []; // { el, full, state }

function formHTML(id, full, st, bar) {
  const t = T[lang], ty = st.tipo;
  if (bar) {
    const sel = `<label class="field"><span>${t.plan}</span><select name="tipo">${Object.keys(t.types).map(k => `<option value="${k}" ${k === ty ? "selected" : ""}>${t.types[k]}</option>`).join("")}</select></label>`;
    const d = ty === "finca"
      ? `<div class="bk-dates"><label class="field"><span>${t.llegada}</span><input type="date" name="llegada" min="${todayIso}" value="${st.llegada}"></label><label class="field"><span>${t.salida}</span><input type="date" name="salida" min="${st.llegada || todayIso}" value="${st.salida}"></label></div>`
      : `<label class="field"><span>${t.fecha}</span><input type="date" name="fecha" min="${todayIso}" value="${st.fecha}"></label>`;
    return `<form class="bk" novalidate>${sel}${d}${stepper(t, st)}
      <button class="btn btn--primary btn--block" type="submit"><span class="ico ico--wa" aria-hidden="true"></span>${ty === "evento" ? t.submitEv : t.submit}</button>
      <div class="bk-sum" aria-live="polite"></div><p class="bk-err" role="alert" hidden></p></form>`;
  }
  const seg = Object.keys(t.types).map(k =>
    `<div class="seg-opt"><input type="radio" name="tipo" id="${id}-${k}" value="${k}" ${k === ty ? "checked" : ""}><label for="${id}-${k}">${t.types[k]}</label></div>`).join("");
  const dates = ty === "finca"
    ? `<div class="bk-row">
        <label class="field"><span>${t.llegada}</span><input type="date" name="llegada" min="${todayIso}" value="${st.llegada}"></label>
        <label class="field"><span>${t.salida}</span><input type="date" name="salida" min="${st.llegada || todayIso}" value="${st.salida}"></label>
       </div>`
    : `<div class="bk-row">
        <label class="field"><span>${t.fecha}</span><input type="date" name="fecha" min="${todayIso}" value="${st.fecha}"></label>
        ${ty === "evento"
          ? `<label class="field"><span>${t.tipoEvento}</span><select name="tipoEvento">${Object.entries(t.evTypes).map(([k, v]) => `<option value="${k}" ${k === st.tipoEvento ? "selected" : ""}>${v}</option>`).join("")}</select></label>`
          : stepper(t, st)}
       </div>`;
  const ppl = ty === "pasadia" ? "" : `<div class="bk-row">${stepper(t, st)}</div>`;
  const ex = CONFIG.extras.filter(x => x.for.includes(ty));
  const extras = full && ex.length
    ? `<fieldset class="extras"><legend class="visually-hidden">${t.extras}</legend>${ex.map(x =>
        `<label><input type="checkbox" name="extra" value="${x.id}" ${st.extras.includes(x.id) ? "checked" : ""}>${esc(x[lang])}</label>`).join("")}</fieldset>` : "";
  const note = full
    ? `<label class="field"><span>${t.nota}</span><textarea name="nota" rows="2" placeholder="${t.notaPh}">${esc(st.nota)}</textarea></label>` : "";
  return `<form class="bk" novalidate>
    <fieldset class="seg"><legend>${t.type}</legend>${seg}</fieldset>
    ${dates}${ppl}${extras}${note}
    <div class="bk-sum" aria-live="polite"></div>
    <p class="bk-err" role="alert" hidden></p>
    <button class="btn btn--primary btn--block" type="submit"><span class="ico ico--wa" aria-hidden="true"></span>${ty === "evento" ? t.submitEv : t.submit}</button>
    <p class="bk-fine">${t.fine}</p>
  </form>`;
}
function stepper(t, st) {
  return `<label class="field"><span>${t.personas}</span><span class="stepper">
    <button type="button" data-step="-1" aria-label="${t.less}">−</button>
    <input type="number" name="personas" value="${st.personas}" min="1" inputmode="numeric">
    <button type="button" data-step="1" aria-label="${t.more}">+</button></span></label>`;
}

function nights(st) {
  if (!st.llegada || !st.salida) return 0;
  return Math.round((new Date(st.salida) - new Date(st.llegada)) / 864e5);
}
function estimate(st) {
  const p = CONFIG.prices, n = nights(st);
  if (st.tipo === "finca" && p.fincaPerNight && n > 0) return money(p.fincaPerNight * n);
  if (st.tipo === "pasadia" && p.pasadiaPerPerson && st.personas > 0) return money(p.pasadiaPerPerson * st.personas);
  return "";
}
function summary(f) {
  const t = T[lang], st = f.state, bits = [];
  if (st.tipo === "finca" && nights(st) > 0) bits.push(t.nights(nights(st)));
  bits.push(t.people(st.personas));
  const est = estimate(st);
  $(".bk-sum", f.el).innerHTML = `<span>${bits.join(", ")}</span>${est ? `<span class="figure">${est}</span>` : `<span>${t.quote}</span>`}`;
}

function render(f) {
  const id = f.el.dataset.booking;
  f.el.innerHTML = formHTML(id, f.full, f.state, f.bar);
  summary(f);
}

function readInto(f) {
  const form = $("form", f.el), st = f.state;
  ["llegada", "salida", "fecha", "tipoEvento", "nota"].forEach(n => { if (form[n]) st[n] = form[n].value; });
  if (form.personas) st.personas = Math.max(1, parseInt(form.personas.value, 10) || 1);
  st.extras = $$("input[name=extra]:checked", form).map(i => i.value);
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
  if (st.tipo === "finca") {
    if (!st.llegada) return bad("llegada", t.errDates);
    if (!st.salida) return bad("salida", t.errDates);
    if (nights(st) < 1) return bad("salida", t.errOrder);
    if (h.minNights && nights(st) < h.minNights) return bad("salida", t.errMin(h.minNights));
    if (h.maxGuests && st.personas > h.maxGuests) return bad("personas", t.errMax(h.maxGuests));
  } else if (!st.fecha) return bad("fecha", t.errDate);
  return "";
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg; el.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 6000);
}

async function submit(f) {
  readInto(f);
  const err = validate(f), box = $(".bk-err", f.el);
  box.hidden = !err; box.textContent = err;
  if (err) return;
  const t = T[lang], st = f.state;
  const text = t.msg({
    tipo: st.tipo, typeLabel: t.msgType[st.tipo],
    llegada: fmtDate(st.llegada), salida: fmtDate(st.salida), nightsLabel: t.nights(nights(st)),
    fecha: fmtDate(st.fecha), evLabel: t.evTypes[st.tipoEvento].toLowerCase(),
    personas: st.personas,
    extras: st.extras.map(id => CONFIG.extras.find(x => x.id === id)?.[lang]).filter(Boolean),
    estimate: estimate(st), nota: (st.nota || "").trim(),
  });
  if (!CONFIG.whatsappNumber) {
    try { await navigator.clipboard.writeText(text); toast(t.copied); } catch {}
  }
  window.open(waLink(text), "_blank", "noopener");
}

function mountForm(el) {
  const f = { el, full: el.dataset.booking === "full", bar: el.dataset.booking === "bar", state: { tipo: "finca", llegada: "", salida: "", fecha: "", tipoEvento: "boda", personas: 10, nota: "", extras: [] } };
  forms.push(f);
  el.addEventListener("change", e => {
    if (e.target.name === "tipo") { readInto(f); f.state.tipo = e.target.value; render(f); $(`[name=tipo]${f.bar ? "" : `[value=${f.state.tipo}]`}`, el).focus(); return; }
    if (e.target.name === "llegada") {
      readInto(f);
      if (f.state.llegada) {
        const d = new Date(f.state.llegada); d.setDate(d.getDate() + 1);
        const next = d.toISOString().slice(0, 10), out = $("form", el).salida;
        out.min = next;
        if (!f.state.salida || f.state.salida < next) { out.value = next; f.state.salida = next; }
      }
    }
    readInto(f); summary(f);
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

// plan buttons pick the type in the closing form
$$("[data-pick]").forEach(a => a.addEventListener("click", () => {
  const f = forms.find(x => x.full);
  readInto(f); f.state.tipo = a.dataset.pick; render(f);
}));

/* ---------- index + facts from CONFIG ---------- */
function renderSpaces() {
  $("#spaces").innerHTML = SPACES.map(s => {
    const [name, line] = s[lang], c = s.count?.();
    return `<li><span class="name">${c ? `<span class="figure">${c}</span> ` : ""}${name}</span><span class="line">${line}</span></li>`;
  }).join("");
}
function renderFacts() {
  const t = T[lang], h = CONFIG.house, p = CONFIG.prices, pa = CONFIG.pasadia;
  const rows = {
    finca: [
      h.bedrooms && [t.f.bedrooms, h.bedrooms], h.bathrooms && [t.f.bathrooms, h.bathrooms],
      h.maxGuests && [t.f.maxGuests, t.upTo(h.maxGuests)], h.minNights && [t.f.minNights, t.nights(h.minNights)],
      p.fincaPerNight && [t.f.price, `${money(p.fincaPerNight)} ${t.perNight}`],
    ],
    pasadia: [
      pa.hours && [t.f.hours, pa.hours], (lang === "en" ? pa.includesEn : pa.includesEs) && [t.f.includes, lang === "en" ? pa.includesEn : pa.includesEs],
      p.pasadiaPerPerson && [t.f.price, `${money(p.pasadiaPerPerson)} ${t.perPerson}`],
    ],
    evento: [CONFIG.eventMaxGuests && [t.f.eventMax, t.upTo(CONFIG.eventMaxGuests)]],
  };
  $$("[data-facts]").forEach(dl => {
    dl.innerHTML = rows[dl.dataset.facts].filter(Boolean).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  });
}

/* ---------- switcher ---------- */
const tabs = $$("[role=tab]"), panels = $$("[role=tabpanel]");
function selectTab(tab, focus) {
  tabs.forEach(t => { const on = t === tab; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
  panels.forEach(p => { p.hidden = p.id !== tab.getAttribute("aria-controls"); });
  if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", e => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
  });
});
selectTab(tabs[0]);

/* ---------- gallery ---------- */
const PHOTOS = [
  "piscina-palmas", "corredor-mecedoras", "patio-largo", "sala", "glorieta", "habitacion-king",
  "kiosko-comedor-piscina", "corredor-jardin", "comedor", "hamacas", "habitacion-doble-cuadro", "billar-jardin",
  "patio-mosaico", "sala-cuero", "piscina-casa", "habitacion-principal", "cocina", "glorieta-vista",
  "corredor-hamaca", "habitacion-bano", "jardin-casa", "comedor-redondo", "habitacion-doble", "sendero-arboles",
  "corredor-banca", "bano", "patio-entrada", "habitacion-sencilla", "corredor-mecedoras-2", "bano-lavamanos",
  "habitacion-sencilla-jardin", "patio-entrada-2", "billar-corredor", "patio-largo-2",
];
const lb = $("#lightbox"), lbImg = $("img", lb);
let cur = 0;
const altFor = n => `Hacienda Mónaco, ${n.replace(/-\d$/, "").replace(/-/g, " ")}`;
function show(i) {
  cur = (i + PHOTOS.length) % PHOTOS.length;
  lbImg.src = `img/${PHOTOS[cur]}-1440.webp`; lbImg.alt = altFor(PHOTOS[cur]);
  $(".lb-count", lb).textContent = `${cur + 1} ${T[lang].of} ${PHOTOS.length}`;
  new Image().src = `img/${PHOTOS[(cur + 1) % PHOTOS.length]}-1440.webp`;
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

/* ---------- motion helpers ---------- */
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  const next = $("img", slides[(si + 1) % slides.length]); next.loading = "eager";
}
function restart() { clearInterval(timer); if (!paused) timer = setInterval(() => go(si + 1), 6000); }
function setPaused(v) {
  paused = v; hero.classList.toggle("is-paused", v);
  const t = T[lang];
  pauseBtn.setAttribute("aria-label", v ? t.play : t.pause);
  $(".ico", pauseBtn).className = `ico ${v ? "ico--play" : "ico--pause"}`;
  if (v) clearInterval(timer); else { go(si + 1); restart(); }
}
pauseBtn.addEventListener("click", () => setPaused(!paused));
document.addEventListener("visibilitychange", () => { if (document.hidden) clearInterval(timer); else restart(); });
new IntersectionObserver(([e]) => { if (!e.isIntersecting) clearInterval(timer); else restart(); }).observe(hero);

/* ---------- nav and mobile bar ---------- */
const nav = $("#nav"), mbar = $(".mbar");
new IntersectionObserver(([e]) => {
  nav.classList.toggle("is-solid", !e.isIntersecting);
  mbar.classList.toggle("is-on", !e.isIntersecting);
}, { rootMargin: "-80px 0px 0px 0px", threshold: 0.12 }).observe(hero);

/* ---------- menu ---------- */
const menu = $("#menu");
$("#menuOpen").addEventListener("click", () => menu.showModal());
$(".menu-close", menu).addEventListener("click", () => menu.close());
menu.addEventListener("click", e => {
  const link = e.target.closest("a[href^='#'], [data-gallery]");
  if (link) menu.close();
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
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
stageImgs.forEach(f => { $("img", f).loading = "eager"; });

/* ---------- i18n ---------- */
function applyLang(next) {
  lang = next;
  const t = T[lang];
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => {
    if (el.dataset.es == null) el.dataset.es = el.textContent;
    el.textContent = lang === "en" ? (EN[el.dataset.i18n] ?? el.dataset.es) : el.dataset.es;
  });
  const btn = $("#langToggle");
  btn.textContent = lang === "en" ? "ES" : "EN";
  btn.lang = lang === "en" ? "es" : "en";
  btn.setAttribute("aria-label", lang === "en" ? "Cambiar a español" : "Change language to English");
  lb.setAttribute("aria-label", t.gallery);
  $(".lb-close", lb).setAttribute("aria-label", t.close);
  $(".lb-prev", lb).setAttribute("aria-label", t.prev);
  $(".lb-next", lb).setAttribute("aria-label", t.next);
  $$(".wa-link").forEach(a => { a.href = waLink(t.hello); });
  $(".slide-name").textContent = slides[si].dataset[lang];
  $$("button", dots).forEach((b, k) => b.setAttribute("aria-label", `${t.photo}: ${slides[k].dataset[lang]}`));
  pauseBtn.setAttribute("aria-label", paused ? t.play : t.pause);
  $(".menu-close", menu).setAttribute("aria-label", t.closeMenu);
  forms.forEach(f => { if ($("form", f.el)) readInto(f); render(f); });
  renderSpaces(); renderFacts();
  try { localStorage.setItem("hm-lang", lang); } catch {}
}
$("#langToggle").addEventListener("click", () => applyLang(lang === "en" ? "es" : "en"));
$("#mapsLink").href = CONFIG.links.maps;

let start = "es";
try {
  const q = new URLSearchParams(location.search).get("lang");
  start = q || localStorage.getItem("hm-lang") || (navigator.language.toLowerCase().startsWith("es") ? "es" : "en");
} catch {}
applyLang(start === "en" ? "en" : "es");
go(0); if (paused) setPaused(true); else restart();
