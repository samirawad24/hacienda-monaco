"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { terrainHeight, valueNoise } from "@/lib/noise";
import { cameraCurve } from "./path";

// deterministic pseudo-random from index
function rand(i: number, salt: number) {
  return valueNoise(i * 12.9898 + salt * 43.75, i * 78.233 + salt * 11.3);
}

/** keep trees off the walking corridor */
function nearPath(x: number, z: number): boolean {
  for (let t = 0; t <= 1; t += 0.05) {
    const p = cameraCurve.getPoint(t);
    const dx = p.x - x;
    const dz = p.z - z;
    if (dx * dx + dz * dz < 42) return true;
  }
  return false;
}

export default function Trees({ count = 220 }: { count?: number }) {
  const canopyRef = useRef<THREE.InstancedMesh>(null);

  const { trunks, canopies, guaduas, bushes, sways } = useMemo(() => {
    const trunkGeo = new THREE.CylinderGeometry(0.14, 0.24, 1, 5);
    trunkGeo.translate(0, 0.5, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: "#4a3620", roughness: 1 });
    const canopyGeo = new THREE.IcosahedronGeometry(1, 1);
    const canopyMat = new THREE.MeshStandardMaterial({
      color: "#2d5a35",
      roughness: 0.9,
      flatShading: true,
    });

    const positions: { x: number; z: number; s: number; h: number }[] = [];
    let i = 0;
    let guard = 0;
    while (positions.length < count && guard++ < count * 30) {
      i++;
      const x = (rand(i, 1) - 0.5) * 135;
      const z = (rand(i, 2) - 0.5) * 135;
      if (nearPath(x, z)) continue;
      const y = terrainHeight(x, z);
      if (y < -4.5) continue; // not in the pond dip
      positions.push({ x, z, s: 0.7 + rand(i, 3) * 1.6, h: y });
    }

    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, positions.length);
    const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, positions.length);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const color = new THREE.Color();
    const swayData: { base: THREE.Matrix4; phase: number; amp: number }[] = [];

    positions.forEach((p, idx) => {
      const trunkH = 1.6 + p.s * 1.5;
      m.compose(
        new THREE.Vector3(p.x, p.h - 0.2, p.z),
        q.identity(),
        new THREE.Vector3(p.s, trunkH, p.s)
      );
      trunks.setMatrixAt(idx, m);

      const canopyScale = 1.1 + p.s * 0.9;
      const base = new THREE.Matrix4().compose(
        new THREE.Vector3(p.x, p.h - 0.2 + trunkH * 0.92, p.z),
        q.identity(),
        new THREE.Vector3(canopyScale, canopyScale * (0.85 + rand(idx, 4) * 0.4), canopyScale)
      );
      canopies.setMatrixAt(idx, base);
      color.setHSL(0.32 + rand(idx, 5) * 0.06, 0.42, 0.24 + rand(idx, 6) * 0.1);
      canopies.setColorAt(idx, color);
      swayData.push({ base, phase: rand(idx, 7) * Math.PI * 2, amp: 0.015 + rand(idx, 8) * 0.02 });
    });
    trunks.instanceMatrix.needsUpdate = true;
    canopies.instanceMatrix.needsUpdate = true;
    if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;

    // guadua (bamboo) clusters along the lower slopes
    const guaduaGeo = new THREE.CylinderGeometry(0.05, 0.08, 1, 4);
    guaduaGeo.translate(0, 0.5, 0);
    const guaduaMat = new THREE.MeshStandardMaterial({ color: "#6e8f3e", roughness: 0.8 });
    const gCount = Math.floor(count * 0.35);
    const guaduas = new THREE.InstancedMesh(guaduaGeo, guaduaMat, gCount);
    let placed = 0;
    let gi = 1000;
    let gGuard = 0;
    while (placed < gCount && gGuard++ < gCount * 40) {
      gi++;
      const cx = (rand(gi, 9) - 0.5) * 110;
      const cz = (rand(gi, 10) - 0.5) * 110;
      if (nearPath(cx, cz)) continue;
      const y = terrainHeight(cx, cz);
      if (y > -1 || y < -4.4) continue;
      const cluster = Math.min(3 + Math.floor(rand(gi, 11) * 4), gCount - placed);
      for (let k = 0; k < cluster; k++) {
        const x = cx + (rand(gi + k, 12) - 0.5) * 1.6;
        const z = cz + (rand(gi + k, 13) - 0.5) * 1.6;
        const h = 5 + rand(gi + k, 14) * 5;
        m.compose(
          new THREE.Vector3(x, terrainHeight(x, z) - 0.2, z),
          q.setFromEuler(new THREE.Euler((rand(gi + k, 15) - 0.5) * 0.12, 0, (rand(gi + k, 16) - 0.5) * 0.12)),
          new THREE.Vector3(1, h, 1)
        );
        guaduas.setMatrixAt(placed++, m);
        if (placed >= gCount) break;
      }
    }
    guaduas.count = placed;
    guaduas.instanceMatrix.needsUpdate = true;

    // coffee bushes in rows on the eastern hillside
    const bushGeo = new THREE.SphereGeometry(0.55, 6, 5);
    const bushMat = new THREE.MeshStandardMaterial({
      color: "#1f4a26",
      roughness: 1,
      flatShading: true,
    });
    const rows = 9;
    const perRow = 26;
    const bushes = new THREE.InstancedMesh(bushGeo, bushMat, rows * perRow);
    let b = 0;
    for (let r = 0; r < rows; r++) {
      for (let k = 0; k < perRow; k++) {
        const x = 20 + r * 2.3 + (rand(b, 17) - 0.5) * 0.5;
        const z = 4 + k * 1.7 + (rand(b, 18) - 0.5) * 0.5;
        const s = 0.75 + rand(b, 19) * 0.5;
        m.compose(
          new THREE.Vector3(x, terrainHeight(x, z) + 0.28 * s, z),
          q.identity(),
          new THREE.Vector3(s, s, s)
        );
        bushes.setMatrixAt(b++, m);
      }
    }
    bushes.instanceMatrix.needsUpdate = true;

    return { trunks, canopies, guaduas, bushes, sways: swayData };
  }, [count]);

  // gentle canopy sway
  const tmp = useMemo(() => new THREE.Matrix4(), []);
  const rot = useMemo(() => new THREE.Matrix4(), []);
  useFrame(({ clock }) => {
    const mesh = canopyRef.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    for (let i = 0; i < sways.length; i++) {
      const s = sways[i];
      rot.makeRotationZ(Math.sin(t * 0.7 + s.phase) * s.amp);
      tmp.copy(s.base).multiply(rot);
      mesh.setMatrixAt(i, tmp);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <primitive object={trunks} />
      <primitive object={canopies} ref={canopyRef} />
      <primitive object={guaduas} />
      <primitive object={bushes} />
    </group>
  );
}
