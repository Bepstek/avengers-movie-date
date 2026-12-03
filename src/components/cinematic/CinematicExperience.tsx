"use client";

import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import Lenis from "lenis";
import { ensureGsapPlugins, gsap, ScrollTrigger } from "@/lib/animations";
import { cinematicBridge, SceneProvider, useSceneManager } from "@/lib/sceneManager";
import { AudioManager } from "@/components/audio/AudioManager";
import { MusicController } from "@/components/audio/MusicController";
import { SceneProgress } from "@/components/ui/SceneProgress";
import { CinematicIntro } from "./CinematicIntro";
import { DoomsdayReveal } from "./DoomsdayReveal";
import { MissionBriefing } from "./MissionBriefing";
import { DateInvitation } from "./DateInvitation";
import { DateConfirmation } from "./DateConfirmation";
import { CountdownExperience } from "./CountdownExperience";
import { WebGLFallbackBackdrop } from "@/components/three/CinematicCanvas";

const CinematicCanvas = dynamic(
  () => import("@/components/three/CinematicCanvas"),
  {
    ssr: false,
    loading: () => <WebGLFallbackBackdrop />,
  }
);

function CinematicStage() {
  const { activeScene, dateAccepted, reducedMotion } = useSceneManager();
  const isPastIntro = activeScene !== "intro";

  // Refresh Lenis & ScrollTrigger whenever confirmation & countdown mount
  useEffect(() => {
    if (!dateAccepted) return;
    cinematicBridge.resizeScroll?.();
    const t = window.setTimeout(() => {
      cinematicBridge.resizeScroll?.();
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(t);
  }, [dateAccepted]);

  // Initialize Lenis Smooth Scroll synchronized with GSAP ScrollTrigger once intro ends
  useEffect(() => {
    if (!isPastIntro || reducedMotion) return;
    ensureGsapPlugins();

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    cinematicBridge.resizeScroll = () => {
      lenis.resize();
    };
    cinematicBridge.scrollToElement = (el: HTMLElement) => {
      lenis.resize();
      lenis.scrollTo(el, { duration: 1.1, force: true });
    };

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger measurements when scenes mount
    const refreshTimer = window.setTimeout(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    }, 180);

    return () => {
      window.clearTimeout(refreshTimer);
      cinematicBridge.scrollToElement = null;
      cinematicBridge.resizeScroll = null;
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [isPastIntro, reducedMotion]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#030604]">
      {/* Persistent Unified 3D WebGL World */}
      <CinematicCanvas />

      {/* Subtle Atmospheric Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-20 opacity-45 mix-blend-soft-light"
      />

      {/* Audio Synchronization & Floating Controls */}
      <AudioManager />
      <MusicController />
      <SceneProgress />

      {/* Top-Left Floating Link to Full 15-Chapter Doomsday Recap Archive */}
      {isPastIntro && (
        <Link
          href="/recap"
          className="fixed top-4 left-4 sm:top-6 sm:left-6 z-50 inline-flex items-center gap-2 rounded-full border border-[#2fbf4f]/40 bg-black/65 px-3.5 py-2 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#c7f2a4] backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.65)] transition-all hover:border-[#2fbf4f] hover:bg-[#2fbf4f]/20 hover:text-white"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#2fbf4f]" />
          <span>Doomsday Recap</span>
        </Link>
      )}

      {/* SCENE 01 — Cinematic Studio Intro (Full-Viewport Sequence) */}
      <CinematicIntro />

      {/* SCENES 02 -> 06 — Seamless Scroll & Interactive Cinema Experience */}
      {activeScene !== "intro" && (
        <main className="relative z-10 w-full">
          <DoomsdayReveal />
          <MissionBriefing />
          <DateInvitation />
          <DateConfirmation />
          <CountdownExperience />
        </main>
      )}
    </div>
  );
}

export function CinematicExperience() {
  return (
    <SceneProvider>
      <CinematicStage />
    </SceneProvider>
  );
}
