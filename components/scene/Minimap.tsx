"use client";

import { useEffect, useRef } from "react";
import { minimapSamples, chapterAnchors } from "./path";
import { journey } from "@/lib/journey";

const PAD = 12;
const SIZE = 120;

// map world x/z into the svg box
function project() {
  const xs = minimapSamples.map((p) => p.x);
  const zs = minimapSamples.map((p) => p.z);
  const minX = Math.min(...xs) - 8;
  const maxX = Math.max(...xs) + 8;
  const minZ = Math.min(...zs) - 8;
  const maxZ = Math.max(...zs) + 8;
  const w = maxX - minX;
  const h = maxZ - minZ;
  return (x: number, z: number) => ({
    x: PAD + ((x - minX) / w) * (SIZE - PAD * 2),
    y: PAD + ((z - minZ) / h) * (SIZE - PAD * 2),
  });
}

export default function Minimap() {
  const dotRef = useRef<SVGCircleElement>(null);
  const p = useRef(project());

  const pathD = minimapSamples
    .map((pt, i) => {
      const { x, y } = p.current(pt.x, pt.z);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const idx = Math.min(
        minimapSamples.length - 1,
        Math.floor(journey.progress * (minimapSamples.length - 1))
      );
      const pt = minimapSamples[idx];
      const { x, y } = p.current(pt.x, pt.z);
      if (dotRef.current) {
        dotRef.current.setAttribute("cx", x.toFixed(1));
        dotRef.current.setAttribute("cy", y.toFixed(1));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="glass-light rounded-2xl p-2">
      <svg width={SIZE} height={SIZE} className="block">
        <path
          d={pathD}
          fill="none"
          stroke="rgba(201,161,90,0.45)"
          strokeWidth={1.5}
          strokeDasharray="2 3"
        />
        {chapterAnchors.map((a, i) => {
          const pt = minimapSamples[
            Math.min(minimapSamples.length - 1, Math.floor(a.t * (minimapSamples.length - 1)))
          ];
          const { x, y } = p.current(pt.x, pt.z);
          return <circle key={i} cx={x} cy={y} r={2.5} fill="#7fa08c" />;
        })}
        <circle ref={dotRef} r={4} fill="#e4c989" stroke="#0a1410" strokeWidth={1.5} />
      </svg>
    </div>
  );
}
