"use client";

import React from "react";
import { motion } from "framer-motion";

interface MovieTheaterProps {
  curtainsOpen: boolean;
  children: React.ReactNode;
}

/**
 * Romantic 3D-synced Movie Theater Framing Overlay:
 * Velvet side curtains, overhead projector lens glow, and illuminated silver screen canvas
 * floating directly over the live Three.js red velvet seats & volumetric projector beam.
 */
export function MovieTheater({ curtainsOpen, children }: MovieTheaterProps) {
  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Overhead Cinema Projector Lens Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-3 flex flex-col items-center"
      >
        <div className="h-2 w-2 rounded-full bg-[#fff5d6] shadow-[0_0_24px_8px_rgba(175, 221, 108,0.75)]" />
        <div
          className="h-10 sm:h-14 w-56 sm:w-96 opacity-45"
          style={{
            background:
              "linear-gradient(180deg, rgba(197, 230, 147,0.65) 0%, rgba(35, 203, 54,0.18) 65%, transparent 100%)",
            clipPath: "polygon(47% 0%, 53% 0%, 100% 100%, 0% 100%)",
          }}
        />
      </div>

      {/* Curved Widescreen Cinema Frame */}
      <div className="relative overflow-hidden rounded-2xl border border-[#afdd6c]/30 bg-gradient-to-b from-[#062007]/82 via-[#041605]/88 to-[#051d05]/86 shadow-[0_30px_110px_rgba(0, 6, 0,0.92),0_0_75px_rgba(35, 203, 54,0.22)] backdrop-blur-md">
        {/* Left Velvet Theater Curtain */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ x: curtainsOpen ? "-82%" : "0%" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2"
          style={{
            background:
              "repeating-linear-gradient(90deg, #104d1c 0px, #167828 18px, #0d3b17 36px)",
            boxShadow: "inset -18px 0 36px rgba(0, 6, 0,0.75)",
          }}
        />

        {/* Right Velvet Theater Curtain */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ x: curtainsOpen ? "82%" : "0%" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2"
          style={{
            background:
              "repeating-linear-gradient(90deg, #0d3b17 0px, #167828 18px, #104d1c 36px)",
            boxShadow: "inset 18px 0 36px rgba(0, 6, 0,0.75)",
          }}
        />

        {/* Subtle Projected Screen Warm Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 65% at 50% 35%, rgba(192, 230, 147,0.09) 0%, rgba(35, 203, 54,0.07) 48%, rgba(2, 11, 2,0.78) 100%)",
          }}
        />

        {/* Projected Cinema Content */}
        <div className="relative z-10 px-6 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16">
          {children}
        </div>
      </div>

      {/* Subtle Theater Seat Silhouette Accent Below Screen */}
      <div
        aria-hidden="true"
        className="pointer-events-none mt-4 flex items-center justify-center gap-3 text-[10px] font-mono uppercase tracking-[0.3em] text-[#afdd6c]/60"
      >
        <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#afdd6c]/50" />
        <span>ROW G · IMAX TICKET + POPCORN SPONSORSHIP</span>
        <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#afdd6c]/50" />
      </div>
    </div>
  );
}
