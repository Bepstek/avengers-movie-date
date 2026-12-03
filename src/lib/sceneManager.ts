"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type SceneId =
  | "intro"
  | "doomsday"
  | "mission"
  | "invitation"
  | "confirmation"
  | "countdown";

export type QualityTier = "high" | "medium" | "low";

export const SCENE_ORDER: SceneId[] = [
  "intro",
  "doomsday",
  "mission",
  "invitation",
  "confirmation",
  "countdown",
];

export const SCENE_META: Record<
  SceneId,
  { index: number; code: string; label: string }
> = {
  intro: { index: 0, code: "01", label: "Studio Intro" },
  doomsday: { index: 1, code: "02", label: "Doomsday" },
  mission: { index: 2, code: "03", label: "Mission" },
  invitation: { index: 3, code: "04", label: "Invitation" },
  confirmation: { index: 4, code: "05", label: "Confirmation" },
  countdown: { index: 5, code: "06", label: "Countdown" },
};

/**
 * High-frequency 60fps imperative bridge shared between GSAP timelines,
 * ScrollTrigger, and Three.js `useFrame` loops without triggering React re-renders.
 */
export interface CinematicBridgeState {
  activeScene: SceneId;
  cameraPos: { x: number; y: number; z: number };
  cameraLookAt: { x: number; y: number; z: number };
  cameraFov: number;
  cameraShake: number;
  crimsonGlow: number;
  goldGlow: number;
  ambientLight: number;
  volumetricOpacity: number;
  introPhase: number; // 1..4
  introDarkness: number; // 0..1
  introLogoGlow: number; // 0..1
  doomsdayPush: number; // 0..1
  holoIntensity: number; // 0..1
  theaterIntensity: number; // 0..1
  bgPaused: boolean;
  explosionSeq: number;
  explosionTime: number;
  heartsIntensity: number; // 0..1
  countdownIntensity: number; // 0..1
  chromaticSpike: number; // 0..1
  pointer: { x: number; y: number };
  scrollToElement: ((el: HTMLElement) => void) | null;
  resizeScroll: (() => void) | null;
}

export const cinematicBridge: CinematicBridgeState = {
  activeScene: "intro",
  cameraPos: { x: 0, y: 0.2, z: 9.5 },
  cameraLookAt: { x: 0, y: 0, z: 0 },
  cameraFov: 48,
  cameraShake: 0,
  crimsonGlow: 0.25,
  goldGlow: 0.15,
  ambientLight: 0.1,
  volumetricOpacity: 0.35,
  introPhase: 1,
  introDarkness: 1,
  introLogoGlow: 0,
  doomsdayPush: 0,
  holoIntensity: 0,
  theaterIntensity: 0,
  bgPaused: false,
  explosionSeq: 0,
  explosionTime: 99,
  heartsIntensity: 0,
  countdownIntensity: 0,
  chromaticSpike: 0,
  pointer: { x: 0, y: 0 },
  scrollToElement: null,
  resizeScroll: null,
};

export const SCENE_CAMERA_PRESETS: Record<
  SceneId,
  {
    desktop: { pos: [number, number, number]; look: [number, number, number]; fov: number };
    mobile: { pos: [number, number, number]; look: [number, number, number]; fov: number };
    crimsonGlow: number;
    goldGlow: number;
    volumetricOpacity: number;
  }
