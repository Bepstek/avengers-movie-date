"use client";

import { useEffect, useState, useCallback } from "react";
import { audioEngine, type SfxId } from "@/lib/audio";
import type { SceneId } from "@/lib/sceneManager";

export function useAudio() {
  const [state, setState] = useState(() => audioEngine.getState());

  useEffect(() => {
    setState(audioEngine.getState());
    return audioEngine.subscribe(() => {
      setState(audioEngine.getState());
    });
  }, []);

  const unlock = useCallback((scene: SceneId = "intro", introSeekSeconds = 0) => {
    audioEngine.unlock(scene, introSeekSeconds);
  }, []);

  const toggleMusic = useCallback((force?: boolean) => {
    audioEngine.toggleMusic(force);
  }, []);

  const toggleSfx = useCallback((force?: boolean) => {
    audioEngine.toggleSfx(force);
  }, []);

  const setVolume = useCallback((vol: number) => {
    audioEngine.setMasterVolume(vol);
  }, []);

  const playSfx = useCallback((id: SfxId, volumeMultiplier = 1) => {
    audioEngine.playSfx(id, volumeMultiplier);
  }, []);

  const syncSceneMusic = useCallback((scene: SceneId, introSeekSeconds?: number) => {
    audioEngine.syncSceneMusic(scene, introSeekSeconds);
  }, []);

  const duckMusic = useCallback((durationMs?: number, duckFactor?: number) => {
    audioEngine.duckMusic(durationMs, duckFactor);
  }, []);

  return {
    ...state,
    unlock,
    toggleMusic,
    toggleSfx,
    setVolume,
    playSfx,
    syncSceneMusic,
    duckMusic,
  };
}
