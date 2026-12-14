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
    includesEs: "",   // e.g. "Piscina, almuerzo típico y zonas verdes."
    includesEn: "",
  },

  eventMaxGuests: null,

  // Optional extras shown as checkboxes. for: which booking types show it.
  // Example: { id: "almuerzo", es: "Almuerzo típico", en: "Local lunch", for: ["finca","pasadia"] }
  extras: [],

  links: {
    maps: "https://maps.app.goo.gl/Rs2EHXrqJMfVN9T86?g_st=aw",
    instagram: "https://www.instagram.com/_haciendamonaco",
    facebook: "https://www.facebook.com/haciendamonacopereira/",
    youtube: "https://www.youtube.com/@Monaco_pereira",
  },
};

/* ===================================================================== */

const EN = {
  "skip": "Skip to booking",
  "nav.casa": "The house", "nav.finca": "Whole finca", "nav.pasadia": "Day pass",
  "nav.eventos": "Events", "nav.galeria": "Photos", "nav.ubicacion": "Getting here",
  "cta.reservar": "Book", "cta.enviar": "Send booking on WhatsApp",
  "cta.finca": "Book the finca", "cta.pasadia": "Book a day pass", "cta.evento": "Get an event quote",
  "cta.reservar2": "Make my booking",
  "hero.kicker": "Coffee Region · 10 km from Pereira",
  "hero.title": "A hacienda house for your group, with a pool and the valley in front.",
  "hero.lede": "Rent the whole finca, come for the day or host your event. Fill in the booking and it goes straight to our WhatsApp.",
  "tab.finca": "Whole finca", "tab.pasadia": "Day pass", "tab.evento": "Event",
  "f.llegada": "Check-in", "f.salida": "Check-out", "f.fecha": "Date", "f.tipoEvento": "Type of event",
  "ev.boda": "Wedding", "ev.cumple": "Birthday", "ev.empresa": "Company or retreat", "ev.familia": "Family gathering", "ev.otro": "Other",
  "f.personas": "Guests", "f.nombre": "Your name", "f.nota": "Anything else (optional)",
  "f.notaPh": "Pets, arrival time, a question",
  "f.fine": "You pay nothing here. We reply on WhatsApp with availability and price.",
  "casa.kicker": "The house",
  "casa.title": "Long corridors, cane ceilings and fired-clay floors.",
  "casa.p1": "You walk in through a covered tile courtyard with flowers from the finca in every corner. The bedrooms sit on one side and the corridor to the pool runs along the other.",
  "casa.p2": "The corridors have rocking chairs, hammocks and a pool table. When it rains, your group stays outside and stays dry.",
  "cap.mecedoras": "The rocking-chair corridor", "cap.hamacas": "Hammocks facing the garden", "cap.billar": "Pool table and outdoor dining",
  "finca.kicker": "Whole finca", "finca.title": "The whole house for your group.",
  "finca.note": "Bedrooms with double and single beds, ceiling fans and closets. A full kitchen, a living room, two dining areas and the pool just for you.",
  "room.1": "Large double bed", "room.2": "Wooden bed and armchair", "room.3": "Two beds and a desk", "room.4": "Private bathroom",
  "room.5": "Two single beds", "room.6": "Single with a window", "room.7": "Opens onto the corridor",
  "sp.sala": "Living room", "sp.comedor": "Dining room", "sp.cocina": "Kitchen",
  "pas.kicker": "Day pass",
  "pas.title": "Leave Pereira in the morning and head back with a full day of sun on you.",
  "pas.p1": "Swim, eat lunch in the covered dining area, shoot pool or nap in a hammock. Kids get a whole lawn to run on.",
  "ev.kicker": "Events and weddings",
  "ev.title": "The covered courtyard handles the rain and the dance floor.",
  "ev.p1": "Set the long table in the courtyard, the ceremony on the lawn and the party in the corridor. The gazebo works for the couple's photos or the dessert table.",
  "ev.p2": "Tell us the date and how many guests you expect. We reply with what's included and the price.",
  "af.kicker": "Outside", "af.title": "Lawns, old trees and a gazebo for eating outdoors.",
  "gal.kicker": "Photos", "gal.title": "Walk the finca before you come.",
  "ub.kicker": "Getting here", "ub.title": "10 km from Pereira, in the Coffee Region.",
  "ub.p1": "We send you the exact location on WhatsApp once you confirm. You can park inside the finca.",
  "ub.maps": "Open in Google Maps",
  "close.title": "Got your date?", "close.p": "Fill in the booking in a minute and we'll answer on WhatsApp.",
  "foot.loc": "Pereira, Risaralda · Colombia",
};

