"use client";

import React from "react";
import { motion } from "framer-motion";
import { useAudio } from "@/hooks/useAudio";

interface CinematicButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "crimson" | "gold" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  sfx?: "uiConfirm" | "uiBlip" | "celebration" | "transition";
  ariaLabel?: string;
}

export function CinematicButton({
  children,
  onClick,
  variant = "crimson",
  size = "md",
  className = "",
  disabled = false,
  type = "button",
  sfx = "uiConfirm",
  ariaLabel,
}: CinematicButtonProps) {
  const { playSfx, unlock } = useAudio();

  const sizeClasses = {
    sm: "px-4 py-2 text-xs tracking-[0.22em]",
    md: "px-7 py-3.5 text-xs sm:text-sm tracking-[0.22em]",
    lg: "px-8 py-4 text-sm sm:text-base tracking-[0.22em]",
  }[size];

  const variantClasses = {
    crimson:
      "bg-gradient-to-r from-[#158124] via-[#21c333] to-[#188c27] text-white border border-[#65e678]/45 shadow-[0_0_32px_rgba(35, 203, 54,0.45)] hover:shadow-[0_0_46px_rgba(175, 221, 108,0.45)]",
    gold:
      "bg-gradient-to-r from-[#6ca323] via-[#afdd6c] to-[#7ab52b] text-[#071e08] font-bold border border-[#fff2cb]/65 shadow-[0_0_34px_rgba(175, 221, 108,0.42)] hover:shadow-[0_0_52px_rgba(175, 221, 108,0.72)]",
    ghost:
      "bg-black/45 text-[#f0e5eb] border border-white/20 hover:border-[#afdd6c]/60 hover:bg-white/8 backdrop-blur-md",
  }[variant];

  return (
    <motion.button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={disabled ? undefined : { scale: 1.03, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      onMouseEnter={() => playSfx("uiBlip", 0.55)}
      onClick={() => {
        unlock();
        playSfx(sfx);
        onClick?.();
      }}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full uppercase font-semibold transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${className}`}
    >
      {/* Animated specular light sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </motion.button>
  );
}
