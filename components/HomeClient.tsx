"use client";

import dynamic from "next/dynamic";
import { useDeviceTier } from "@/lib/hooks";
import Navbar from "./Navbar";
import SmoothScroll from "./SmoothScroll";
import StaticHero from "./StaticHero";
import WhatsAppFloat from "./WhatsAppFloat";
import About from "./sections/About";
import Experiences from "./sections/Experiences";
import Lodging from "./sections/Lodging";
import Gallery from "./sections/Gallery";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

// The 3D experience is heavy and browser-only; load it on the client only.
const FarmExperience = dynamic(() => import("./FarmExperience"), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen items-center justify-center bg-night">
      <span className="font-display text-lg italic text-mist/70">
        Preparando la hacienda…
      </span>
    </div>
  ),
});

export default function HomeClient() {
  const tier = useDeviceTier();

  return (
    <main id="top" className="relative bg-night">
      <SmoothScroll />
      <Navbar />

      {/* Hero / 3D journey. Until tier resolves, show the static hero to avoid
          layout shift; swap in the live scene once we know the device can run it. */}
      {tier === null || tier === "none" ? (
        <StaticHero />
      ) : (
        <FarmExperience tier={tier} />
      )}

      <About />
      <Experiences />
      <Lodging />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
