"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { terrainHeight } from "@/lib/noise";

/** Stylized hacienda house near the path: white walls, clay roof, corridor posts. */
export default function Hacienda({
  position,
  rotation = 0,
}: {
  position: [number, number];
  rotation?: number;
}) {
  const [px, pz] = position;
  const y = terrainHeight(px, pz);

  const wall = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#efe7d6", roughness: 0.9 }),
    []
  );
  const roof = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#8a4a32", roughness: 0.8 }),
    []
  );
  const post = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#5a4128", roughness: 1 }),
    []
  );

  const posts = useMemo(() => {
    const arr: [number, number][] = [];
    for (let i = 0; i < 6; i++) arr.push([-4.5 + i * 1.8, 3.2]);
    return arr;
  }, []);

  return (
    <group position={[px, y, pz]} rotation={[0, rotation, 0]}>
      {/* main body */}
      <mesh material={wall} position={[0, 1.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[11, 3, 6]} />
      </mesh>
      {/* clay hip roof */}
      <mesh material={roof} position={[0, 3.6, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[7.6, 2.2, 4]} />
      </mesh>
      {/* corridor floor */}
      <mesh material={wall} position={[0, 0.35, 4]} receiveShadow>
        <boxGeometry args={[11, 0.3, 2.4]} />
      </mesh>
      {/* corridor roof */}
      <mesh material={roof} position={[0, 3.05, 4.1]} rotation={[0.32, 0, 0]}>
        <boxGeometry args={[11.4, 0.18, 3]} />
      </mesh>
      {/* posts */}
      {posts.map(([x, z], i) => (
        <mesh key={i} material={post} position={[x, 1.6, z]}>
          <cylinderGeometry args={[0.12, 0.12, 3.2, 6]} />
        </mesh>
      ))}
      {/* warm interior glow from windows at dusk */}
      <mesh position={[0, 1.5, 3.02]}>
        <planeGeometry args={[9.5, 1.6]} />
        <meshBasicMaterial color="#f2c987" transparent opacity={0.16} />
      </mesh>
      <pointLight position={[0, 2, 4]} intensity={8} distance={16} color="#f2c987" />
    </group>
  );
}
