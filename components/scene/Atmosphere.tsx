"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

/* ---------- gradient sky dome ---------- */

const skyVertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = p.xyww; // push to far plane
  }
`;

const skyFragment = /* glsl */ `
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uSunGlow;
  uniform vec3 uSunDir;
  varying vec3 vDir;
  void main() {
    float h = clamp(vDir.y, 0.0, 1.0);
    vec3 col = mix(uHorizon, uZenith, pow(h, 0.55));
    float sun = pow(max(dot(normalize(vDir), normalize(uSunDir)), 0.0), 10.0);
    col += uSunGlow * sun * 0.85;
    float halo = pow(max(dot(normalize(vDir), normalize(uSunDir)), 0.0), 2.5);
    col += uSunGlow * halo * 0.22;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export const SUN_DIR = new THREE.Vector3(-0.55, 0.28, -0.75);

function SkyDome() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: skyVertex,
        fragmentShader: skyFragment,
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          uZenith: { value: new THREE.Color("#16333a") },
          uHorizon: { value: new THREE.Color("#c47f3f") },
          uSunGlow: { value: new THREE.Color("#f5c878") },
          uSunDir: { value: SUN_DIR.clone() },
        },
      }),
    []
  );
  return (
    <mesh material={material} renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[400, 24, 16]} />
    </mesh>
  );
}

/* ---------- soft procedural cloud sprites ---------- */

function makeCloudTexture(): THREE.Texture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const blobs = 14;
  for (let i = 0; i < blobs; i++) {
    const x = size / 2 + (Math.random() - 0.5) * size * 0.55;
    const y = size / 2 + (Math.random() - 0.5) * size * 0.25;
    const r = size * (0.1 + Math.random() * 0.16);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(235, 226, 210, 0.16)");
    g.addColorStop(1, "rgba(235, 226, 210, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function Clouds({ count = 9 }: { count?: number }) {
  const group = useRef<THREE.Group>(null);
  const sprites = useMemo(() => {
    const tex = makeCloudTexture();
    return Array.from({ length: count }, (_, i) => {
      const mat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        opacity: 0.55 + Math.random() * 0.3,
        depthWrite: false,
      });
      const s = new THREE.Sprite(mat);
      const angle = (i / count) * Math.PI * 2;
      const dist = 120 + Math.random() * 120;
      s.position.set(
        Math.cos(angle) * dist,
        26 + Math.random() * 26,
        Math.sin(angle) * dist
      );
      const w = 70 + Math.random() * 80;
      s.scale.set(w, w * 0.38, 1);
      return { s, speed: 0.25 + Math.random() * 0.5 };
    });
  }, [count]);

  useFrame((_, dt) => {
    sprites.forEach(({ s, speed }) => {
      s.position.x += dt * speed;
      if (s.position.x > 240) s.position.x = -240;
    });
  });

  return (
    <group ref={group}>
      {sprites.map(({ s }, i) => (
        <primitive key={i} object={s} />
      ))}
    </group>
  );
}

/* ---------- birds: simple flapping chevrons circling the valley ---------- */

function Birds({ flocks = 2 }: { flocks?: number }) {
  const ref = useRef<THREE.Group>(null);
  const birds = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    // two triangles forming a shallow "V"
    const verts = new Float32Array([
      0, 0, 0, -1.1, 0.32, 0.18, -1.1, 0.32, -0.18,
      0, 0, 0, 1.1, 0.32, 0.18, 1.1, 0.32, -0.18,
    ]);
    geo.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    const mat = new THREE.MeshBasicMaterial({
      color: "#101c14",
      side: THREE.DoubleSide,
    });
    const list: {
      mesh: THREE.Mesh;
      r: number;
      h: number;
      speed: number;
      phase: number;
      cx: number;
      cz: number;
    }[] = [];
    for (let f = 0; f < flocks; f++) {
      const cx = (Math.random() - 0.5) * 60;
      const cz = (Math.random() - 0.5) * 60;
      const n = 4 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) {
        const mesh = new THREE.Mesh(geo, mat);
        const s = 0.55 + Math.random() * 0.4;
        mesh.scale.setScalar(s);
        list.push({
          mesh,
          r: 22 + Math.random() * 16 + i * 1.4,
          h: 16 + f * 7 + Math.random() * 5,
          speed: 0.12 + Math.random() * 0.06,
          phase: Math.random() * Math.PI * 2,
          cx,
          cz,
        });
      }
    }
    return list;
  }, [flocks]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    birds.forEach((b) => {
      const a = t * b.speed + b.phase;
      b.mesh.position.set(
        b.cx + Math.cos(a) * b.r,
        b.h + Math.sin(t * 0.8 + b.phase) * 1.1,
        b.cz + Math.sin(a) * b.r
      );
      b.mesh.rotation.y = -a - Math.PI / 2;
      // flap
      const flap = Math.sin(t * 7 + b.phase * 3) * 0.5;
      b.mesh.scale.y = (0.55 + Math.abs(flap)) * 0.9;
    });
  });

  return (
    <group ref={ref}>
      {birds.map((b, i) => (
        <primitive key={i} object={b.mesh} />
      ))}
    </group>
  );
}

/* ---------- combined atmosphere ---------- */

export default function Atmosphere({ tier }: { tier: "high" | "low" }) {
  return (
    <>
      <SkyDome />
      <fog attach="fog" args={["#59503c", 45, 190]} />
      <hemisphereLight args={["#c9d6c4", "#2a3324", 0.55]} />
      <directionalLight
        position={[SUN_DIR.x * 90, SUN_DIR.y * 90, SUN_DIR.z * 90]}
        intensity={2.1}
        color="#f0c07a"
      />
      <ambientLight intensity={0.25} color="#a8c0a4" />
      <Clouds count={tier === "high" ? 9 : 5} />
      {tier === "high" && <Birds flocks={2} />}
      <Sparkles
        count={tier === "high" ? 160 : 60}
        scale={[90, 18, 110]}
        position={[0, 6, 0]}
        size={2.2}
        speed={0.25}
        opacity={0.55}
        color="#e8dcae"
      />
    </>
  );
}
