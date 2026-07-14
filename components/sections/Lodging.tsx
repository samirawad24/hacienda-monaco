"use client";

import { motion } from "framer-motion";
import { lodging, links } from "@/content/site";
import { asset } from "@/lib/asset";
import Reveal from "../ui/Reveal";

export default function Lodging() {
  return (
    <section
      id="alojamiento"
      className="relative overflow-hidden bg-gradient-to-b from-forest to-night px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div className="max-w-xl">
            <Reveal>
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold-light">
                {lodging.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-4xl font-light leading-[1.05] text-cream sm:text-5xl">
                {lodging.title}
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-lg leading-relaxed text-mist/80">
                {lodging.body}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="lg:justify-self-end">
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-night transition hover:bg-gold-light"
            >
              {lodging.cta.label} <span aria-hidden>→</span>
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {lodging.features.map((f, i) => (
            <motion.figure
              key={f.title}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl ${
                i === 0 ? "col-span-2 row-span-2 lg:col-span-2" : ""
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(f.image)}
                alt={f.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-transparent to-transparent" />
              <figcaption className="absolute bottom-4 left-5 font-display text-lg text-cream">
                {f.title}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
