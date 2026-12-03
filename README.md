# AVENGERS: DOOMSDAY — Immersive Cinematic Movie Date Invitation

A full-screen, blockbuster-inspired 3D cinematic movie date invitation built with **Next.js App Router**, **Three.js / React Three Fiber**, **Custom GLSL Shaders**, **GSAP (Timeline, ScrollTrigger, Flip)**, **Framer Motion**, **Lenis Smooth Scroll**, and **Howler.js**.

## Movie Date Details
- **Movie:** Avengers: Doomsday
- **Date:** December 21, 2026 (Monday)
- **Timezone:** Asia/Manila (`UTC+8`)

## Architecture & Scenes
1. **Scene 01 — Cinematic Studio Intro (`CinematicIntro.tsx`, `ComicMontage.tsx`, `StudioLogoReveal.tsx`)**: Four-phase GSAP master timeline featuring complete darkness & dust emergence, an accelerating 3D comic-book montage powered by original illustrations & custom GLSL halftone planes, extruded 3D metallic studio letterform reveal, blackout sound drop, and a Skip Intro control.
2. **Scene 02 — Avengers: Doomsday Title Reveal (`DoomsdayReveal.tsx`)**: Full-screen 3D atmospheric environment with floating fractured obsidian debris, volumetric FBM nebula smoke shader, embers, camera impact shake, staged metallic title reveal, and ScrollTrigger camera push.
3. **Scene 03 — Classified Avengers Mission (`MissionBriefing.tsx`, `HolographicElements.tsx`)**: Futuristic tactical intelligence HUD over a 3D Fresnel holographic globe & telemetry rings with scanning laser lines, GSAP Flip acceptance state, and sci-fi sound feedback.
4. **Scene 04 — Cinematic Movie Theater & Date Invitation (`MovieTheater.tsx`, `DateInvitation.tsx`)**: 3D red velvet cinema seats, golden aisle lights, volumetric projector beam shader, parting velvet curtains, interactive `YES, LET'S GO!` trigger, and a warm respectful `I NEED TO THINK ABOUT IT` response experience.
5. **Scene 05 — Cinematic Confirmation (`DateConfirmation.tsx`)**: Anticipation blackout, dramatic impact sound, 3D radial crimson/gold particle explosion, floating extruded 3D luminous hearts, sweeping camera arc, 3D-tilting VIP confirmation ticket, and `.ics` calendar export.
6. **Scene 06 — 3D Countdown Experience (`CountdownExperience.tsx`)**: Timezone-accurate countdown targeting `2026-12-21T00:00:00+08:00` with animated 3D metallic monolith digits and zero-state `"IT'S MOVIE DATE DAY!"` reveal.

## Getting Started

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the experience.