const T = {
  es: {
    nights: n => `${n} ${n === 1 ? "noche" : "noches"}`, people: n => `${n} ${n === 1 ? "persona" : "personas"}`,
    quote: "Precio por cotizar", estimate: "Estimado", perNight: "por noche", perPerson: "por persona",
    errDates: "Elige la fecha de llegada y la de salida.", errOrder: "La salida tiene que ser después de la llegada.",
    errDate: "Elige la fecha.", errName: "Escribe tu nombre.", errMin: n => `La estadía mínima es de ${n} noches.`,
    errMax: n => `La finca recibe hasta ${n} personas.`, copied: "Copiamos tu reserva. Pégala en el chat de WhatsApp.",
    bedrooms: "Habitaciones", bathrooms: "Baños", guests: "Huéspedes", guestsVal: n => `Hasta ${n}`, minN: "Estadía mínima",
    pool: "Piscina", poolV: "Privada para tu grupo", games: "Juegos", gamesV: "Billar y prado", kitchen: "Cocina", kitchenV: "Equipada", parking: "Parqueadero", parkingV: "Dentro de la finca",
    hours: "Horario", types: { finca: "la finca completa", pasadia: "un pasadía", evento: "un evento" },
    evTypes: { boda: "boda", cumple: "cumpleaños", empresa: "evento de empresa o retiro", familia: "reunión familiar", otro: "evento" },
    msg: d => {
      let m = `Hola, Hacienda Mónaco. Quiero reservar ${d.typeLabel}.\n`;
      if (d.tipo === "finca") m += `Llegada: ${d.llegada}\nSalida: ${d.salida} (${d.nightsLabel})\n`;
      else m += `Fecha: ${d.fecha}\n`;
      if (d.tipo === "evento") m += `Tipo: ${d.evLabel}\n`;
      m += `Personas: ${d.personas}\n`;
      if (d.extras.length) m += `Extras: ${d.extras.join(", ")}\n`;
      if (d.estimate) m += `Estimado en la web: ${d.estimate}\n`;
      m += `Nombre: ${d.nombre}\n`;
      if (d.nota) m += `Nota: ${d.nota}\n`;
      return m + "¿Tienen disponibilidad?";
    },
    locale: "es-CO",
  },
  en: {
    nights: n => `${n} ${n === 1 ? "night" : "nights"}`, people: n => `${n} ${n === 1 ? "guest" : "guests"}`,
    quote: "Price on request", estimate: "Estimate", perNight: "per night", perPerson: "per person",
    errDates: "Pick a check-in and a check-out date.", errOrder: "Check-out has to be after check-in.",
    errDate: "Pick a date.", errName: "Add your name.", errMin: n => `Minimum stay is ${n} nights.`,
    errMax: n => `The finca sleeps up to ${n} guests.`, copied: "We copied your booking. Paste it into the WhatsApp chat.",
    bedrooms: "Bedrooms", bathrooms: "Bathrooms", guests: "Guests", guestsVal: n => `Up to ${n}`, minN: "Minimum stay",
    pool: "Pool", poolV: "Private for your group", games: "Games", gamesV: "Pool table and lawn", kitchen: "Kitchen", kitchenV: "Fully equipped", parking: "Parking", parkingV: "Inside the finca",
    hours: "Hours", types: { finca: "the whole finca", pasadia: "a day pass", evento: "an event" },
    evTypes: { boda: "wedding", cumple: "birthday", empresa: "company event or retreat", familia: "family gathering", otro: "event" },
    msg: d => {
      let m = `Hi Hacienda Mónaco, I'd like to book ${d.typeLabel}.\n`;
      if (d.tipo === "finca") m += `Check-in: ${d.llegada}\nCheck-out: ${d.salida} (${d.nightsLabel})\n`;
      else m += `Date: ${d.fecha}\n`;
      if (d.tipo === "evento") m += `Type: ${d.evLabel}\n`;
      m += `Guests: ${d.personas}\n`;
      if (d.extras.length) m += `Extras: ${d.extras.join(", ")}\n`;
      if (d.estimate) m += `Website estimate: ${d.estimate}\n`;
      m += `Name: ${d.nombre}\n`;
      if (d.nota) m += `Note: ${d.nota}\n`;
      return m + "Do you have availability?";
    },
    locale: "en-US",
  },
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lang = "es";

/* ---------- i18n ---------- */
function applyLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  $$("[data-i18n]").forEach(el => {
    if (!el.dataset.es) el.dataset.es = el.textContent;
    el.textContent = lang === "en" ? (EN[el.dataset.i18n] ?? el.dataset.es) : el.dataset.es;
  });
  $$("[data-i18n-ph]").forEach(el => {
    if (!el.dataset.esPh) el.dataset.esPh = el.placeholder;
    el.placeholder = lang === "en" ? (EN[el.dataset.i18nPh] ?? el.dataset.esPh) : el.dataset.esPh;
  });
  const btn = $("#langToggle");
  btn.textContent = lang === "en" ? "ES" : "EN";
  btn.setAttribute("aria-label", lang === "en" ? "Cambiar a español" : "Change language to English");
  try { localStorage.setItem("hm-lang", lang); } catch {}
  renderExtras(); renderFacts(); renderPasadia(); updateSummary();
}

