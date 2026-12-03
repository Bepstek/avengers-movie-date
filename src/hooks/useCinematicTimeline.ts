"use client";

import { useEffect, useRef } from "react";
import { ensureGsapPlugins, gsap } from "@/lib/animations";

export function useCinematicTimeline(
  buildTimeline: (tl: gsap.core.Timeline) => void,
  deps: React.DependencyList,
  enabled = true
) {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const scopeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      timelineRef.current = tl;
      buildTimeline(tl);
    }, scopeRef);

    return () => {
      ctx.revert();
      timelineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, ...deps]);

  return { scopeRef, timelineRef };
}
