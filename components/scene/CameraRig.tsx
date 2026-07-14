"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { cameraCurve } from "./path";
import { journey } from "@/lib/journey";

const TOUR_DURATION = 46; // seconds for a full guided flythrough

export default function CameraRig() {
  const { camera } = useThree();
  const current = useRef(0); // smoothed progress
  const look = useRef(new THREE.Vector3(0, 2, 0));

  useFrame((_, dt) => {
    // advance tour playback
    if (journey.mode === "tour") {
      journey.tourT += dt / TOUR_DURATION;
      if (journey.tourT >= 1) {
        journey.tourT = 1;
        journey.mode = "scroll";
      }
      journey.progress = journey.tourT;
    }

    const target = THREE.MathUtils.clamp(journey.progress, 0, 1);
    // ease toward target for buttery motion
    current.current = THREE.MathUtils.damp(current.current, target, 3.2, dt);
    const t = THREE.MathUtils.clamp(current.current, 0, 0.999);

    const pos = cameraCurve.getPoint(t);
    const ahead = cameraCurve.getPoint(Math.min(t + 0.04, 1));

    // parallax offset from pointer
    const px = journey.mouseX * 1.6;
    const py = journey.mouseY * 0.8;
    const tangent = cameraCurve.getTangent(t);
    const right = new THREE.Vector3()
      .crossVectors(tangent, new THREE.Vector3(0, 1, 0))
      .normalize();

    const desired = pos
      .clone()
      .add(right.clone().multiplyScalar(px))
      .add(new THREE.Vector3(0, 0.5 - py, 0));

    camera.position.lerp(desired, 0.12);

    // look a little ahead down the path, biased by pointer
    look.current.lerp(
      ahead.clone().add(new THREE.Vector3(px * 0.5, 1.2 - py * 0.6, 0)),
      0.1
    );
    camera.lookAt(look.current);
  });

  return null;
}
