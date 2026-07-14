"use client";

import { Canvas } from "@react-three/fiber";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import Scene from "./scene/Scene";
import Minimap from "./scene/Minimap";
import { journey } from "@/lib/journey";
import { chapters, hero, links } from "@/content/site";
import { asset } from "@/lib/asset";

const SCROLL_VH = 560; // total scroll length of the pinned section

/** The pinned, scroll-driven 3D journey. Occupies ~5.6 viewport heights of scroll,
 *  translating scroll offset into camera progress along the farm path.
 *  Only mounted for WebGL-capable, non-reduced-motion devices. */
export default function FarmExperience({ tier }: { tier: "high" | "low" }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [heroGone, setHeroGone] = useState(false);
  const [mode, setMode] = useState<"scroll" | "tour" | "explore">("scroll");
  const [openPanel, setOpenPanel] = useState<number | null>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      if (journey.mode === "scroll") journey.progress = p;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Derive UI state (caption + hero fade) from journey.progress every frame so
  // it stays correct whether progress comes from scroll, tour, or explore.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = journey.progress;
      const idx = Math.min(chapters.length - 1, Math.floor(p * chapters.length));
      setActiveChapter((prev) => (prev === idx ? prev : idx));
      setHeroGone((prev) => {
        const gone = p > 0.05;
        return prev === gone ? prev : gone;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      journey.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      journey.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const startTour = useCallback(() => {
    journey.mode = "tour";
    journey.tourT = journey.progress;
    setMode("tour");
    setOpenPanel(null);
  }, []);

  const stopTour = useCallback(() => {
    journey.mode = "scroll";
    setMode("scroll");
  }, []);

  const toggleExplore = useCallback(() => {
    if (mode === "explore") {
      journey.mode = "scroll";
      setMode("scroll");
    } else {
      journey.mode = "explore";
      setMode("explore");
    }
  }, [mode]);

  // in explore mode, drive progress with wheel / arrow without page scroll
  useEffect(() => {
    if (mode !== "explore") return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      journey.progress = Math.min(1, Math.max(0, journey.progress + e.deltaY * 0.0006));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp")
        journey.progress = Math.min(1, journey.progress + 0.04);
      if (e.key === "ArrowLeft" || e.key === "ArrowDown")
        journey.progress = Math.max(0, journey.progress - 0.04);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [mode]);

  return (
    <section
      ref={wrapRef}
      id="tour"
      style={{ height: `${SCROLL_VH}vh` }}
      className="relative"
      aria-label="Recorrido 3D de Hacienda Mónaco"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Canvas
          camera={{ fov: 58, near: 0.1, far: 500, position: [0, 3, 60] }}
          dpr={tier === "high" ? [1, 1.8] : [1, 1.3]}
          gl={{ antialias: tier === "high", powerPreference: "high-performance" }}
          onCreated={() => setEntered(true)}
        >
          <Scene tier={tier} onOpenChapter={setOpenPanel} />
        </Canvas>

        {/* cinematic overlays */}
        <div className="vignette pointer-events-none absolute inset-0" />
        <div className="grain pointer-events-none absolute inset-0" />

        {/* entrance / hero copy over the scene, fades as you scroll into chapter 1 */}
        <HeroOverlay onTour={startTour} visible={mode === "scroll" && !heroGone} />

        {/* chapter caption rail */}
        <ChapterRail
          active={activeChapter}
          show={mode !== "explore" && (heroGone || mode === "tour")}
        />

        {/* HUD: mode controls + minimap */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-end gap-4 sm:bottom-8">
          <div className="pointer-events-auto flex items-center gap-2">
            {mode === "tour" ? (
              <button onClick={stopTour} className="hud-btn">
                <PauseIcon /> Detener tour
              </button>
            ) : (
              <button onClick={startTour} className="hud-btn">
                <PlayIcon /> Tour guiado
              </button>
            )}
            <button
              onClick={toggleExplore}
              className={`hud-btn ${mode === "explore" ? "hud-btn--active" : ""}`}
            >
              <CompassIcon /> {mode === "explore" ? "Explorando" : "Explorar libre"}
            </button>
          </div>
        </div>

        <div className="pointer-events-none absolute right-4 top-24 z-20 hidden sm:block">
          <div className="pointer-events-auto">
            <Minimap />
          </div>
        </div>

        {/* explore hint */}
        <AnimatePresence>
          {mode === "explore" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute left-1/2 top-24 z-20 -translate-x-1/2 rounded-full glass-light px-4 py-1.5 text-xs text-mist"
            >
              Usa la rueda o las flechas para recorrer · toca un marco para ver más
            </motion.div>
          )}
        </AnimatePresence>

        {/* chapter detail panel */}
        <AnimatePresence>
          {openPanel !== null && (
            <ChapterPanel index={openPanel} onClose={() => setOpenPanel(null)} />
          )}
        </AnimatePresence>

        {/* loading shimmer until first frame */}
        <AnimatePresence>
          {!entered && (
            <motion.div
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 z-30 flex items-center justify-center bg-night"
            >
              <div className="text-center">
                <div className="mx-auto mb-4 h-px w-16 animate-pulse bg-gold" />
                <p className="font-display text-lg italic text-mist">
                  Entrando a la hacienda…
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        .hud-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          border-radius: 9999px;
          border: 1px solid rgba(214, 228, 219, 0.16);
          background: rgba(10, 20, 16, 0.6);
          backdrop-filter: blur(12px);
          padding: 0.55rem 1.05rem;
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.01em;
          color: #f2ecdf;
          transition: all 0.25s ease;
        }
        .hud-btn:hover {
          border-color: rgba(228, 201, 137, 0.6);
          background: rgba(29, 58, 43, 0.7);
        }
        .hud-btn--active {
          border-color: rgba(228, 201, 137, 0.8);
          background: rgba(46, 87, 65, 0.75);
        }
      `}</style>
    </section>
  );
}

function HeroOverlay({ onTour, visible }: { onTour: () => void; visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 1 }}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="mb-4 text-xs uppercase tracking-[0.35em] text-gold-light sm:text-sm"
          >
            {hero.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 1 }}
            className="font-display text-5xl font-light leading-[0.95] text-cream drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)] sm:text-7xl lg:text-8xl"
          >
            Hacienda
            <br />
            <span className="text-gradient-gold italic">Mónaco</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 1 }}
            className="mt-6 max-w-xl text-base text-mist/90 sm:text-lg"
          >
            {hero.subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 1 }}
            className="pointer-events-auto mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-night shadow-[0_10px_40px_-10px_rgba(201,161,90,0.7)] transition hover:bg-gold-light"
            >
              {hero.ctaPrimary}
            </a>
            <button
              onClick={onTour}
              className="rounded-full border border-mist/30 px-7 py-3 text-sm font-medium text-cream backdrop-blur-sm transition hover:border-gold-light hover:text-gold-light"
            >
              {hero.ctaSecondary}
            </button>
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-24 flex flex-col items-center gap-2 text-mist/70 sm:bottom-28"
          >
            <span className="text-[11px] uppercase tracking-[0.3em]">
              {hero.scrollHint}
            </span>
            <span className="h-8 w-px bg-gradient-to-b from-gold-light to-transparent" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ChapterRail({ active, show }: { active: number; show: boolean }) {
  if (!show) return null;
  const chapter = chapters[Math.min(active, chapters.length - 1)];
  if (!chapter) return null;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={chapter.id}
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 30 }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute bottom-24 left-6 z-10 max-w-sm sm:bottom-1/2 sm:left-10 sm:translate-y-1/2"
      >
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-gold-light">
          {chapter.eyebrow}
        </p>
        <h2 className="font-display text-3xl font-light leading-tight text-cream drop-shadow-lg sm:text-4xl">
          {chapter.title}
        </h2>
      </motion.div>
    </AnimatePresence>
  );
}

function ChapterPanel({ index, onClose }: { index: number; onClose: () => void }) {
  const chapter = chapters[index];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-40 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-night/70 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 200, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="glass relative z-10 grid w-full max-w-4xl overflow-hidden rounded-3xl md:grid-cols-2"
      >
        <div className="grid grid-cols-2 gap-1 p-1">
          {chapter.photos.map((src, i) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={src}
              src={asset(src)}
              alt={chapter.title}
              loading="lazy"
              className={`h-full w-full rounded-2xl object-cover ${
                i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-square"
              }`}
            />
          ))}
        </div>
        <div className="flex flex-col justify-center p-8 sm:p-10">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold-light">
            {chapter.eyebrow}
          </p>
          <h3 className="font-display text-3xl font-light leading-tight text-cream">
            {chapter.title}
          </h3>
          <p className="mt-4 text-mist/85">{chapter.body}</p>
          <a
            href={chapter.cta.href}
            onClick={onClose}
            className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-night transition hover:bg-gold-light"
          >
            {chapter.cta.label}
            <span aria-hidden>→</span>
          </a>
        </div>
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-night/50 text-cream transition hover:bg-forest"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}
function CompassIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="m15 9-2 5-4 1 2-5z" fill="currentColor" stroke="none" />
    </svg>
  );
}
