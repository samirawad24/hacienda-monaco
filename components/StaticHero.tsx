"use client";

import { motion } from "framer-motion";
import { hero, links } from "@/content/site";
import { asset } from "@/lib/asset";

/** Lightweight fallback hero for no-WebGL / reduced-motion / low-power devices.
 *  Preserves depth with layered parallax photos instead of a live 3D scene. */
export default function StaticHero() {
  return (
    <section
      id="tour"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/images/hero/vista-monaco.webp")}
        alt="Vista panorámica de Hacienda Mónaco"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-night/50 via-night/30 to-night" />
      <div className="vignette absolute inset-0" />
      <div className="grain absolute inset-0" />

      <div className="relative z-10 px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="mb-4 text-xs uppercase tracking-[0.35em] text-gold-light sm:text-sm"
        >
          {hero.eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 1 }}
          className="font-display text-5xl font-light leading-[0.95] text-cream sm:text-7xl lg:text-8xl"
        >
          Hacienda
          <br />
          <span className="text-gradient-gold italic">Mónaco</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mx-auto mt-6 max-w-xl text-base text-mist/90 sm:text-lg"
        >
          {hero.subtitle}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 1 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
        >
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-night transition hover:bg-gold-light"
          >
            {hero.ctaPrimary}
          </a>
          <a
            href="#nosotros"
            className="rounded-full border border-mist/30 px-7 py-3 text-sm font-medium text-cream transition hover:border-gold-light hover:text-gold-light"
          >
            Conocer la finca
          </a>
        </motion.div>
      </div>
    </section>
  );
}
