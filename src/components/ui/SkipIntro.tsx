"use client";

import React from "react";
import { motion } from "framer-motion";
import { FastForward } from "lucide-react";
import { useAudio } from "@/hooks/useAudio";

interface SkipIntroProps {
  onSkip: () => void;
}

export function SkipIntro({ onSkip }: SkipIntroProps) {
  const { unlock, playSfx } = useAudio();

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      onClick={() => {
        unlock("doomsday");
        playSfx("transition", 0.85);
        onSkip();
      }}
      className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-50 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/85 backdrop-blur-md transition-all hover:border-[#afdd6c]/70 hover:bg-black/80 hover:text-[#c2e688] cursor-pointer"
    >
      <span>Skip Intro</span>
      <FastForward className="h-3.5 w-3.5 text-[#afdd6c]" />
    </motion.button>
  );
}
