"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronDown, Sparkles } from "lucide-react";
import { ensureGsapPlugins, gsap, ScrollTrigger, triggerCameraImpact } from "@/lib/animations";
import { cinematicBridge, useSceneManager } from "@/lib/sceneManager";
import { useAudio } from "@/hooks/useAudio";
import { CinematicButton } from "@/components/ui/CinematicButton";

export function DoomsdayReveal() {
  const { activeScene, goToScene, reducedMotion } = useSceneManager();
  const isPastIntro = activeScene !== "intro";
  const { playSfx, unlock } = useAudio();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isPastIntro || !sectionRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      // Staged blockbuster reveal timeline (runs once when entering Scene 02)
      {
        const tl = gsap.timeline();

        if (reducedMotion) {
          gsap.set(".doomsday-anim", { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" });
        } else {
          tl.fromTo(
            ".doomsday-eyebrow",
            { opacity: 0, y: 16, letterSpacing: "0.65em" },
            { opacity: 1, y: 0, letterSpacing: "0.42em", duration: 0.9, ease: "power3.out" },
            0.15
          )
            .fromTo(
              ".doomsday-avengers",
              { opacity: 0, scale: 1.24, y: 26, filter: "blur(12px)" },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 1.35,
                ease: "power4.out",
              },
              0.4
            )
            .call(() => {
              playSfx("braam", 0.92);
              triggerCameraImpact(0.55, 0.85);
            }, undefined, 1.32)
            .fromTo(
              ".doomsday-subtitle",
              { opacity: 0, scale: 1.38, y: 14, filter: "blur(14px)" },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 1.4,
                ease: "expo.out",
              },
              1.3
            )
            .fromTo(
              ".doomsday-divider",
              { scaleX: 0, opacity: 0 },
              { scaleX: 1, opacity: 1, duration: 1.0, ease: "power3.inOut" },
              2.1
            )
            .fromTo(
              ".doomsday-date",
              { opacity: 0, letterSpacing: "0.65em", y: 12 },
              { opacity: 1, letterSpacing: "0.34em", y: 0, duration: 1.0, ease: "power3.out" },
              2.25
            )
            .fromTo(
              ".doomsday-tagline",
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 1.0, ease: "power3.out" },
              2.65
            )
            .fromTo(
              ".doomsday-cta",
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" },
              3.0
            );
        }
      }

      // ScrollTrigger-driven cinematic 3D camera push toward the title
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          cinematicBridge.doomsdayPush = self.progress;
        },
        onEnter: () => goToScene("doomsday", { immediate: true }),
        onEnterBack: () => goToScene("doomsday", { immediate: true }),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isPastIntro, reducedMotion, playSfx, goToScene]);

  return (
    <section
      id="scene-doomsday"
      ref={sectionRef}
      className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-5 py-24 sm:px-8 text-center"
    >
      {/* Doomsday key art: portrait poster on mobile, widescreen on desktop */}
      <div aria-hidden="true" className="doomsday-art pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/images/doom-poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-55 md:hidden"
        />
        <Image
          src="/images/doom-wide.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-center opacity-55 md:block"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030604]/70 via-[#030604]/25 to-[#030604]" />
      </div>

      {/* Radial Atmospheric Rim Vignette behind Title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="h-[440px] w-[720px] max-w-[95vw] rounded-full blur-[110px] opacity-45"
          style={{
            background:
              "radial-gradient(circle, rgba(35, 203, 54,0.65) 0%, rgba(175, 221, 108,0.22) 48%, transparent 74%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        <p className="doomsday-anim doomsday-eyebrow opacity-0 font-mono text-[10px] sm:text-xs uppercase tracking-[0.42em] text-[#afdd6c]/85 mb-4 sm:mb-6">
          Chapter 01 · The Most Urgent Mission of 2026
        </p>

        {/* Stage 1: AVENGERS */}
        <h1 className="doomsday-anim doomsday-avengers opacity-0 font-[family-name:var(--font-display)] text-[clamp(2.65rem,11vw,7.4rem)] font-black leading-[0.95] tracking-[0.14em] text-metallic select-none">
          AVENGERS
        </h1>

        {/* Stage 2: DOOMSDAY */}
        <div className="doomsday-anim doomsday-subtitle opacity-0 mt-1 sm:mt-2 flex items-center gap-3 sm:gap-6">
          <span className="hidden sm:block h-[1px] w-14 bg-gradient-to-r from-transparent to-[#23cb36]" />
          <span className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,8.4vw,5.4rem)] font-extrabold leading-none tracking-[0.22em] text-metallic-crimson select-none">
            DOOMSDAY
          </span>
          <span className="hidden sm:block h-[1px] w-14 bg-gradient-to-l from-transparent to-[#23cb36]" />
        </div>

        {/* Light Streak Divider */}
        <div className="doomsday-anim doomsday-divider opacity-0 my-7 sm:my-9 h-[1px] w-64 sm:w-96 bg-gradient-to-r from-transparent via-[#afdd6c] to-transparent shadow-[0_0_18px_rgba(175, 221, 108,0.85)]" />

        {/* Date Lockup */}
        <p className="doomsday-anim doomsday-date opacity-0 font-mono text-sm sm:text-lg font-semibold uppercase tracking-[0.34em] text-[#cee6ad]">
          DECEMBER 16, 2026 · PH CINEMAS
        </p>

        {/* Main Tagline */}
        <p className="doomsday-anim doomsday-tagline opacity-0 mt-5 max-w-xl font-[family-name:var(--font-display)] text-base sm:text-xl italic leading-relaxed text-white/85">
          &ldquo;Some tickets are worth saving the universe for.&rdquo;
        </p>

        {/* Cinematic Push CTA */}
        <div className="doomsday-anim doomsday-cta opacity-0 mt-10 sm:mt-12 flex flex-col items-center gap-5">
          <CinematicButton
            variant="crimson"
            size="lg"
            sfx="transition"
            onClick={() => {
              unlock("mission");
              // Brief cinematic camera push before scrolling into Scene 03
              gsap.to(cinematicBridge, {
                doomsdayPush: 0.9,
                duration: 0.55,
                ease: "power2.in",
                onComplete: () => {
                  goToScene("mission", { scrollToDom: true });
                },
              });
            }}
          >
            <Sparkles className="h-4 w-4 text-[#afdd6c]" />
            <span>Enter Classified Briefing</span>
          </CinematicButton>

          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.28em] text-white/45 animate-bounce">
            <ChevronDown className="h-3.5 w-3.5 text-[#afdd6c]" />
            Scroll to Continue
          </span>
        </div>
      </div>
    </section>
  );
}
