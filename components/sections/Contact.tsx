"use client";

import { motion } from "framer-motion";
import { contact, links } from "@/content/site";
import { asset } from "@/lib/asset";
import Reveal from "../ui/Reveal";

const ctas = [
  {
    href: links.whatsapp,
    labelKey: "whatsappLabel" as const,
    sub: "Respuesta el mismo día",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.9-2 .2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5c-.2.2-.3.4-.1.7.2.3.9 1.4 1.9 2.3 1.3 1.1 2.3 1.4 2.6 1.6.2.1.4.1.5-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.5.3.1.3.1.7-.1 1.4Z" />
      </svg>
    ),
    primary: true,
  },
  {
    href: links.booking,
    labelKey: "bookingLabel" as const,
    sub: "Formulario en línea",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="5" width="16" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16" />
      </svg>
    ),
    primary: false,
  },
  {
    href: links.maps,
    labelKey: "mapsLabel" as const,
    sub: "A 10 km de Pereira",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    ),
    primary: false,
  },
];

export default function Contact() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-forest px-5 py-28 sm:px-8 sm:py-36"
    >
      {/* soft image accent */}
      <div className="pointer-events-none absolute inset-0 opacity-25">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/pasadia/atardecer.webp")}
          alt=""
          aria-hidden
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/80 via-forest/60 to-forest" />
      </div>

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold-light">
            {contact.eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display text-4xl font-light leading-[1.05] text-cream sm:text-6xl">
            {contact.title}
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-mist/85">
            {contact.body}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {ctas.map((c, i) => (
            <motion.a
              key={c.labelKey}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`group flex flex-col items-center gap-3 rounded-3xl p-7 transition ${
                c.primary
                  ? "bg-gold text-night hover:bg-gold-light"
                  : "glass text-cream hover:border-gold-light/50"
              }`}
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full ${
                  c.primary ? "bg-night/10" : "bg-gold/15 text-gold-light"
                }`}
              >
                {c.icon}
              </span>
              <span className="font-medium">{contact[c.labelKey]}</span>
              <span className={`text-xs ${c.primary ? "text-night/70" : "text-mist/60"}`}>
                {c.sub}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
