"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { cinematicBridge, SCENE_CAMERA_PRESETS } from "@/lib/sceneManager";

export function LightingEffects() {
  const crimsonLightRef = useRef<THREE.PointLight>(null);
  const goldLightRef = useRef<THREE.PointLight>(null);
  const rimSpotRef = useRef<THREE.SpotLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const preset = SCENE_CAMERA_PRESETS[cinematicBridge.activeScene];
    const smooth = 1 - Math.exp(-dt * 2.4);

    // Smoothly interpolate scene lighting energy
    const blackoutFactor =
      cinematicBridge.activeScene === "intro" ? 1 - cinematicBridge.introDarkness * 0.88 : 1;
    const pauseDim = cinematicBridge.bgPaused ? 0.3 : 1;

    cinematicBridge.crimsonGlow = THREE.MathUtils.lerp(
      cinematicBridge.crimsonGlow,
      preset.crimsonGlow * blackoutFactor * pauseDim,
      smooth
    );
    cinematicBridge.goldGlow = THREE.MathUtils.lerp(
      cinematicBridge.goldGlow,
      preset.goldGlow * blackoutFactor * pauseDim,
      smooth
    );

    if (crimsonLightRef.current) {
      const pulse = 1 + Math.sin(t * 1.4) * 0.14;
      crimsonLightRef.current.intensity = 16 * cinematicBridge.crimsonGlow * pulse;
      crimsonLightRef.current.position.x = Math.sin(t * 0.35) * 4.2;
      crimsonLightRef.current.position.y = 1.6 + Math.cos(t * 0.4) * 0.9;
    }

    if (goldLightRef.current) {
      const shimmer = 1 + Math.cos(t * 1.1) * 0.12;
      goldLightRef.current.intensity = 13 * cinematicBridge.goldGlow * shimmer;
      goldLightRef.current.position.x = -Math.sin(t * 0.3) * 4.5;
      goldLightRef.current.position.y = 2.4 + Math.sin(t * 0.45) * 0.7;
    }

    if (rimSpotRef.current) {
      rimSpotRef.current.intensity =
        (cinematicBridge.activeScene === "invitation" ? 24 : 14) * blackoutFactor * pauseDim;
    }

    if (ambientRef.current) {
      ambientRef.current.intensity =
        (cinematicBridge.activeScene === "invitation" ? 0.42 : 0.24) * blackoutFactor;
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.2} color="#111c14" />
      <directionalLight position={[0, 8, 6]} intensity={0.65} color="#c2e6ad" />

      {/* Primary crimson cinematic key */}
      <pointLight
        ref={crimsonLightRef}
        position={[3.5, 1.5, 4]}
        intensity={12}
        distance={26}
        decay={1.8}
        color="#23cb36"
      />

      {/* Warm gold rim & romantic highlight */}
      <pointLight
        ref={goldLightRef}
        position={[-3.8, 2.2, 3.5]}
        intensity={8}
        distance={24}
        decay={1.8}
        color="#a7dd47"
      />

      {/* Overhead cinematic backlight / projector cone source */}
      <spotLight
        ref={rimSpotRef}
        position={[0, 7.5, 5.5]}
        angle={0.55}
        penumbra={0.85}
        intensity={14}
        distance={30}
        color="#bae693"
      />
    </>
  );
}
