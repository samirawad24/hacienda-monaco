"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gallery, galleryCategories } from "@/content/site";
import { asset } from "@/lib/asset";
import SectionHeading from "../ui/SectionHeading";

export default function Gallery() {
  const [filter, setFilter] = useState<string>("todas");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      filter === "todas"
        ? gallery
        : gallery.filter((p) => p.category === filter),
    [filter]
  );

  const close = useCallback(() => setLightbox(null), []);
  const next = useCallback(
    () => setLightbox((v) => (v === null ? v : (v + 1) % filtered.length)),
    [filtered.length]
  );
  const prev = useCallback(
    () => setLightbox((v) => (v === null ? v : (v - 1 + filtered.length) % filtered.length)),
    [filtered.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, next, prev]);

  return (
    <section id="galeria" className="relative bg-night px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading
        eyebrow="Galería"
        title="La finca en imágenes"
      />

      {/* filters */}
      <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
        {galleryCategories.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              filter === c.id
                ? "border-gold-light bg-gold text-night"
                : "border-mist/20 text-mist/75 hover:border-gold-light/60 hover:text-gold-light"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* masonry */}
      <motion.div layout className="masonry mx-auto mt-12 max-w-7xl">
        <AnimatePresence mode="popLayout">
          {filtered.map((photo, i) => (
            <motion.button
              layout
              key={photo.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.02, 0.3) }}
              onClick={() => setLightbox(i)}
              className="masonry-item group relative block w-full overflow-hidden rounded-2xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(photo.src)}
                alt={photo.alt}
                loading="lazy"
                className="w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-night/80 via-transparent to-transparent opacity-0 transition group-hover:opacity-100">
                <span className="p-4 text-sm text-cream">{photo.alt}</span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox !== null && filtered[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-night/90 p-4 backdrop-blur-md"
          >
            <button
              onClick={close}
              aria-label="Cerrar"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-forest/70 text-cream transition hover:bg-forest"
            >
              ✕
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Anterior"
              className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full bg-forest/60 text-2xl text-cream transition hover:bg-forest sm:left-8"
            >
              ‹
            </button>
            <motion.figure
              key={filtered[lightbox].src}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-5xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(filtered[lightbox].src)}
                alt={filtered[lightbox].alt}
                className="max-h-[80vh] w-auto rounded-2xl object-contain"
              />
              <figcaption className="mt-3 text-center text-sm text-mist/80">
                {filtered[lightbox].alt} · {lightbox + 1} / {filtered.length}
              </figcaption>
            </motion.figure>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Siguiente"
              className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full bg-forest/60 text-2xl text-cream transition hover:bg-forest sm:right-8"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
