"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music, SlidersHorizontal, Sparkles, Volume2, VolumeX } from "lucide-react";
import { useAudio } from "@/hooks/useAudio";
import { useSceneManager } from "@/lib/sceneManager";

export function MusicController() {
  const { activeScene } = useSceneManager();
  const {
    unlocked,
    musicEnabled,
    sfxEnabled,
    masterVolume,
    unlock,
    toggleMusic,
    toggleSfx,
    setVolume,
    playSfx,
  } = useAudio();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex flex-col items-end gap-2">
      <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 p-1.5 backdrop-blur-xl shadow-[0_8px_30px_rgba(0, 6, 0,0.65)]">
        {/* Music Toggle */}
        <button
          type="button"
          aria-label={musicEnabled ? "Mute background music" : "Enable background music"}
          onClick={() => {
            if (!unlocked) {
              unlock(activeScene);
              if (!musicEnabled) toggleMusic(true);
            } else {
              toggleMusic();
            }
          }}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] sm:text-xs font-mono uppercase tracking-[0.18em] transition-colors cursor-pointer ${
            unlocked && musicEnabled
              ? "bg-[#23cb36]/25 text-[#cbe69f] border border-[#23cb36]/45"
              : "text-white/65 hover:text-white border border-transparent"
          }`}
        >
          {unlocked && musicEnabled ? (
            <Music className="h-3.5 w-3.5 text-[#afdd6c]" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-white/50" />
          )}
          <span className="hidden sm:inline">
            {unlocked && musicEnabled ? "Score On" : "Sound"}
          </span>
        </button>

        {/* SFX Toggle */}
        <button
          type="button"
          aria-label={sfxEnabled ? "Mute sound effects" : "Enable sound effects"}
          onClick={() => {
            if (!unlocked) unlock(activeScene);
            const next = !sfxEnabled;
            toggleSfx(next);
            if (next) playSfx("uiBlip", 0.7);
          }}
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-[0.16em] transition-colors cursor-pointer ${
            sfxEnabled
              ? "text-[#afdd6c] hover:bg-white/10"
              : "text-white/40 hover:text-white/75"
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">SFX</span>
        </button>

        {/* Volume Popover Trigger */}
        <button
          type="button"
          aria-label="Open volume control"
          onClick={() => setOpen((o) => !o)}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors cursor-pointer ${
            open ? "bg-white/15 text-[#afdd6c]" : "text-white/70 hover:text-white"
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Expandable Volume Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-56 rounded-2xl border border-white/15 bg-[#050a06]/92 p-4 backdrop-blur-xl shadow-[0_20px_55px_rgba(0, 6, 0,0.85)]"
          >
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <Volume2 className="h-3.5 w-3.5 text-[#afdd6c]" />
                Master Volume
              </span>
              <span className="text-[#afdd6c]">{Math.round(masterVolume * 100)}%</span>
            </div>

            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={masterVolume}
              aria-label="Master audio volume"
              onChange={(e) => {
                if (!unlocked) unlock(activeScene);
                setVolume(parseFloat(e.target.value));
              }}
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#23cb36]"
            />

            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] font-mono text-white/50">
              <span>Music: {musicEnabled ? "ON" : "OFF"}</span>
              <span>SFX: {sfxEnabled ? "ON" : "OFF"}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
