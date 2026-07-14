// Shared mutable state for the 3D journey. Written by scroll/UI handlers,
// read inside useFrame every frame without triggering React renders.

export type JourneyMode = "scroll" | "tour" | "explore";

export const journey = {
  /** 0..1 progress along the camera path (target; camera lerps toward it) */
  progress: 0,
  /** normalized mouse for parallax, -1..1 */
  mouseX: 0,
  mouseY: 0,
  mode: "scroll" as JourneyMode,
  /** tour playback position, only used in tour mode */
  tourT: 0,
};

export const CHAPTER_COUNT = 5; // hero + 4 story chapters

/** progress window in which chapter i is visible */
export function chapterWindow(i: number): [number, number] {
  const span = 1 / CHAPTER_COUNT;
  return [i * span, (i + 1) * span];
}