/* ---------- facts + pasadia info from CONFIG ---------- */
function renderFacts() {
  const t = T[lang], h = CONFIG.house, items = [];
  if (h.bedrooms) items.push([t.bedrooms, h.bedrooms]);
  if (h.bathrooms) items.push([t.bathrooms, h.bathrooms]);
  if (h.maxGuests) items.push([t.guests, t.guestsVal(h.maxGuests)]);
  if (h.minNights) items.push([t.minN, t.nights(h.minNights)]);
  items.push([t.pool, t.poolV], [t.games, t.gamesV], [t.kitchen, t.kitchenV], [t.parking, t.parkingV]);
  $("#factsList").innerHTML = items.map(([k, v]) => `<li><b>${k}</b>${v}</li>`).join("");
}
function renderPasadia() {
  const p = CONFIG.pasadia, parts = [];
  if (p.hours) parts.push(`${T[lang].hours}: ${p.hours}.`);
  const inc = lang === "en" ? p.includesEn : p.includesEs;
  if (inc) parts.push(inc);
  $("#pasadiaInfo").textContent = parts.join(" ");
}

/* ---------- booking form ---------- */
const form = $("#reservar");
const tipo = () => form.tipo.value;

function renderExtras() {
  const box = $("#extras");
  const checked = new Set($$("input:checked", box).map(i => i.value));
  box.innerHTML = CONFIG.extras.filter(x => x.for.includes(tipo())).map(x =>
    `<label><input type="checkbox" name="extra" value="${x.id}" ${checked.has(x.id) ? "checked" : ""}>${lang === "en" ? x.en : x.es}</label>`).join("");
}

function showFor(t) {
  $$("[data-show]", form).forEach(el => { el.hidden = !el.dataset.show.split(" ").includes(t); });
  renderExtras(); updateSummary();
}

