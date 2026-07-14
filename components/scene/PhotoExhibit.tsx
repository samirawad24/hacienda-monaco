"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

type Frame = { src: string; w: number; h: number; offset: [number, number, number] };

/** A cluster of framed farm photos floating over the terrain at a chapter anchor. */
export default function PhotoExhibit({
  center,
  photos,
  label,
  onOpen,
}: {
  center: THREE.Vector3;
  photos: string[];
  label: string;
  onOpen: () => void;
}) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const textures = useLoader(THREE.TextureLoader, photos);
  useMemo(() => {
    textures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
    });
  }, [textures]);

  const frames: Frame[] = useMemo(
    () => [
      { src: photos[0], w: 3.4, h: 2.3, offset: [0, 1.4, 0] },
      { src: photos[1] ?? photos[0], w: 2.2, h: 2.8, offset: [-2.7, 0.2, 0.9] },
      { src: photos[2] ?? photos[0], w: 2.4, h: 1.7, offset: [2.7, -0.2, -0.6] },
    ],
    [photos]
  );

  useFrame(({ clock, camera }) => {
    if (!group.current) return;
    const t = clock.elapsedTime;
    group.current.position.y = Math.sin(t * 0.6) * 0.12;
    // face the camera softly on Y
    const target = new THREE.Vector3(camera.position.x, center.y, camera.position.z);
    const dir = target.sub(center);
    const yaw = Math.atan2(dir.x, dir.z);
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      yaw,
      0.05
    );
  });

  return (
    <group position={center.toArray()}>
      <group
        ref={group}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
        scale={hovered ? 1.05 : 1}
      >
        {frames.map((f, i) => {
          const tex = textures[Math.min(i, textures.length - 1)];
          return (
            <group key={i} position={f.offset}>
              {/* gold frame border */}
              <mesh position={[0, 0, -0.02]}>
                <planeGeometry args={[f.w + 0.18, f.h + 0.18]} />
                <meshStandardMaterial
                  color={hovered ? "#e4c989" : "#c9a15a"}
                  emissive="#c9a15a"
                  emissiveIntensity={hovered ? 0.5 : 0.2}
                  roughness={0.4}
                  metalness={0.6}
                />
              </mesh>
              <mesh>
                <planeGeometry args={[f.w, f.h]} />
                <meshBasicMaterial map={tex} toneMapped={false} />
              </mesh>
            </group>
          );
        })}

        {/* floating label / hotspot */}
        <Html position={[0, 3.1, 0]} center distanceFactor={16} occlude={false}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
            className="group relative flex items-center gap-2 whitespace-nowrap rounded-full border border-gold-light/60 bg-night/70 px-4 py-1.5 text-[13px] font-medium tracking-wide text-cream backdrop-blur-md transition hover:bg-forest/80"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="hotspot-ring absolute inline-flex h-full w-full rounded-full" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold-light" />
            </span>
            {label}
          </button>
        </Html>
      </group>
    </group>
  );
}
