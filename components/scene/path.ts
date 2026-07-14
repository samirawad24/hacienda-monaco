import * as THREE from "three";
import { terrainHeight } from "@/lib/noise";

// Winding walk through the farm, from the gate at the far end of the valley
// down to the sunset lookout. Camera height hugs the terrain.
const CONTROL_XZ: [number, number][] = [
  [0, 58],
  [2, 42],
  [-4, 26],
  [-7, 12],
  [0, 0],
  [7, -12],
  [3, -26],
  [-5, -38],
  [0, -52],
];

export const cameraCurve = new THREE.CatmullRomCurve3(
  CONTROL_XZ.map(([x, z]) => new THREE.Vector3(x, terrainHeight(x, z) + 3.1, z)),
  false,
  "catmullrom",
  0.35
);

/** Chapter anchors along the path: t = progress, side = which side the
 *  photo exhibit sits on (matches the DOM panel on the opposite side). */
export const chapterAnchors = [
  { t: 0.26, side: 1 }, // aves / jardín
  { t: 0.47, side: -1 }, // casa / piscina
  { t: 0.67, side: 1 }, // eventos
  { t: 0.88, side: -1 }, // museo / atardecer
].map(({ t, side }) => {
  const pos = cameraCurve.getPoint(t);
  const tangent = cameraCurve.getTangent(t);
  const right = new THREE.Vector3().crossVectors(tangent, new THREE.Vector3(0, 1, 0)).normalize();
  const center = pos.clone().add(right.multiplyScalar(side * 7.5));
  center.y = terrainHeight(center.x, center.z) + 2.6;
  return { t, side, center };
});

/** 2D samples of the path for the SVG minimap (x right, z down). */
export const minimapSamples = cameraCurve
  .getPoints(60)
  .map((p) => ({ x: p.x, z: p.z }));
