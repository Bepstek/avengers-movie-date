"use client";

import { useEffect, useState } from "react";

// Target: December 16, 2026 at 00:00:00 Asia/Manila (UTC+8) — Philippine cinemas opening day
export const MOVIE_DATE_TARGET_ISO = "2026-12-16T00:00:00+08:00";
export const MOVIE_DATE_TARGET_MS = Date.parse(MOVIE_DATE_TARGET_ISO);

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isComplete: boolean;
  mounted: boolean;
}

function computeCountdown(nowMs: number, targetMs: number): Omit<CountdownState, "mounted"> {
  const diff = Math.max(0, targetMs - nowMs);
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalMs: 0,
      isComplete: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isComplete: false,
  };
}

export function useCountdown(targetMs: number = MOVIE_DATE_TARGET_MS): CountdownState {
  const [state, setState] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalMs: 1,
    isComplete: false,
    mounted: false,
  });

  useEffect(() => {
    const tick = () => {
      const next = computeCountdown(Date.now(), targetMs);
      setState({ ...next, mounted: true });
    };

    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [targetMs]);

  return state;
}
