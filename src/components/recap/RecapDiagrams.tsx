"use client";

import React from "react";
import { ArrowRight, GitBranch, Layers, Shield, Sparkles, Zap } from "lucide-react";

type DiagramId =
  | "universes"
  | "mcu-timeline"
  | "infinity-stones"
  | "multiverse-tree"
  | "incursion"
  | "doom-power"
  | "cosmic-hierarchy"
  | "secret-wars-flow";

export function RecapDiagram({ id }: { id: DiagramId }) {
  switch (id) {
    case "universes":
      return (
        <div className="rounded-xl border border-[#2fbf4f]/30 bg-[#040c06]/85 p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#9de38a] mb-4">
            VISUAL MAP · MULTIVERSE CONTINUITIES COLLIDING IN DOOMSDAY
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                code: "EARTH-616",
                name: "Core MCU",
                desc: "Avengers, New Avengers (Thunderbolts*), Wakanda, Shang-Chi, Strange",
                accent: "border-[#2fbf4f]/60 bg-[#2fbf4f]/10",
              },
              {
                code: "EARTH-828",
                name: "Fantastic Four",
                desc: "1960s Retro-Futuristic Earth · Reed, Sue, Johnny, Ben, Franklin & Doom",
                accent: "border-[#7ce3b0]/55 bg-[#7ce3b0]/10",
              },
              {
                code: "EARTH-10005",
                name: "Fox X-Men",
                desc: "Xavier, Magneto, Cyclops, Beast, Nightcrawler, Mystique, Deadpool, Wolverine",
                accent: "border-[#b9e28c]/55 bg-[#b9e28c]/10",
              },
              {
                code: "SONY / OTHER",
                name: "Spider-Verse & 838",
                desc: "Earth-96283 (Tobey), Earth-120703 (Andrew), Earth-838 (Illuminati), X-Men '97",
                accent: "border-white/20 bg-white/5",
              },
            ].map((u) => (
              <div key={u.code} className={`rounded-lg border p-3.5 ${u.accent}`}>
                <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-[#b9e28c]">
                  {u.code}
                </span>
                <h4 className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold text-white">
                  {u.name}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">{u.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 rounded-lg border border-dashed border-[#2fbf4f]/40 bg-black/40 px-4 py-2.5 text-center font-mono text-[11px] text-[#c7f2a4]">
            <span>EARTH-616</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#2fbf4f]" />
            <span>INCURSION CONVERGENCE (AVENGERS: DOOMSDAY)</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#2fbf4f]" />
            <span>EARTH-828 + EARTH-10005</span>
          </div>
        </div>
      );

    case "mcu-timeline":
      return (
        <div className="rounded-xl border border-[#2fbf4f]/30 bg-[#040c06]/85 p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#9de38a] mb-4">
            VISUAL TIMELINE · MCU PHASES 1–6 (2008 → 2027)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { phase: "PHASE 1", span: "2008–2012", saga: "Infinity Saga", key: "Iron Man → Battle of New York" },
              { phase: "PHASE 2", span: "2013–2015", saga: "Infinity Saga", key: "HYDRA Fall → Ultron & Vision" },
              { phase: "PHASE 3", span: "2016–2019", saga: "Infinity Saga", key: "Civil War → Infinity War & Endgame" },
              { phase: "PHASE 4", span: "2021–2022", saga: "Multiverse Saga", key: "WandaVision, Loki S1, No Way Home, Incursions" },
              { phase: "PHASE 5", span: "2023–2025", saga: "Multiverse Saga", key: "Loki S2, Deadpool & Wolverine, Brave New World, Thunderbolts*" },
              { phase: "PHASE 6", span: "2025–2027", saga: "Multiverse Finale", key: "Fantastic Four: First Steps → Brand New Day → Doomsday → Secret Wars" },
            ].map((p) => (
              <div
                key={p.phase}
                className="rounded-lg border border-white/10 bg-black/45 p-3.5 hover:border-[#2fbf4f]/50 transition-colors"
              >
                <div className="flex items-center justify-between font-mono text-[10px] text-[#9de38a]">
                  <span className="font-bold">{p.phase}</span>
                  <span>{p.span}</span>
                </div>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-white/50">
                  {p.saga}
                </p>
                <p className="mt-1.5 text-xs text-white/85 leading-relaxed">{p.key}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "infinity-stones":
      return (
        <div className="rounded-xl border border-[#2fbf4f]/30 bg-[#040c06]/85 p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#9de38a] mb-4">
            VISUAL MATRIX · THE SIX INFINITY STONES (ACTIVE ONLY IN HOME UNIVERSE)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { name: "SPACE", color: "bg-blue-500/20 border-blue-400/50 text-blue-200", vessel: "Tesseract · Creates 2012 Loki branch" },
              { name: "MIND", color: "bg-yellow-500/20 border-yellow-400/50 text-yellow-200", vessel: "Loki's Scepter · Awakened Vision & Wanda" },
              { name: "REALITY", color: "bg-red-500/20 border-red-400/50 text-red-200", vessel: "Aether · Alters matter & physical law" },
              { name: "POWER", color: "bg-purple-500/20 border-purple-400/50 text-purple-200", vessel: "The Orb · Raw planetary destruction" },
              { name: "TIME", color: "bg-emerald-500/20 border-emerald-400/60 text-emerald-200", vessel: "Eye of Agamotto · 14,000,605 futures" },
              { name: "SOUL", color: "bg-orange-500/20 border-orange-400/50 text-orange-200", vessel: "Vormir · Cost Gamora & Natasha" },
            ].map((s) => (
              <div key={s.name} className={`rounded-lg border p-3 ${s.color}`}>
                <p className="font-mono text-xs font-bold tracking-[0.2em]">{s.name}</p>
                <p className="mt-1 text-[11px] text-white/80 leading-snug">{s.vessel}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "multiverse-tree":
      return (
        <div className="rounded-xl border border-[#2fbf4f]/30 bg-[#040c06]/85 p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#9de38a] mb-4">
            VISUAL ARCHITECTURE · SACRED TIMELINE → YGGDRASIL MULTIVERSE &amp; TVA
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            <div className="rounded-lg border border-white/15 bg-black/50 p-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-white/80">
                <Layers className="h-4 w-4 text-[#9de38a]" />
                <span>1. SACRED TIMELINE (OLD)</span>
              </div>
              <p className="mt-2 text-xs text-white/70 leading-relaxed">
                He Who Remains isolated one curated timeline loop. Any Nexus Event creating a branch was erased (&ldquo;pruned&rdquo;) by the TVA into the Void.
              </p>
            </div>
            <div className="rounded-lg border border-[#2fbf4f]/60 bg-[#2fbf4f]/12 p-4 shadow-[0_0_24px_rgba(47,191,79,0.2)]">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#c8f7b8]">
                <GitBranch className="h-4 w-4 text-[#2fbf4f]" />
                <span>2. GOD LOKI&apos;S YGGDRASIL (NOW)</span>
              </div>
              <p className="mt-2 text-xs text-white/85 leading-relaxed">
                Loki shattered the Temporal Loom and infused dying timelines with his emerald magic, holding infinite parallel worlds alive at the End of Time.
              </p>
            </div>
            <div className="rounded-lg border border-[#b9e28c]/45 bg-black/50 p-4">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#b9e28c]">
                <Shield className="h-4 w-4 text-[#b9e28c]" />
                <span>3. REFORMED TVA</span>
              </div>
              <p className="mt-2 text-xs text-white/75 leading-relaxed">
                No longer prunes innocent branches. Now monitors Anchor Beings, tracks Kang variants, and guards against catastrophic Incursions.
              </p>
            </div>
          </div>
        </div>
      );

    case "incursion":
      return (
        <div className="rounded-xl border border-[#2fbf4f]/30 bg-[#040c06]/85 p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#9de38a] mb-4">
            VISUAL PROCESS · HOW AN INCURSION DESTROYS REALITIES
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {[
              { step: "STEP 1", title: "Boundary Fracture", desc: "Dreamwalking or mass multiversal crossing weakens dimensional walls." },
              { step: "STEP 2", title: "8-Hour Sky Collision", desc: "Two parallel Earths appear in each other's skies as timelines intersect." },
              { step: "STEP 3", title: "Zero-Sum Choice", desc: "Destroy one Earth to save both universes—or let both universes die completely." },
            ].map((item, idx) => (
              <React.Fragment key={item.step}>
                <div className="flex-1 rounded-lg border border-[#2fbf4f]/35 bg-black/50 p-3.5">
                  <span className="font-mono text-[10px] font-bold text-[#2fbf4f]">{item.step}</span>
                  <h4 className="mt-1 text-sm font-bold text-white">{item.title}</h4>
                  <p className="mt-1 text-xs text-white/75 leading-relaxed">{item.desc}</p>
                </div>
                {idx < 2 && (
                  <ArrowRight className="hidden sm:block h-4 w-4 shrink-0 text-[#2fbf4f]" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      );

    case "doom-power":
      return (
        <div className="rounded-xl border border-[#2fbf4f]/30 bg-[#040c06]/85 p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#9de38a] mb-4">
            POWER BREAKDOWN · VICTOR VON DOOM (BASE MORTAL VS. COSMIC PREP)
          </p>
          <div className="space-y-3">
            {[
              { label: "Scientific Intellect & Time-Platform Tech", pct: 98, note: "Second only to Reed Richards" },
              { label: "Eldritch & Dark Sorcery", pct: 94, note: "Rivals Sorcerer Supreme Stephen Strange" },
              { label: "Titanium Armor, Force Fields & Doombots", pct: 92, note: "Magic-infused Stark-tier engineering" },
              { label: "Willpower & Strategic Preparation", pct: 100, note: "Capable of stealing power from Beyonders & Galactus" },
              { label: "Political Immunity & Latverian Resources", pct: 90, note: "Absolute sovereign monarch" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <span className="font-semibold text-white/90">{stat.label}</span>
                  <span className="font-mono text-[11px] text-[#9de38a]">{stat.note}</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#166b2d] via-[#2fbf4f] to-[#b9e28c]"
                    style={{ width: `${stat.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "cosmic-hierarchy":
      return (
        <div className="rounded-xl border border-[#2fbf4f]/30 bg-[#040c06]/85 p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#9de38a] mb-4">
            COSMIC HIERARCHY · FROM SUPREME CREATOR TO OMEGA HEROES (CONTEXT-DEPENDENT)
          </p>
          <div className="space-y-2">
            {[
              { tier: "TIER 1 · OMNIVERSE", names: "The One Above All", width: "w-full sm:w-[46%] mx-auto", style: "border-[#c7f2a4]/70 bg-[#2fbf4f]/25" },
              { tier: "TIER 2 · MULTIVERSAL", names: "The Living Tribunal · The Beyonders · God Emperor Doom", width: "w-full sm:w-[62%] mx-auto", style: "border-[#2fbf4f]/60 bg-[#2fbf4f]/16" },
              { tier: "TIER 3 · ABSTRACTS", names: "Eternity · Infinity · Death · Phoenix Force", width: "w-full sm:w-[76%] mx-auto", style: "border-[#2fbf4f]/45 bg-[#12381c]/45" },
              { tier: "TIER 4 · COSMIC FORCES", names: "Galactus · Celestials · Molecule Man · God Loki", width: "w-full sm:w-[88%] mx-auto", style: "border-white/20 bg-black/55" },
              { tier: "TIER 5 · OMEGA & AVENGERS", names: "Franklin Richards · Scarlet Witch · Sentry · Doctor Strange · Thor · Doctor Doom (Base) · Kang", width: "w-full mx-auto", style: "border-white/15 bg-black/70" },
            ].map((row) => (
              <div key={row.tier} className={`rounded-lg border px-4 py-2.5 text-center ${row.width} ${row.style}`}>
                <p className="font-mono text-[10px] font-bold tracking-[0.22em] text-[#9de38a]">
                  {row.tier}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-white/90">{row.names}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "secret-wars-flow":
      return (
        <div className="rounded-xl border border-[#2fbf4f]/30 bg-[#040c06]/85 p-5 sm:p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#9de38a] mb-4">
            FLOWCHART · HICKMAN&apos;S SECRET WARS (2015) STORYLINE
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { icon: Zap, step: "01 · INCURSIONS", text: "Beyonders trigger Molecule Man bombs; Illuminati fracture trying to stop colliding Earths." },
              { icon: Shield, step: "02 · DOOM'S COUP", text: "Doom, Strange & Owen Reece slay the Beyonders; Doom absorbs omnipotent power." },
              { icon: Sparkles, step: "03 · BATTLEWORLD", text: "Multiverse dies. God Emperor Doom stitches surviving shards into Battleworld with Thor Corps." },
              { icon: GitBranch, step: "04 · REBIRTH", text: "Life Raft survivors confront Doom; Reed & Franklin Richards rebuild a unified Prime Multiverse." },
            ].map((node) => {
              const Icon = node.icon;
              return (
                <div key={node.step} className="rounded-lg border border-[#2fbf4f]/35 bg-black/50 p-3.5">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-[#9de38a]">
                    <Icon className="h-3.5 w-3.5 text-[#2fbf4f]" />
                    <span>{node.step}</span>
                  </div>
                  <p className="mt-2 text-xs text-white/80 leading-relaxed">{node.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      );
  }
}