> = {
  intro: {
    desktop: { pos: [0, 0.1, 9.2], look: [0, 0, 0], fov: 46 },
    mobile: { pos: [0, 0.1, 11.2], look: [0, 0, 0], fov: 56 },
    crimsonGlow: 0.85,
    goldGlow: 0.4,
    volumetricOpacity: 0.55,
  },
  doomsday: {
    desktop: { pos: [0, 0.35, 8.6], look: [0, 0.1, 0], fov: 45 },
    mobile: { pos: [0, 0.3, 10.6], look: [0, 0.1, 0], fov: 55 },
    crimsonGlow: 1.25,
    goldGlow: 0.65,
    volumetricOpacity: 0.85,
  },
  mission: {
    desktop: { pos: [0.2, 0.4, 7.6], look: [0, 0.1, 0], fov: 44 },
    mobile: { pos: [0, 0.35, 9.8], look: [0, 0.1, 0], fov: 54 },
    crimsonGlow: 1.0,
    goldGlow: 0.35,
    volumetricOpacity: 0.45,
  },
  invitation: {
    desktop: { pos: [0, 1.35, 7.8], look: [0, 0.8, -5.5], fov: 46 },
    mobile: { pos: [0, 1.45, 9.6], look: [0, 0.85, -5.5], fov: 56 },
    crimsonGlow: 0.9,
    goldGlow: 0.95,
    volumetricOpacity: 0.72,
  },
  confirmation: {
    desktop: { pos: [0, 0.3, 8.8], look: [0, 0.1, 0], fov: 48 },
    mobile: { pos: [0, 0.3, 10.8], look: [0, 0.1, 0], fov: 58 },
    crimsonGlow: 1.3,
    goldGlow: 1.4,
    volumetricOpacity: 0.65,
  },
  countdown: {
    desktop: { pos: [0, 0.25, 9.0], look: [0, 0, 0], fov: 46 },
    mobile: { pos: [0, 0.25, 11.2], look: [0, 0, 0], fov: 56 },
    crimsonGlow: 1.15,
    goldGlow: 0.95,
    volumetricOpacity: 0.6,
  },
};

export interface SceneContextValue {
  activeScene: SceneId;
  introPhase: 1 | 2 | 3 | 4;
  setIntroPhase: (phase: 1 | 2 | 3 | 4) => void;
  introSkipped: boolean;
  missionAccepted: boolean;
  dateAccepted: boolean;
  isTransitioning: boolean;
  qualityTier: QualityTier;
  isMobile: boolean;
  reducedMotion: boolean;
  webglSupported: boolean;
  goToScene: (scene: SceneId, options?: { immediate?: boolean; scrollToDom?: boolean }) => void;
  skipIntro: () => void;
  acceptMission: () => void;
  acceptDate: () => void;
  replayExperience: () => void;
}

