"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import { cinematicBridge, useSceneManager } from "@/lib/sceneManager";
import { useAudio } from "@/hooks/useAudio";
import { SkipIntro } from "@/components/ui/SkipIntro";

/**
 * Scene 01 — Studio intro. Plays the user-supplied opening video full-screen
 * (with its own audio), then fades to black with a dramatic hit and hands off
 * to the Doomsday title reveal. The tap-to-begin gate doubles as the browser
 * audio-unlock gesture, so the video can play with sound.
 */
export function CinematicIntro() {
  const { activeScene, setIntroPhase, skipIntro, goToScene } = useSceneManager();
  const { unlock, playSfx } = useAudio();
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);
  const [started, setStarted] = useState(false);
  const [videoVisible, setVideoVisible] = useState(false);
  const [blackout, setBlackout] = useState(false);

  const isIntroActive = activeScene === "intro";

  // Reset when the experience is replayed
  useEffect(() => {
    if (!isIntroActive) return;
    finishedRef.current = false;
    setStarted(false);
    setVideoVisible(false);
    setBlackout(false);
    setIntroPhase(1);
    cinematicBridge.introDarkness = 0.6;
  }, [isIntroActive, setIntroPhase]);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIntroPhase(4);
    setBlackout(true);
    setVideoVisible(false);
    playSfx("braam", 0.9);
    window.setTimeout(() => {
      cinematicBridge.introDarkness = 0;
      goToScene("doomsday");
    }, 1500);
  }, [goToScene, playSfx, setIntroPhase]);

  const handleBegin = () => {
    const v = videoRef.current;
    unlock("intro");
    setStarted(true);
    setIntroPhase(2);
    if (!v) {
      finish();
      return;
    }
    v.currentTime = 0;
    v.muted = false;
    setVideoVisible(true);
    v.play().catch(() => {
      // Fallback: some browsers refuse unmuted play; retry muted
      v.muted = true;
      v.play().catch(() => finish());
    });
  };

  const handleSkip = () => {
    finishedRef.current = true;
    videoRef.current?.pause();
    skipIntro();
  };

  if (!isIntroActive) return null;

  return (
    <section
      aria-label="Cinematic Studio Intro"
      className="fixed inset-0 z-30 flex items-center justify-center overflow-hidden bg-black select-none"
    >
      <video
        ref={videoRef}
        src="/video/intro-opening.mp4"
        playsInline
        preload="auto"
        onEnded={finish}
        onError={finish}
        className="absolute inset-0 h-full w-full object-contain transition-opacity duration-1000"
        style={{ opacity: videoVisible ? 1 : 0 }}
      />

      {/* Fade-to-black after the video finishes */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: blackout ? 1 : 0 }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 z-20 bg-black"
      />

      <AnimatePresence>
        {!started && (
          <motion.div
            key="begin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="relative z-10 flex flex-col items-center gap-7 px-6 text-center"
          >
            <p className="font-[family-name:var(--font-display)] text-[11px] sm:text-xs uppercase tracking-[0.45em] text-[#b9e28c]/80">
              A Special Cinema Presentation
            </p>
            <button
              type="button"
              onClick={handleBegin}
              className="group inline-flex items-center gap-3 rounded-full border border-[#2fbf4f]/60 bg-black/60 px-8 py-4 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-white shadow-[0_0_40px_rgba(47,191,79,0.35)] transition-all hover:shadow-[0_0_60px_rgba(47,191,79,0.6)] cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current text-[#2fbf4f]" />
              <span>Tap to Begin</span>
            </button>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
              Sound on for the full experience
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {started && !blackout && <SkipIntro onSkip={handleSkip} />}
    </section>
  );
}
