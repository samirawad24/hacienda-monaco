"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/content/site";
import SectionHeading from "../ui/SectionHeading";

export default function Testimonials() {
  return (
    <section
      id="testimonios"
      className="relative overflow-hidden bg-gradient-to-b from-night to-forest px-5 py-28 sm:px-8 sm:py-36"
    >
      <SectionHeading eyebrow={testimonials.eyebrow} title={testimonials.title} />

      <div className="mx-auto mt-16 grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.items.map((t, i) => (
          <motion.blockquote
            key={t.author}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            className="glass flex flex-col rounded-3xl p-7"
          >
            <div className="mb-4 flex gap-0.5 text-gold-light">
              {Array.from({ length: 5 }).map((_, s) => (
                <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.3 5.8 20.9l1.6-6.8L2.2 8.9l6.9-.6z" />
                </svg>
              ))}
            </div>
            <p className="flex-1 font-display text-lg font-light italic leading-relaxed text-cream/95">
              “{t.quote}”
            </p>
            <footer className="mt-5 text-sm font-medium tracking-wide text-gold-light">
              — {t.author}
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
}
