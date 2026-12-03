"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, ChevronDown, Heart, Sparkles, Ticket } from "lucide-react";
import { ensureGsapPlugins, gsap, ScrollTrigger, triggerCameraImpact } from "@/lib/animations";
import { cinematicBridge, useSceneManager } from "@/lib/sceneManager";
import { useAudio } from "@/hooks/useAudio";
import { CinematicButton } from "@/components/ui/CinematicButton";

function downloadCalendarInvite() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Starlight Cinema//Avengers Movie Date//EN",
    "BEGIN:VEVENT",
    "UID:avengers-doomsday-libre-20261216@starlight",
    "DTSTAMP:20261203T040000Z",
    "DTSTART;TZID=Asia/Manila:20261216T190000",
    "DTEND;TZID=Asia/Manila:20261216T223000",
    "SUMMARY:Avengers: Doomsday — Libre Day!",
    "DESCRIPTION:Officially sponsored! Thank you kaayo for treating me to Avengers: Doomsday on Philippine opening day, December 16, 2026!",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Avengers-Doomsday-Libre-Day.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function DateConfirmation() {
  const { dateAccepted, goToScene, reducedMotion } = useSceneManager();
  const { playSfx } = useAudio();
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (!dateAccepted || !sectionRef.current) return;
    ensureGsapPlugins();

    // Launch the 8-step cinematic confirmation sequence!
    cinematicBridge.bgPaused = false;
    cinematicBridge.explosionSeq += 1;
    cinematicBridge.heartsIntensity = 1;
    triggerCameraImpact(0.65, 1.0);
    playSfx("celebration", 0.95);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        end: "bottom 35%",
        onEnter: () => {
          goToScene("confirmation", { immediate: true });
          cinematicBridge.heartsIntensity = 1;
        },
        onEnterBack: () => {
          goToScene("confirmation", { immediate: true });
          cinematicBridge.heartsIntensity = 1;
        },
      });

      if (!reducedMotion) {
        const tl = gsap.timeline();
        tl.fromTo(
          ".confirm-flash",
          { opacity: 0.72 },
          { opacity: 0, duration: 1.15, ease: "power3.out" },
          0
        )
          .fromTo(
            ".confirm-title",
            { opacity: 0, scale: 1.35, y: 24, filter: "blur(12px)" },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 1.15,
              ease: "expo.out",
            },
            0.18
          )
          .fromTo(
            ".confirm-subtitle",
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
            0.55
          )
          .fromTo(
            ".confirm-card",
            { opacity: 0, y: 38, rotateX: 18, scale: 0.94 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              scale: 1,
              duration: 1.1,
              ease: "power4.out",
            },
            0.78
          )
          .fromTo(
            ".confirm-actions",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" },
            1.15
          );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [dateAccepted, goToScene, playSfx, reducedMotion]);

  if (!dateAccepted) return null;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  return (
    <section
      id="scene-confirmation"
      ref={sectionRef}
      className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-4 py-24 sm:px-8 text-center"
    >
      {/* Golden-Crimson Explosion Flash */}
      <div
        aria-hidden="true"
        className="confirm-flash pointer-events-none fixed inset-0 z-40 opacity-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(199, 230, 143,0.85) 0%, rgba(35, 203, 54,0.45) 45%, transparent 80%)",
        }}
      />

      <div className="relative z-10 w-full max-w-3xl mx-auto flex flex-col items-center">
        <div className="confirm-title inline-flex items-center gap-2 rounded-full border border-[#afdd6c]/45 bg-[#afdd6c]/12 px-4 py-1.5 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.3em] text-[#cae699] mb-5">
          <Heart className="h-3.5 w-3.5 fill-[#46e66b] text-[#46e66b]" />
          <span>SPONSORSHIP CONFIRMED</span>
        </div>

        {/* Main Confirmation Title */}
        <h2 className="confirm-title font-[family-name:var(--font-display)] text-[clamp(2.5rem,10vw,5.8rem)] font-black leading-none tracking-[0.12em] text-metallic-gold">
          YES! LIBRE NA!
        </h2>

        {/* Supporting Message */}
        <p className="confirm-subtitle mt-4 sm:mt-5 font-[family-name:var(--font-display)] text-base sm:text-2xl text-white/90">
          &ldquo;Officially sponsored! Thank you kaayo, my real-life Avenger!&rdquo;
        </p>

        {/* Luxury Collector's Sponsored Ticket Card */}
        <div className="perspective-1200 mt-9 w-full max-w-xl">
          <motion.div
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
            animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            className="confirm-card preserve-3d relative overflow-hidden rounded-2xl border border-[#afdd6c]/45 bg-gradient-to-br from-[#092f0a]/90 via-[#061c06]/92 to-[#0e2c10]/88 p-6 sm:p-9 text-left shadow-[0_30px_90px_rgba(0, 6, 0,0.85),0_0_65px_rgba(175, 221, 108,0.22)] backdrop-blur-xl"
          >
            {/* Ticket Top Foil Strip */}
            <div className="flex items-center justify-between border-b border-dashed border-[#afdd6c]/30 pb-4">
              <div className="flex items-center gap-2.5">
                <Ticket className="h-5 w-5 text-[#afdd6c]" />
                <span className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#afdd6c]">
                  OFFICIAL LIBRE PASS · SPONSORED TICKET
                </span>
              </div>
              <Sparkles className="h-4 w-4 text-[#58e66d]" />
            </div>

            {/* Structured Movie Details */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              <div className="sm:col-span-3 rounded-xl border border-white/10 bg-black/40 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
                  MOVIE
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-lg sm:text-2xl font-bold tracking-[0.08em] text-metallic">
                  AVENGERS: DOOMSDAY
                </p>
              </div>

              <div className="sm:col-span-2 rounded-xl border border-white/10 bg-black/40 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
                  DATE
                </p>
                <p className="mt-1 font-mono text-sm sm:text-base font-semibold tracking-[0.14em] text-[#cde6a3]">
                  DECEMBER 16, 2026
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/40 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
                  DAY
                </p>
                <p className="mt-1 font-mono text-sm sm:text-base font-semibold tracking-[0.14em] text-[#6ce680]">
                  WEDNESDAY
                </p>
              </div>
            </div>

            {/* Heartfelt / Funny Promise */}
            <div className="mt-6 rounded-xl border border-[#afdd6c]/25 bg-gradient-to-r from-[#23cb36]/12 via-transparent to-[#afdd6c]/12 p-4 sm:p-5">
              <p className="font-[family-name:var(--font-display)] text-sm sm:text-base italic leading-relaxed text-white/90">
                &ldquo;I can&apos;t promise we&apos;ll save the universe, but I can
                promise I&apos;ll be forever grateful that you treated me to
                Doomsday! (Libreha pud kog popcorn pleaseeeeeee!)&rdquo;
              </p>
            </div>
          </motion.div>
        </div>

        {/* Actions: Save to Calendar + Proceed to 3D Countdown */}
        <div className="confirm-actions mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <CinematicButton
            variant="crimson"
            size="lg"
            sfx="transition"
            onClick={() => goToScene("countdown", { scrollToDom: true })}
            className="w-full sm:w-auto"
          >
            <span>VIEW 3D COUNTDOWN</span>
            <ChevronDown className="h-4 w-4 text-[#afdd6c]" />
          </CinematicButton>

          <CinematicButton
            variant="ghost"
            size="lg"
            sfx="uiConfirm"
            onClick={downloadCalendarInvite}
            className="w-full sm:w-auto"
          >
            <CalendarPlus className="h-4 w-4 text-[#afdd6c]" />
            <span>SAVE THE DATE (.ICS)</span>
          </CinematicButton>
        </div>
      </div>
    </section>
  );
}
