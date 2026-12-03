"use client";

import React, { useEffect, useRef, useState } from "react";
import { ShieldAlert, Radio, CheckCircle2, Lock, Crosshair } from "lucide-react";
import { ensureGsapPlugins, Flip, gsap, ScrollTrigger, triggerCameraImpact } from "@/lib/animations";
import { useSceneManager } from "@/lib/sceneManager";
import { useAudio } from "@/hooks/useAudio";
import { CinematicButton } from "@/components/ui/CinematicButton";

const MISSION_FIELDS = [
  { label: "MISSION", value: "LIBREHA KOS DOOMSDAY" },
  { label: "SPONSOR", value: "YOU (MY HERO)" },
  { label: "MOVIE", value: "AVENGERS: DOOMSDAY" },
  { label: "DATE", value: "DECEMBER 16, 2026" },
];

export function MissionBriefing() {
  const { activeScene, missionAccepted, acceptMission, goToScene, reducedMotion } =
    useSceneManager();
  const isPastIntro = activeScene !== "intro";
  const { playSfx, unlock } = useAudio();
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const [decrypted, setDecrypted] = useState(false);

  useEffect(() => {
    if (!isPastIntro || !sectionRef.current) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        end: "bottom 35%",
        onEnter: () => {
          goToScene("mission", { immediate: true });
          setDecrypted(true);
          playSfx("uiBlip", 0.65);
        },
        onEnterBack: () => {
          goToScene("mission", { immediate: true });
        },
      });

      if (!reducedMotion) {
        gsap.fromTo(
          ".mission-reveal",
          { opacity: 0, y: 28, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.85,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );

        // Continuous holographic scan beam across panel
        gsap.fromTo(
          ".holo-scanline",
          { yPercent: -100 },
          { yPercent: 900, duration: 3.4, repeat: -1, ease: "none" }
        );
      } else {
        gsap.set(".mission-reveal", { opacity: 1, y: 0, filter: "blur(0px)" });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isPastIntro, goToScene, playSfx, reducedMotion]);

  const handleAccept = () => {
    unlock("invitation");
    triggerCameraImpact(0.28, 0.55);

    // GSAP Flip transition on security badge before advancing to Scene 04
    if (badgeRef.current && !reducedMotion) {
      const state = Flip.getState(badgeRef.current);
      acceptMission();
      requestAnimationFrame(() => {
        if (badgeRef.current) {
          Flip.from(state, {
            duration: 0.55,
            ease: "power3.out",
            scale: true,
          });
        }
      });
    } else {
      acceptMission();
    }
  };

  return (
    <section
      id="scene-mission"
      ref={sectionRef}
      className="relative z-10 min-h-screen w-full flex items-center justify-center px-4 py-24 sm:px-8"
    >
      <div className="relative w-full max-w-3xl">
        {/* Futuristic Tactical Framing Corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 sm:-inset-3 rounded-2xl border border-[#23cb36]/20"
        />

        <div className="holo-panel relative overflow-hidden rounded-2xl p-6 sm:p-10 md:p-12">
          {/* Scanning Laser Line */}
          <div
            aria-hidden="true"
            className="holo-scanline pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#23cb36]/18 to-transparent"
          />

          {/* Subtle Holographic Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #afdd6c 1px, transparent 1px), linear-gradient(to bottom, #23cb36 1px, transparent 1px)",
              backgroundSize: "34px 34px",
            }}
          />

          {/* Top Intelligence Header */}
          <div className="mission-reveal relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#23cb36]/50 bg-[#23cb36]/15 text-[#51e666] shadow-[0_0_20px_rgba(35, 203, 54,0.35)]">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#afdd6c]">
                  AVENGERS INITIATIVE
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
                  FILE // 2026-12-16 · MANILA SECTOR
                </p>
              </div>
            </div>

            <div
              ref={badgeRef}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] transition-colors ${
                missionAccepted
                  ? "border-[#afdd6c]/70 bg-[#afdd6c]/15 text-[#cbe69f]"
                  : "border-[#23cb36]/65 bg-[#23cb36]/15 text-[#65e678]"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  missionAccepted
                    ? "bg-[#afdd6c] shadow-[0_0_10px_#afdd6c]"
                    : "bg-[#2fe645] animate-ping"
                }`}
              />
              <span>
                {missionAccepted
                  ? "MISSION STATUS: ACCEPTED"
                  : "MISSION STATUS: CLASSIFIED"}
              </span>
            </div>
          </div>

          {/* Animated Classified Data Grid */}
          <div className="mission-reveal relative z-10 mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {MISSION_FIELDS.map((item) => (
              <div
                key={item.label}
                onMouseEnter={() => playSfx("uiBlip", 0.35)}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-black/45 p-4 transition-all duration-300 hover:border-[#afdd6c]/45 hover:bg-[#23cb36]/10"
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.26em] text-white/45">
                  <span>{item.label}</span>
                  <Crosshair className="h-3 w-3 text-[#23cb36]/70 transition-transform duration-300 group-hover:rotate-90 group-hover:text-[#afdd6c]" />
                </div>
                <p className="mt-2 font-[family-name:var(--font-display)] text-sm sm:text-base font-bold tracking-[0.12em] text-white">
                  {decrypted ? item.value : "████████████"}
                </p>
              </div>
            ))}
          </div>

          {/* Classified Personal Directive */}
          <div className="mission-reveal relative z-10 mt-7 sm:mt-9 rounded-xl border border-[#afdd6c]/25 bg-gradient-to-br from-[#23cb36]/12 via-black/40 to-[#afdd6c]/8 p-5 sm:p-6">
            <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[#afdd6c]/85">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              <span>ENCRYPTED VOICE TRANSMISSION</span>
            </div>
            <p className="font-[family-name:var(--font-display)] text-base sm:text-xl leading-relaxed text-white/95">
              &ldquo;The universe might be facing its greatest threat, pero mas
              dako nga threat kung di ko makatan-aw — libreha kos Doomsday
              pleaseeeeeee!&rdquo;
            </p>
          </div>

          {/* Action Footer */}
          <div className="mission-reveal relative z-10 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              <Lock className="h-3.5 w-3.5 text-[#23cb36]" />
              <span>CLEARANCE LEVEL: SPONSORSHIP PRIORITY</span>
            </div>

            <CinematicButton
              variant={missionAccepted ? "gold" : "crimson"}
              size="lg"
              sfx="uiConfirm"
              onClick={handleAccept}
              className="w-full sm:w-auto"
            >
              {missionAccepted ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>PROCEED TO THEATER</span>
                </>
              ) : (
                <span>ACCEPT THE MISSION</span>
              )}
            </CinematicButton>
          </div>
        </div>
      </div>
    </section>
  );
}
