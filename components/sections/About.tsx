"use client";

import { motion } from "framer-motion";
import { about } from "@/content/site";
import { asset } from "@/lib/asset";
import Reveal from "../ui/Reveal";

export default function About() {
  return (
    <section
      id="nosotros"
      className="relative overflow-hidden bg-gradient-to-b from-night to-forest px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* copy */}
        <div className="max-w-xl">
          <Reveal>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold-light">
              {about.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-4xl font-light leading-[1.05] text-cream sm:text-5xl">
              {about.title}
            </h2>
          </Reveal>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.15 + i * 0.08}>
              <p className="mt-5 leading-relaxed text-mist/80">{p}</p>
            </Reveal>
          ))}

          <div className="mt-10 grid grid-cols-3 gap-4">
            {about.stats.map((s, i) => (
              <Reveal key={s.label} delay={0.3 + i * 0.1}>
                <div className="glass-light rounded-2xl px-4 py-5 text-center">
                  <div className="font-display text-2xl text-gold-light sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-wide text-mist/60">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* montage */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {about.montage.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`overflow-hidden rounded-3xl ${
                i % 3 === 0 ? "row-span-2" : ""
              } ${i === 1 ? "mt-8" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(src)}
                alt="Hacienda Mónaco"
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
