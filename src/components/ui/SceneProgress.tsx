"use client";

import React from "react";
import { motion } from "framer-motion";
import { SCENE_META, SCENE_ORDER, useSceneManager, type SceneId } from "@/lib/sceneManager";
import { useAudio } from "@/hooks/useAudio";

export function SceneProgress() {
  const { activeScene, dateAccepted, goToScene } = useSceneManager();
  const { playSfx, unlock } = useAudio();

  if (activeScene === "intro") return null;

  // Scenes accessible in the chapter rail
  const visibleScenes: SceneId[] = dateAccepted
    ? SCENE_ORDER.filter((s) => s !== "intro")
    : ["doomsday", "mission", "invitation"];

  return (
    <nav
      aria-label="Cinematic chapter navigation"
      className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-3"
    >
      {visibleScenes.map((sceneId) => {
        const meta = SCENE_META[sceneId];
        const isActive = activeScene === sceneId;

        return (
          <button
            key={sceneId}
            type="button"
            onClick={() => {
              unlock(sceneId);
              playSfx("uiBlip", 0.7);
              goToScene(sceneId, { scrollToDom: true });
            }}
            className="group flex items-center gap-2.5 py-1 cursor-pointer"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.22em] transition-all duration-300 ${
                isActive
                  ? "opacity-100 text-[#afdd6c] translate-x-0"
                  : "opacity-0 translate-x-2 text-white/60 group-hover:opacity-100 group-hover:translate-x-0"
              }`}
            >
              {meta.code} · {meta.label}
            </span>
            <span className="relative flex h-3 w-3 items-center justify-center">
              {isActive && (
                <motion.span
                  layoutId="active-scene-dot-ring"
                  className="absolute inset-0 rounded-full border border-[#afdd6c] shadow-[0_0_12px_rgba(175, 221, 108,0.85)]"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                />
              )}
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  isActive
                    ? "bg-[#23cb36]"
                    : "bg-white/30 group-hover:bg-[#afdd6c]"
                }`}
              />
            </span>
          </button>
        );
      })}
    </nav>
  );
}
