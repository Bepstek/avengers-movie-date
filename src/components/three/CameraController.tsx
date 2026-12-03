"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { cinematicBridge, SCENE_CAMERA_PRESETS } from "@/lib/sceneManager";

interface CameraControllerProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

export function CameraController({ isMobile, reducedMotion }: CameraControllerProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0.1, 9.2));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const preset = SCENE_CAMERA_PRESETS[cinematicBridge.activeScene];
    const framing = isMobile ? preset.mobile : preset.desktop;

    // Base scene framing
    let px = framing.pos[0];
    let py = framing.pos[1];
    let pz = framing.pos[2];

    // Scene-specific cinematic camera choreography
    if (cinematicBridge.activeScene === "intro") {
      if (cinematicBridge.introPhase === 2) {
        // Dynamic montage dolly & slight Dutch sway
        px += Math.sin(t * 2.1) * 0.45;
        py += Math.cos(t * 1.7) * 0.25;
        pz -= 1.2;
      } else if (cinematicBridge.introPhase === 3) {
        // Heroic pull-back during studio logo assembly
        pz += 0.55;
      }
    } else if (cinematicBridge.activeScene === "doomsday") {
      // Dramatic slow camera push toward the title
      pz -= cinematicBridge.doomsdayPush * 2.1;
      py += cinematicBridge.doomsdayPush * 0.18;
    } else if (cinematicBridge.activeScene === "invitation" && !cinematicBridge.bgPaused) {
      // Gentle romantic dolly gliding forward down the cinema aisle
      pz -= Math.sin(t * 0.22) * 0.55 + 0.35;
      py += Math.sin(t * 0.18) * 0.08;
    } else if (cinematicBridge.activeScene === "confirmation") {
      // Celebratory sweeping orbital arc
      px += Math.sin(t * 0.32) * (isMobile ? 0.55 : 1.05);
      py += Math.cos(t * 0.25) * 0.25;
    }

    // Subtle pointer parallax & cinema breathing
    const motionScale = reducedMotion ? 0 : cinematicBridge.bgPaused ? 0.08 : 1;
    const parallaxScale = isMobile ? 0.22 : 0.55;
    px += cinematicBridge.pointer.x * parallaxScale * motionScale;
    py += cinematicBridge.pointer.y * parallaxScale * 0.65 * motionScale;

    if (!reducedMotion && !cinematicBridge.bgPaused) {
      px += Math.sin(t * 0.45) * 0.09;
      py += Math.cos(t * 0.38) * 0.06;
    }

    // Decaying blockbuster impact shake
    if (cinematicBridge.cameraShake > 0.001 && !reducedMotion) {
      const s = cinematicBridge.cameraShake;
      px += (Math.sin(t * 57.3) + Math.cos(t * 43.1)) * 0.22 * s;
      py += (Math.cos(t * 61.7) - Math.sin(t * 39.4)) * 0.18 * s;
    }

    targetPos.current.set(px, py, pz);
    targetLook.current.set(
      framing.look[0] + cinematicBridge.pointer.x * 0.18 * motionScale,
      framing.look[1] + cinematicBridge.pointer.y * 0.12 * motionScale,
      framing.look[2]
    );

    const smooth = 1 - Math.exp(-dt * 2.8);
    camera.position.lerp(targetPos.current, smooth);
    currentLook.current.lerp(targetLook.current, smooth);
    camera.lookAt(currentLook.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = THREE.MathUtils.lerp(camera.fov, framing.fov, smooth);
      if (Math.abs(nextFov - camera.fov) > 0.01) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}
