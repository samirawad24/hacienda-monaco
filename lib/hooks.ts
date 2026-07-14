"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "high" | "low" | "none";

/** Rough GPU/device budget: none = no WebGL or reduced motion, low = mobile. */
export function useDeviceTier(): DeviceTier | null {
  const [tier, setTier] = useState<DeviceTier | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTier("none");
      return;
    }
    let webgl = false;
    try {
      const canvas = document.createElement("canvas");
      webgl = !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      webgl = false;
    }
    if (!webgl) {
      setTier("none");
      return;
    }
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowMem = (nav.deviceMemory ?? 8) <= 4;
    const lowCpu = (navigator.hardwareConcurrency ?? 8) <= 4;
    setTier(coarse || lowMem || lowCpu ? "low" : "high");
  }, []);

  return tier;
}
