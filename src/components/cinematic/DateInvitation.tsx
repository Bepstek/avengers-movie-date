"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Clapperboard, Heart, Popcorn, Sparkles } from "lucide-react";
import { ensureGsapPlugins, gsap, ScrollTrigger } from "@/lib/animations";
import { cinematicBridge, useSceneManager } from "@/lib/sceneManager";
import { useAudio } from "@/hooks/useAudio";
import { MovieTheater } from "./MovieTheater";
import { CinematicButton } from "@/components/ui/CinematicButton";

const THOUGHTFUL_RESPONSES = [
  {
    title: "Sige Na Pleaseeeeeee!",
    body: "Even Doctor Strange checked 14,000,605 futures and in ALL of them, ikaw ang nilibre nako sa Avengers: Doomsday. Promise, I'll be super grateful — libreha kos Doomsday pleaseeeeeee!",
  },
  {
    title: "Think About the Multiverse Karma",
    body: "Treat someone to Avengers: Doomsday and the universe will bless your wallet tenfold. Plus I'll even hold the popcorn and drinks for us!",
  },
  {
    title: "No Pressure... Just Dramatic Begging",
    body: "Take all the time you need to check your budget, boss. I'll just be right here dramatically staring at Doctor Doom until you say sige na!",
  },
];

export function DateInvitation() {
  const { activeScene, dateAccepted, acceptDate, goToScene, reducedMotion } =
    useSceneManager();
  const isPastIntro = activeScene !== "intro";
  const { playSfx, duckMusic, unlock } = useAudio();
  const sectionRef = useRef<HTMLElement>(null);
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [thinkCount, setThinkCount] = useState(0);
  const [showThinkCard, setShowThinkCard] = useState(false);
  const [triggeringYes, setTriggeringYes] = useState(false);

  useEffect(() => {
    if (!isPastIntro || !sectionRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        end: "bottom 35%",
        onEnter: () => {
          goToScene("invitation", { immediate: true });
          setCurtainsOpen(true);
        },
        onEnterBack: () => {
          goToScene("invitation", { immediate: true });
          setCurtainsOpen(true);
        },
      });

      if (!reducedMotion) {
        gsap.fromTo(
          ".invite-reveal",
          { opacity: 0, y: 26, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.95,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              once: true,
            },
          }
        );
      } else {
        gsap.set(".invite-reveal", { opacity: 1, y: 0, filter: "blur(0px)" });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isPastIntro, goToScene, reducedMotion]);

  const handleYesClick = () => {
    if (triggeringYes) return;
    setTriggeringYes(true);
    setShowThinkCard(false);
    unlock("confirmation");

    // Step 1 & 2 of Scene 05 sequence: Gradually darken & pause background animation before impact!
    cinematicBridge.bgPaused = true;
    duckMusic(1400, 0.22);

    window.setTimeout(() => {
      acceptDate();
      setTriggeringYes(false);
    }, 520);
  };

  const handleThinkClick = () => {
    unlock("invitation");
    playSfx("uiBlip", 0.75);
    setShowThinkCard(true);
    setThinkCount((c) => c + 1);
  };

  const activeNote =
    THOUGHTFUL_RESPONSES[(Math.max(1, thinkCount) - 1) % THOUGHTFUL_RESPONSES.length];

  return (
    <section
      id="scene-invitation"
      ref={sectionRef}
      className="relative z-10 min-h-screen w-full flex items-center justify-center px-4 py-24 sm:px-8"
    >
      {/* Brief anticipation darken veil when YES is clicked */}
      <AnimatePresence>
        {triggeringYes && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.88 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.48 }}
            className="fixed inset-0 z-50 bg-[#030604] pointer-events-none"
          />
        )}
      </AnimatePresence>

      <MovieTheater curtainsOpen={curtainsOpen}>
        <div className="flex flex-col items-center text-center">
          {/* Staged Opening Line */}
          <p className="invite-reveal font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#afdd6c]">
            I HAVE ONE VERY IMPORTANT REQUEST...
          </p>

          {/* Main Request */}
          <h2 className="invite-reveal mt-5 font-[family-name:var(--font-display)] text-[clamp(1.75rem,5.4vw,3.5rem)] font-bold leading-[1.15] tracking-[0.06em] text-metallic">
            PLEASE TREAT ME TO DOOMSDAY!
          </h2>

          <p className="invite-reveal mt-3 font-[family-name:var(--font-display)] text-lg sm:text-2xl font-bold tracking-[0.06em] text-metallic-gold">
            &ldquo;libreha kos doomsday pleaseeeeeee&rdquo;
          </p>

          {/* Movie & Date Pill Strip */}
          <div className="invite-reveal mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#23cb36]/40 bg-[#23cb36]/12 px-4 py-2 text-xs sm:text-sm font-medium text-white/95">
              <Clapperboard className="h-4 w-4 text-[#57e66b]" />
              <span>Movie: Avengers: Doomsday</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#afdd6c]/40 bg-[#afdd6c]/12 px-4 py-2 text-xs sm:text-sm font-medium text-[#cee6aa]">
              <Calendar className="h-4 w-4 text-[#afdd6c]" />
              <span>Date: December 16, 2026 (PH Opening)</span>
            </div>
          </div>

          {/* Poetic Line */}
          <p className="invite-reveal mt-6 max-w-lg font-[family-name:var(--font-display)] text-base sm:text-xl italic text-white/85">
            &ldquo;One blockbuster movie. One legendary sponsor. Zero regrets (plus popcorn please).&rdquo;
          </p>

          {/* Interactive Buttons */}
          <div className="invite-reveal mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <CinematicButton
              variant="gold"
              size="lg"
              sfx="celebration"
              onClick={handleYesClick}
              className="w-full sm:w-auto min-w-[230px]"
            >
              <Heart className="h-4 w-4 fill-current" />
              <span>{dateAccepted ? "CELEBRATE AGAIN!" : "SIGE NA, LIBRE TAKA!"}</span>
            </CinematicButton>

            <CinematicButton
              variant="ghost"
              size="lg"
              sfx="uiBlip"
              onClick={handleThinkClick}
              className="w-full sm:w-auto"
            >
              <Popcorn className="h-4 w-4 text-[#afdd6c]" />
              <span>PAG-HUNA-HUNA SA KO</span>
            </CinematicButton>
          </div>

          {/* Playful & Respectful Response Card */}
          <AnimatePresence mode="wait">
            {showThinkCard && (
              <motion.div
                key={`think-${thinkCount}`}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="mt-7 w-full max-w-xl rounded-xl border border-[#afdd6c]/35 bg-black/65 p-5 sm:p-6 text-left backdrop-blur-md shadow-[0_14px_45px_rgba(0, 6, 0,0.65)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-sm sm:text-base font-semibold text-[#c2e688]">
                    <Sparkles className="h-4 w-4 text-[#afdd6c]" />
                    {activeNote.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowThinkCard(false)}
                    className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  {activeNote.body}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </MovieTheater>
    </section>
  );
}
