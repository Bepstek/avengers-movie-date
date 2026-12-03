"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { cinematicBridge } from "./sceneManager";

let registered = false;

export function ensureGsapPlugins() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger, Flip);
  gsap.config({ force3D: true, nullTargetWarn: false });
  registered = true;
}

/**
 * Triggers a decaying cinematic camera micro-shake & subtle chromatic spike
 * synchronized with Three.js CameraController + EffectComposer.
 */
export function triggerCameraImpact(intensity = 0.45, duration = 0.7) {
  cinematicBridge.cameraShake = intensity;
  cinematicBridge.chromaticSpike = Math.min(1, intensity * 1.4);

  gsap.to(cinematicBridge, {
    cameraShake: 0,
    chromaticSpike: 0,
    duration,
    ease: "power3.out",
    overwrite: "auto",
  });
}

/**
 * Splits a headline element's words/letters gracefully without mutating React children unexpectedly.
 */
export function createStaggerReveal(
  targets: gsap.TweenTarget,
  options?: {
    y?: number;
    duration?: number;
    stagger?: number;
    delay?: number;
    ease?: string;
  }
) {
  return gsap.fromTo(
    targets,
    {
      opacity: 0,
      y: options?.y ?? 36,
      filter: "blur(10px)",
    },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: options?.duration ?? 0.95,
      stagger: options?.stagger ?? 0.06,
      delay: options?.delay ?? 0,
      ease: options?.ease ?? "power4.out",
    }
  );
}

export { gsap, ScrollTrigger, Flip };
