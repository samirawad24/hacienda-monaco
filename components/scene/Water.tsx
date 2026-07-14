"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const fragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uSun;
  varying vec2 vUv;
  varying vec3 vWorld;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }

  void main() {
    vec2 p = vWorld.xz * 0.55;
    float ripple = noise(p + vec2(uTime * 0.16, uTime * 0.11));
    ripple += noise(p * 2.3 - vec2(uTime * 0.21, uTime * 0.13)) * 0.5;
    ripple /= 1.5;

    float edge = smoothstep(0.5, 0.06, distance(vUv, vec2(0.5)));
    vec3 col = mix(uShallow, uDeep, edge);
    col += ripple * 0.08;

    // sun glints
    float glint = smoothstep(0.86, 0.98, noise(p * 5.0 + vec2(uTime * 0.35, -uTime * 0.28)));
    col += uSun * glint * 0.55 * edge;

    float alpha = 0.82 * smoothstep(0.5, 0.42, distance(vUv, vec2(0.5)));
    gl_FragColor = vec4(col, alpha);
  }
`;

export default function Water({
  position,
  radius = 9,
}: {
  position: [number, number, number];
  radius?: number;
}) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uDeep: { value: new THREE.Color("#12403e") },
          uShallow: { value: new THREE.Color("#3d7a6b") },
          uSun: { value: new THREE.Color("#e4c989") },
        },
      }),
    []
  );
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <mesh
      ref={ref}
      material={material}
      position={position}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <circleGeometry args={[radius, 40]} />
    </mesh>
  );
}
