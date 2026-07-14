"use client";

import { motion } from "framer-motion";
import { experiences, links } from "@/content/site";
import { asset } from "@/lib/asset";
import SectionHeading from "../ui/SectionHeading";

export default function Experiences() {
  return (
    <section
      id="eventos"
      className="relative bg-forest px-5 py-28 sm:px-8 sm:py-36"
    >
      <SectionHeading eyebrow={experiences.eyebrow} title={experiences.title} />

      <div className="mx-auto mt-16 grid max-w-7xl gap-5 sm:grid-cols-2">
        {experiences.items.map((item, i) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden rounded-3xl ${
              i === 0 || i === 3 ? "sm:row-span-1" : ""
            }`}
          >
            <div className="relative h-[340px] w-full overflow-hidden sm:h-[400px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(item.image)}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-7">
              <div className="mb-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-mist/20 bg-night/40 px-3 py-1 text-[11px] tracking-wide text-mist/80 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="font-display text-2xl font-light text-cream sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-mist/80">
                {item.body}
              </p>
              <a
                href={links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gold-light opacity-0 transition group-hover:opacity-100"
              >
                Consultar <span aria-hidden>→</span>
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
