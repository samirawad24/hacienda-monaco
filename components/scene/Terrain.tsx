"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { terrainHeight, fbm } from "@/lib/noise";

const SIZE = 150;

export default function Terrain({ segments = 140 }: { segments?: number }) {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(SIZE, SIZE, segments, segments);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);

    const grassLow = new THREE.Color("#3f6b3f");
    const grassWarm = new THREE.Color("#5d7d3c");
    const forest = new THREE.Color("#24462e");
    const earth = new THREE.Color("#4d3d26");
    const c = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const h = terrainHeight(x, z);
      pos.setY(i, h);

      // color by height + noise patchwork, warmer near the valley floor
      const n = fbm(x * 0.08 + 40, z * 0.08 + 40, 3);
      const alt = THREE.MathUtils.clamp((h + 4) / 8, 0, 1);
      c.copy(grassLow)
        .lerp(grassWarm, THREE.MathUtils.clamp(n * 1.4 - 0.2, 0, 1))
        .lerp(forest, alt * 0.85);
      if (h < -3.4) c.lerp(earth, 0.35);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.computeVertexNormals();
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [segments]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.95} metalness={0} />
    </mesh>
  );
}
