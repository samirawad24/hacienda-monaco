"use client";

import { Suspense } from "react";
import Terrain from "./Terrain";
import Trees from "./Trees";
import Water from "./Water";
import Atmosphere from "./Atmosphere";
import Hacienda from "./Hacienda";
import CameraRig from "./CameraRig";
import PhotoExhibit from "./PhotoExhibit";
import { chapterAnchors } from "./path";
import { chapters } from "@/content/site";
import { asset } from "@/lib/asset";

export default function Scene({
  tier,
  onOpenChapter,
}: {
  tier: "high" | "low";
  onOpenChapter: (index: number) => void;
}) {
  return (
    <>
      <CameraRig />
      <Atmosphere tier={tier} />

      <Suspense fallback={null}>
        <Terrain segments={tier === "high" ? 150 : 90} />
        <Trees count={tier === "high" ? 230 : 90} />
        <Water position={[-6, -3.4, 6]} radius={8} />
        <Water position={[10, -3.9, -30]} radius={6} />
        <Hacienda position={[-14, 4]} rotation={0.5} />

        {chapterAnchors.map((anchor, i) => (
          <PhotoExhibit
            key={chapters[i].id}
            center={anchor.center}
            photos={chapters[i].photos.map(asset)}
            label={chapters[i].eyebrow}
            onOpen={() => onOpenChapter(i)}
          />
        ))}
      </Suspense>
    </>
  );
}
