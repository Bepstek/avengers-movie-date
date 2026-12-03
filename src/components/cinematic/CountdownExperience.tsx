"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Clock, RotateCcw, Sparkles } from "lucide-react";
import { ensureGsapPlugins, gsap, ScrollTrigger } from "@/lib/animations";
import { useSceneManager } from "@/lib/sceneManager";
import { useCountdown } from "@/hooks/useCountdown";
import { CinematicButton } from "@/components/ui/CinematicButton";

const Countdown3D = dynamic(() => import("@/components/three/Countdown3D"), {
  ssr: false,
});

function CountdownMonolith({
  value,
  label,
  reducedMotion,
}: {
  value: number;
  label: string;
  reducedMotion: boolean;
}) {
  const formatted = String(value).padStart(2, "0");

  return (
    <div className="perspective-1200 group relative flex flex-col items-center">
      <div className="relative flex h-28 w-full sm:h-36 md:h-44 items-center justify-center overflow-hidden rounded-2xl border border-[#23cb36]/40 bg-gradient-to-b from-[#082509]/88 via-[#041505]/92 to-[#072108]/90 shadow-[0_24px_65px_rgba(0, 6, 0,0.85),0_0_40px_rgba(35, 203, 54,0.22),inset_0_1px_0_rgba(197, 230, 147,0.28)] backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:border-[#afdd6c]/60">
        {/* Crimson ambient backlight slit */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#4ae65f] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-white/8"
        />

        {/* Animated 3D Flip/Slide Metallic Digits */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 26, rotateX: -55, scale: 0.9 }
            }
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -26, rotateX: 55, scale: 0.9 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-studio)] text-[clamp(3.2rem,11vw,5.8rem)] leading-none tracking-[0.06em] text-metallic select-none"
          >
            {formatted}
          </motion.span>
        </AnimatePresence>

        {/* Bottom gold accent reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#afdd6c]/70 to-transparent opacity-70"
        />
      </div>

      <span className="mt-3 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#afdd6c]/90">
        {label}
      </span>
    </div>
  );
}

export function CountdownExperience() {
  const {
    dateAccepted,
    goToScene,
    replayExperience,
    reducedMotion,
    isMobile,
    webglSupported,
  } = useSceneManager();
  const countdown = useCountdown();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!dateAccepted || !sectionRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        end: "bottom 20%",
        onEnter: () => goToScene("countdown", { immediate: true }),
        onEnterBack: () => goToScene("countdown", { immediate: true }),
      });

      if (!reducedMotion) {
        gsap.fromTo(
          ".countdown-reveal",
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [dateAccepted, goToScene, reducedMotion]);

  if (!dateAccepted) return null;

  return (
    <section
      id="scene-countdown"
      ref={sectionRef}
      className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-4 py-24 sm:px-8 text-center"
    >
      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        <div className="countdown-reveal inline-flex items-center gap-2 rounded-full border border-[#23cb36]/45 bg-[#23cb36]/12 px-4 py-1.5 font-mono text-[10px] sm:text-xs uppercase tracking-[0.28em] text-[#7ee690]">
          <Clock className="h-3.5 w-3.5 text-[#afdd6c]" />
          <span>ASIA / MANILA (UTC+8) · DECEMBER 16, 2026 (PH CINEMAS)</span>
        </div>

        <h2 className="countdown-reveal mt-5 font-[family-name:var(--font-display)] text-[clamp(1.75rem,5.5vw,3.4rem)] font-bold tracking-[0.1em] text-metallic">
          COUNTDOWN TO SHOWTIME
        </h2>

        {countdown.mounted && countdown.isComplete ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-10 rounded-3xl border border-[#afdd6c]/60 bg-gradient-to-br from-[#073608]/90 via-[#041c05]/92 to-[#113313]/90 px-8 py-12 sm:px-14 sm:py-16 shadow-[0_0_95px_rgba(175, 221, 108,0.35)]"
          >
            <Sparkles className="mx-auto mb-4 h-10 w-10 text-[#afdd6c]" />
            <p className="font-[family-name:var(--font-display)] text-[clamp(2rem,7vw,4.5rem)] font-black tracking-[0.12em] text-metallic-gold">
              IT&apos;S DOOMSDAY LIBRE DAY!
            </p>
            <p className="mt-4 font-[family-name:var(--font-display)] text-base sm:text-xl text-white/85">
              Avengers: Doomsday is here — thank you kaayo for the treat!
            </p>
          </motion.div>
        ) : webglSupported ? (
          <div className="countdown-reveal mt-6 w-full">
            <Countdown3D
              days={countdown.days}
              hours={countdown.hours}
              minutes={countdown.minutes}
              seconds={countdown.seconds}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
            />
          </div>
        ) : (
          <div className="countdown-reveal mt-10 w-full grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5 md:gap-6">
            <CountdownMonolith
              value={countdown.days}
              label="DAYS"
              reducedMotion={reducedMotion}
            />
            <CountdownMonolith
              value={countdown.hours}
              label="HOURS"
              reducedMotion={reducedMotion}
            />
            <CountdownMonolith
              value={countdown.minutes}
              label="MINUTES"
              reducedMotion={reducedMotion}
            />
            <CountdownMonolith
              value={countdown.seconds}
              label="SECONDS"
              reducedMotion={reducedMotion}
            />
          </div>
        )}

        <p className="countdown-reveal mt-10 max-w-lg text-sm sm:text-base text-white/70 leading-relaxed">
          One blockbuster movie, one legendary sponsor, and every second
          counting down to December 16, 2026 (Philippine cinemas opening day).
        </p>

        <div className="countdown-reveal mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/recap"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#2fbf4f]/55 bg-[#2fbf4f]/15 px-7 py-3.5 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#d3f8bd] backdrop-blur-md shadow-[0_0_30px_rgba(47,191,79,0.28)] transition-all hover:bg-[#2fbf4f]/30 hover:text-white"
          >
            <BookOpen className="h-4 w-4 text-[#2fbf4f]" />
            <span>READ FULL DOOMSDAY RECAP</span>
          </Link>

          <CinematicButton
            variant="ghost"
            size="md"
            sfx="transition"
            onClick={replayExperience}
          >
            <RotateCcw className="h-4 w-4 text-[#afdd6c]" />
            <span>REPLAY FULL EXPERIENCE</span>
          </CinematicButton>
        </div>

        <footer className="mt-16 pt-6 border-t border-white/10 w-full max-w-md text-center font-mono text-[10px] uppercase tracking-[0.26em] text-white/35">
          AVENGERS: DOOMSDAY · LIBREHA KOS DOOMSDAY · DEC 16, 2026
        </footer>
      </div>
    </section>
  );
}