const SceneContext = createContext<SceneContextValue | null>(null);

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function SceneProvider({ children }: { children: React.ReactNode }) {
  const [activeScene, setActiveScene] = useState<SceneId>("intro");
  const [introPhase, setIntroPhaseState] = useState<1 | 2 | 3 | 4>(1);
  const [introSkipped, setIntroSkipped] = useState(false);
  const [missionAccepted, setMissionAccepted] = useState(false);
  const [dateAccepted, setDateAccepted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [qualityTier, setQualityTier] = useState<QualityTier>("high");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const updateDeviceProfile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      const cores = navigator.hardwareConcurrency || 4;
      const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setReducedMotion(prefersReduced);

      if (prefersReduced || cores <= 2 || mem <= 2) {
        setQualityTier("low");
      } else if (mobile || cores <= 4 || mem <= 4) {
        setQualityTier("medium");
      } else {
        setQualityTier("high");
      }
    };

    setWebglSupported(detectWebGL());
    updateDeviceProfile();

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", updateDeviceProfile);
    window.addEventListener("resize", updateDeviceProfile);

    const handlePointer = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      cinematicBridge.pointer.x = nx;
      cinematicBridge.pointer.y = ny;
    };
    window.addEventListener("pointermove", handlePointer, { passive: true });

    return () => {
      mq.removeEventListener("change", updateDeviceProfile);
      window.removeEventListener("resize", updateDeviceProfile);
      window.removeEventListener("pointermove", handlePointer);
    };
  }, []);

  const setIntroPhase = useCallback((phase: 1 | 2 | 3 | 4) => {
    setIntroPhaseState(phase);
    cinematicBridge.introPhase = phase;
  }, []);

  const syncBridgeToScene = useCallback(
    (scene: SceneId) => {
      cinematicBridge.activeScene = scene;
      cinematicBridge.holoIntensity = scene === "mission" ? 1 : 0;
      cinematicBridge.theaterIntensity = scene === "invitation" ? 1 : 0;
      cinematicBridge.countdownIntensity = scene === "countdown" ? 1 : 0;
      if (scene !== "confirmation") {
        cinematicBridge.bgPaused = false;
      }
    },
    []
  );

  const goToScene = useCallback(
    (scene: SceneId, options?: { immediate?: boolean; scrollToDom?: boolean }) => {
      syncBridgeToScene(scene);
      if (options?.immediate) {
        setActiveScene(scene);
        setIsTransitioning(false);
      } else {
        setIsTransitioning(true);
        setActiveScene(scene);
        window.setTimeout(() => setIsTransitioning(false), 750);
      }

      if (options?.scrollToDom && scene !== "intro") {
        let attempts = 0;
        const tryScroll = () => {
          const el = document.getElementById(`scene-${scene}`);
          if (el) {
            cinematicBridge.resizeScroll?.();
            if (cinematicBridge.scrollToElement && !reducedMotion) {
              cinematicBridge.scrollToElement(el);
            } else {
              el.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start",
              });
            }
          } else if (attempts < 20) {
            attempts += 1;
            window.requestAnimationFrame(tryScroll);
          }
        };
        // Wait one frame for any newly mounted sections (Confirmation / Countdown) to commit
        window.requestAnimationFrame(() => window.requestAnimationFrame(tryScroll));
      }
    },
    [reducedMotion, syncBridgeToScene]
  );

  const skipIntro = useCallback(() => {
    setIntroSkipped(true);
    cinematicBridge.introDarkness = 0;
    cinematicBridge.introLogoGlow = 0;
    goToScene("doomsday", { immediate: false });
  }, [goToScene]);

  const acceptMission = useCallback(() => {
    setMissionAccepted(true);
    goToScene("invitation", { scrollToDom: true });
  }, [goToScene]);

  const acceptDate = useCallback(() => {
    setDateAccepted(true);
    goToScene("confirmation", { scrollToDom: true });
  }, [goToScene]);

  const replayExperience = useCallback(() => {
    setIntroSkipped(false);
    setMissionAccepted(false);
    setDateAccepted(false);
    setIntroPhaseState(1);
    cinematicBridge.introPhase = 1;
    cinematicBridge.introDarkness = 1;
    cinematicBridge.introLogoGlow = 0;
    cinematicBridge.heartsIntensity = 0;
    cinematicBridge.bgPaused = false;
    window.scrollTo({ top: 0, behavior: "auto" });
    goToScene("intro", { immediate: true });
  }, [goToScene]);

  const value = useMemo<SceneContextValue>(
    () => ({
      activeScene,
      introPhase,
      setIntroPhase,
      introSkipped,
      missionAccepted,
      dateAccepted,
      isTransitioning,
      qualityTier,
      isMobile,
      reducedMotion,
      webglSupported,
      goToScene,
      skipIntro,
      acceptMission,
      acceptDate,
      replayExperience,
    }),
    [
      activeScene,
      introPhase,
      setIntroPhase,
      introSkipped,
      missionAccepted,
      dateAccepted,
      isTransitioning,
      qualityTier,
      isMobile,
      reducedMotion,
      webglSupported,
      goToScene,
      skipIntro,
      acceptMission,
      acceptDate,
      replayExperience,
    ]
  );

  return React.createElement(SceneContext.Provider, { value }, children);
}

export function useSceneManager(): SceneContextValue {
  const ctx = useContext(SceneContext);
  if (!ctx) {
    throw new Error("useSceneManager must be used within a SceneProvider");
  }
  return ctx;
}