function nights() {
  const a = form.llegada.value, b = form.salida.value;
  if (!a || !b) return 0;
  return Math.round((new Date(b) - new Date(a)) / 864e5);
}
const money = n => new Intl.NumberFormat(T[lang].locale, { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

function estimate() {
  const p = CONFIG.prices, n = nights(), ppl = +form.personas.value || 0;
  if (tipo() === "finca" && p.fincaPerNight && n > 0) return money(p.fincaPerNight * n);
  if (tipo() === "pasadia" && p.pasadiaPerPerson && ppl > 0) return money(p.pasadiaPerPerson * ppl);
  return "";
}

function updateSummary() {
  const t = T[lang], ppl = +form.personas.value || 0, bits = [];
  if (tipo() === "finca" && nights() > 0) bits.push(t.nights(nights()));
  if (ppl) bits.push(t.people(ppl));
  const est = estimate();
  $("#summary").innerHTML = bits.length
    ? `${bits.join(" · ")}<br>${est ? `${t.estimate}: <strong>${est}</strong>` : t.quote}` : "";
}

function fmtDate(v) {
  if (!v) return "";
  const [y, m, d] = v.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(T[lang].locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

function validate() {
  const t = T[lang], h = CONFIG.house;
  $$("[aria-invalid]", form).forEach(el => el.removeAttribute("aria-invalid"));
  const bad = (el, msg) => { el.setAttribute("aria-invalid", "true"); el.focus(); return msg; };
  if (tipo() === "finca") {
    if (!form.llegada.value) return bad(form.llegada, t.errDates);
    if (!form.salida.value) return bad(form.salida, t.errDates);
    if (nights() < 1) return bad(form.salida, t.errOrder);
    if (h.minNights && nights() < h.minNights) return bad(form.salida, t.errMin(h.minNights));
    if (h.maxGuests && +form.personas.value > h.maxGuests) return bad(form.personas, t.errMax(h.maxGuests));
  } else if (!form.fecha.value) return bad(form.fecha, t.errDate);
  if (!form.nombre.value.trim()) return bad(form.nombre, t.errName);
  return "";
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg; el.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 6000);
}

function waLink(text) {
  return CONFIG.whatsappNumber
    ? `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`
    : CONFIG.whatsappFallback;
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const err = validate(), box = $("#formError");
  box.hidden = !err; box.textContent = err;
  if (err) return;
  const t = T[lang], ty = tipo();
  const text = t.msg({
    tipo: ty, typeLabel: t.types[ty],
    llegada: fmtDate(form.llegada.value), salida: fmtDate(form.salida.value), nightsLabel: t.nights(nights()),
    fecha: fmtDate(form.fecha.value), evLabel: t.evTypes[form.tipoEvento.value],
    personas: form.personas.value,
    extras: $$("input[name=extra]:checked", form).map(i => CONFIG.extras.find(x => x.id === i.value)[lang]),
    estimate: estimate(), nombre: form.nombre.value.trim(), nota: form.nota.value.trim(),
  });
  if (!CONFIG.whatsappNumber) {
    try { await navigator.clipboard.writeText(text); toast(t.copied); } catch {}
  }
  window.open(waLink(text), "_blank", "noopener");
});

form.addEventListener("change", e => { if (e.target.name === "tipo") showFor(tipo()); else updateSummary(); });
form.addEventListener("input", updateSummary);
$$("[data-step]", form).forEach(b => b.addEventListener("click", () => {
  const i = form.personas;
  i.value = Math.max(1, (+i.value || 0) + +b.dataset.step);
  updateSummary();
}));

// dates: no past days, check-out follows check-in
const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
const iso = today.toISOString().slice(0, 10);
[form.llegada, form.salida, form.fecha].forEach(i => { i.min = iso; });
form.llegada.addEventListener("change", () => {
  if (!form.llegada.value) return;
  const d = new Date(form.llegada.value); d.setDate(d.getDate() + 1);
  const next = d.toISOString().slice(0, 10);
  form.salida.min = next;
  if (!form.salida.value || form.salida.value < next) form.salida.value = next;
  updateSummary();
});

// section buttons pre-select the booking type
$$("[data-pick]").forEach(a => a.addEventListener("click", () => {
  const r = $(`input[name=tipo][value=${a.dataset.pick}]`, form);
  r.checked = true; showFor(a.dataset.pick);
}));

/* ---------- gallery + lightbox ---------- */
const PHOTOS = [
  "piscina-palmas", "corredor-mecedoras", "patio-largo", "sala", "glorieta", "habitacion-king",
  "kiosko-comedor-piscina", "corredor-jardin", "comedor", "hamacas", "habitacion-doble-cuadro", "billar-jardin",
  "patio-mosaico", "sala-cuero", "piscina-casa", "habitacion-principal", "cocina", "glorieta-vista",
  "corredor-hamaca", "habitacion-bano", "jardin-casa", "comedor-redondo", "habitacion-doble", "sendero-arboles",
  "corredor-banca", "bano", "patio-entrada", "habitacion-sencilla", "corredor-mecedoras-2", "bano-lavamanos",
  "habitacion-sencilla-jardin", "patio-entrada-2", "billar-corredor", "patio-largo-2",
];
const alt = n => "Hacienda Mónaco, " + n.replace(/-\d$/, "").replace(/-/g, " ");
$("#gal").innerHTML = PHOTOS.map((n, i) =>
  `<button type="button" data-i="${i}"><img loading="lazy" src="img/${n}-480.webp" width="480" height="640" alt="${alt(n)}"></button>`).join("");

const lb = $("#lightbox"), lbImg = $("img", lb);
let cur = 0;
const show = i => { cur = (i + PHOTOS.length) % PHOTOS.length; lbImg.src = `img/${PHOTOS[cur]}-1440.webp`; lbImg.alt = alt(PHOTOS[cur]); };
$("#gal").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; show(+b.dataset.i); lb.showModal(); });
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

/* ---------- links ---------- */
$("#mapsLink").href = CONFIG.links.maps;
$("#lnkIg").href = CONFIG.links.instagram;
$("#lnkFb").href = CONFIG.links.facebook;
$("#lnkYt").href = CONFIG.links.youtube;
const plainWa = () => waLink(lang === "en" ? "Hi Hacienda Mónaco, I have a question." : "Hola, Hacienda Mónaco. Tengo una pregunta.");
["#lnkWa", "#mbarWa"].forEach(s => $(s).addEventListener("click", e => { e.currentTarget.href = plainWa(); }));
$("#lnkWa").href = $("#mbarWa").href = CONFIG.whatsappFallback;

/* ---------- start ---------- */
$("#langToggle").addEventListener("click", () => applyLang(lang === "en" ? "es" : "en"));
let start = "es";
try {
  const q = new URLSearchParams(location.search).get("lang");
  start = q || localStorage.getItem("hm-lang") || (navigator.language.toLowerCase().startsWith("es") ? "es" : "en");
} catch {}
showFor(tipo());
applyLang(start === "en" ? "en" : "es");
