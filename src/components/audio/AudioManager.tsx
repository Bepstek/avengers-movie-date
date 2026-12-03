"use client";

import { useEffect } from "react";
import { useSceneManager } from "@/lib/sceneManager";
import { useAudio } from "@/hooks/useAudio";

/**
 * Headless audio synchronization layer:
 * Smoothly crossfades music tracks as scenes transition and unlocks Howler
 * on first genuine user interaction anywhere in the viewport.
 */
export function AudioManager() {
  const { activeScene } = useSceneManager();
  const { unlocked, syncSceneMusic, unlock } = useAudio();

  useEffect(() => {
    if (unlocked) {
      syncSceneMusic(activeScene);
    }
  }, [activeScene, unlocked, syncSceneMusic]);

  useEffect(() => {
    if (unlocked) return;

    const handleFirstInteraction = () => {
      unlock(activeScene);
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { once: true });
    window.addEventListener("keydown", handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, [unlocked, activeScene, unlock]);

  return null;
}
