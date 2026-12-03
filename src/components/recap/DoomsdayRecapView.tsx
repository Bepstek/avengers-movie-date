"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Film,
  Flame,
  HelpCircle,
  Music,
  Search,
  ShieldAlert,
  Sparkles,
  Users,
  VolumeX,
} from "lucide-react";
import { useAudio } from "@/hooks/useAudio";
import {
  CHARACTER_PROFILES,
  COMIC_READING_ORDER,
  DOOMSDAY_THEORIES,
  FINAL_PREP,
  MARVEL_WATCHLIST,
  RECAP_CHAPTERS,
  type CharacterProfile,
  type WatchlistItem,
} from "@/lib/recapData";
import { RecapDiagram } from "./RecapDiagrams";

const CHAPTER_NAV = [
  ...RECAP_CHAPTERS.map((c) => ({ id: c.id, number: c.number, title: c.title })),
  { id: "important-characters", number: "10", title: "All Important Characters" },
  { id: "doomsday-theories", number: "11", title: "Theories & Predictions" },
  { id: "complete-watchlist", number: "12", title: "Complete Marvel Watchlist" },
  { id: "comics-reading-order", number: "13", title: "Comics Reading Order" },
  { id: "visual-diagrams", number: "14", title: "Visual Diagrams Hub" },
  { id: "final-preparation", number: "15", title: "Final Prep for Doomsday" },
];

const TAG_STYLES: Record<string, string> = {
  Confirmed: "border-[#2fbf4f]/60 bg-[#2fbf4f]/15 text-[#b9f7c6]",
  Rumored: "border-amber-400/50 bg-amber-400/15 text-amber-200",
  Speculative: "border-sky-400/45 bg-sky-400/15 text-sky-200",
  "Comic Lore": "border-[#b9e28c]/50 bg-[#b9e28c]/12 text-[#d9f7b5]",
};

export function DoomsdayRecapView() {
  const [search, setSearch] = useState("");
  const [factionFilter, setFactionFilter] = useState<string>("All");
  const [watchlistOrder, setWatchlistOrder] = useState<"doomsday" | "chrono">("doomsday");
  const [importanceFilter, setImportanceFilter] = useState<string>("All");
  const { unlocked, musicEnabled, unlock, toggleMusic } = useAudio();

  const query = search.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!query) return RECAP_CHAPTERS;
    return RECAP_CHAPTERS.filter(
      (c) =>
        c.title.toLowerCase().includes(query) ||
        c.summary.toLowerCase().includes(query) ||
        c.subsections.some(
          (s) =>
            s.heading.toLowerCase().includes(query) ||
            s.paragraphs.some((p) => p.toLowerCase().includes(query)) ||
            s.bullets?.some((b) => b.toLowerCase().includes(query))
        )
    );
  }, [query]);

  const filteredCharacters = useMemo(() => {
    return CHARACTER_PROFILES.filter((ch: CharacterProfile) => {
      const matchFaction = factionFilter === "All" || ch.faction === factionFilter;
      const matchQuery =
        !query ||
        ch.name.toLowerCase().includes(query) ||
        ch.alias.toLowerCase().includes(query) ||
        ch.origin.toLowerCase().includes(query) ||
        ch.doomsdayRole.toLowerCase().includes(query);
      return matchFaction && matchQuery;
    });
  }, [factionFilter, query]);

  const sortedWatchlist = useMemo(() => {
    return [...MARVEL_WATCHLIST]
      .filter((item: WatchlistItem) => {
        const matchImp = importanceFilter === "All" || item.importance === importanceFilter;
        const matchQ =
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.whyItMatters.toLowerCase().includes(query);
        return matchImp && matchQ;
      })
      .sort((a, b) =>
        watchlistOrder === "doomsday"
          ? a.doomsdayOrder - b.doomsdayOrder
          : a.chronoOrder - b.chronoOrder
      );
  }, [importanceFilter, query, watchlistOrder]);

  return (
    <div className="min-h-screen bg-[#030604] text-[#edf5ee]">
      {/* Sticky Top Archive Bar */}
      <header className="sticky top-0 z-40 border-b border-[#2fbf4f]/25 bg-[#030604]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#2fbf4f]/40 bg-[#2fbf4f]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#c7f2a4] transition-colors hover:bg-[#2fbf4f]/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Doomsday</span>
          </Link>

          <div className="hidden md:flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-white/60">
            <BookOpen className="h-3.5 w-3.5 text-[#2fbf4f]" />
            <span>DOOMSDAY ARCHIVE · COMPLETE 15-CHAPTER BRIEFING</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (!unlocked) {
                  unlock("doomsday");
                  if (!musicEnabled) toggleMusic(true);
                } else {
                  toggleMusic();
                }
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                unlocked && musicEnabled
                  ? "border-[#2fbf4f]/55 bg-[#2fbf4f]/20 text-[#c7f2a4]"
                  : "border-white/15 bg-black/50 text-white/65 hover:text-white"
              }`}
            >
              {unlocked && musicEnabled ? (
                <Music className="h-3.5 w-3.5 text-[#2fbf4f]" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {unlocked && musicEnabled ? "Music On" : "Play Music"}
              </span>
            </button>

            <div className="relative w-36 sm:w-56">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9de38a]/70" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search lore, heroes..."
                className="w-full rounded-full border border-white/15 bg-black/60 py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-white/40 focus:border-[#2fbf4f] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner featuring Doomsday Key Art & Official Logo */}
      <section className="relative overflow-hidden border-b border-[#2fbf4f]/25">
        <div className="absolute inset-0">
          <Image
            src="/images/doom-wide.jpg"
            alt="Doctor Doom emerging from emerald mist"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030604]/65 via-[#030604]/70 to-[#030604]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-5 py-14 sm:py-20 text-center">
          <div className="mx-auto mb-5 w-52 sm:w-72">
            <Image
              src="/images/doom-logo.png"
              alt="Avengers: Doomsday logo"
              width={480}
              height={180}
              className="h-auto w-full object-contain drop-shadow-[0_0_32px_rgba(47,191,79,0.5)]"
            />
          </div>

          <p className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#9de38a]">
            THE COMPLETE MARVEL UNIVERSE EXPLAINED · UPDATED DECEMBER 2026
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-2xl sm:text-4xl md:text-5xl font-bold tracking-[0.06em] text-white">
            Full Continuity Briefing Before{" "}
            <span className="text-metallic-gold">Avengers: Doomsday</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-white/75">
            Every Earth designation, Infinity &amp; Multiverse Saga turning point,
            Doctor Doom&apos;s comic &amp; MCU dossier, Franklin Richards, the X-Men,
            Jonathan Hickman&apos;s Secret Wars (2015), verified theories, and
            watchlists—ready for the December 16, 2026 Philippine cinema opening of Doomsday.
          </p>

          {/* Quick Jump Pills on Mobile */}
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            {[
              { href: "#doctor-doom-history", label: "Doctor Doom" },
              { href: "#fantastic-four-franklin", label: "Fantastic Four & Franklin" },
              { href: "#secret-wars-2015", label: "Secret Wars (2015)" },
              { href: "#doomsday-theories", label: "12 Theories" },
              { href: "#complete-watchlist", label: "Watchlist" },
              { href: "#final-preparation", label: "30 Essentials" },
            ].map((pill) => (
              <a
                key={pill.href}
                href={pill.href}
                className="rounded-full border border-[#2fbf4f]/35 bg-black/55 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c7f2a4] hover:border-[#2fbf4f] hover:bg-[#2fbf4f]/20 transition-colors"
              >
                {pill.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Chapter Sidebar */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-8 px-4 py-10 sm:px-6">
        {/* Desktop Sticky TOC */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#07110a]/85 p-4">
            <p className="mb-3 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#9de38a]">
              <Compass className="h-3.5 w-3.5" />
              <span>15 Chapters</span>
            </p>
            <nav className="space-y-1">
              {CHAPTER_NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex items-start gap-2.5 rounded-lg px-2.5 py-1.5 text-xs text-white/70 transition-colors hover:bg-[#2fbf4f]/15 hover:text-[#c7f2a4]"
                >
                  <span className="font-mono text-[10px] text-[#2fbf4f] mt-0.5">
                    {item.number}
                  </span>
                  <span className="leading-snug">{item.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Encyclopedia Chapters */}
        <main className="space-y-14 min-w-0">
          {/* CHAPTERS 01 - 09 */}
          {filteredChapters.map((chapter) => (
            <article
              key={chapter.id}
              id={chapter.id}
              className="scroll-mt-20 overflow-hidden rounded-2xl border border-[#2fbf4f]/25 bg-[#07110a]/75 shadow-[0_20px_60px_rgba(0,0,0,0.65)]"
            >
              {/* Chapter Visual Banner */}
              <div className="relative h-44 sm:h-56 w-full overflow-hidden border-b border-[#2fbf4f]/20">
                <Image
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 960px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07110a] via-[#07110a]/55 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-7">
                  <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-[#9de38a]">
                    CHAPTER {chapter.number}
                  </span>
                  <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl sm:text-3xl font-bold text-white">
                    {chapter.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-white/75">{chapter.subtitle}</p>
                </div>
              </div>

              <div className="p-5 sm:p-7 space-y-6">
                <p className="text-sm sm:text-base leading-relaxed text-[#d7f0d9] font-medium border-l-2 border-[#2fbf4f] pl-4">
                  {chapter.summary}
                </p>

                {chapter.diagramId && <RecapDiagram id={chapter.diagramId} />}

                <div className="space-y-6">
                  {chapter.subsections.map((sub) => (
                    <div
                      key={sub.heading}
                      className="rounded-xl border border-white/8 bg-black/35 p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-bold text-white">
                          {sub.heading}
                        </h3>
                        {sub.tag && (
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] ${
                              TAG_STYLES[sub.tag] ?? ""
                            }`}
                          >
                            {sub.tag}
                          </span>
                        )}
                      </div>

                      {sub.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-sm leading-relaxed text-white/80">
                          {p}
                        </p>
                      ))}

                      {sub.bullets && (
                        <ul className="space-y-2 pt-1">
                          {sub.bullets.map((b, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-white/80"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2fbf4f]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {sub.callout && (
                        <div className="mt-3 rounded-lg border border-[#2fbf4f]/35 bg-[#2fbf4f]/10 p-4">
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#b9f7c6]">
                            {sub.callout.title}
                          </p>
                          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-white/85">
                            {sub.callout.body}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}

          {/* CHAPTER 10: ALL IMPORTANT MARVEL CHARACTERS */}
          <section
            id="important-characters"
            className="scroll-mt-20 rounded-2xl border border-[#2fbf4f]/25 bg-[#07110a]/75 p-5 sm:p-7 space-y-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#9de38a]">
                  CHAPTER 10 · CHARACTER DOSSIERS
                </span>
                <h2 className="mt-1 flex items-center gap-2.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                  <Users className="h-6 w-6 text-[#2fbf4f]" />
                  <span>All Important Marvel Characters</span>
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  "All",
                  "Original Avengers",
                  "New Avengers & Thunderbolts",
                  "Fantastic Four",
                  "X-Men",
                  "Supernatural & Cosmic",
                  "Multiversal Villains",
                ].map((fac) => (
                  <button
                    key={fac}
                    type="button"
                    onClick={() => setFactionFilter(fac)}
                    className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                      factionFilter === fac
                        ? "bg-[#2fbf4f] text-[#031006] font-bold"
                        : "border border-white/15 bg-black/40 text-white/70 hover:border-[#2fbf4f]/60"
                    }`}
                  >
                    {fac}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredCharacters.map((ch) => (
                <div
                  key={ch.name}
                  className="rounded-xl border border-white/10 bg-black/45 p-5 space-y-3 hover:border-[#2fbf4f]/45 transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                        {ch.name}
                      </h3>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9de38a]">
                        {ch.alias} {ch.actor ? `· ${ch.actor}` : ""}
                      </p>
                    </div>
                    <span className="rounded-full border border-[#2fbf4f]/35 bg-[#2fbf4f]/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-[#b9f7c6]">
                      {ch.faction}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs leading-relaxed text-white/80">
                    <p><strong className="text-white">Origin:</strong> {ch.origin}</p>
                    <p><strong className="text-white">Powers:</strong> {ch.powers}</p>
                    <p><strong className="text-white">Weaknesses:</strong> {ch.weaknesses}</p>
                    <p><strong className="text-white">Relationships:</strong> {ch.relationships}</p>
                    <p><strong className="text-white">2026 MCU Status:</strong> {ch.mcuStatus2026}</p>
                    <p><strong className="text-white">Comic Counterpart:</strong> {ch.comicCounterpart} ({ch.keyStorylines})</p>
                    <p className="pt-1 text-[#c7f2a4]">
                      <strong>Doomsday / Secret Wars Role:</strong> {ch.doomsdayRole}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CHAPTER 11: AVENGERS: DOOMSDAY THEORIES & PREDICTIONS */}
          <section
            id="doomsday-theories"
            className="scroll-mt-20 rounded-2xl border border-[#2fbf4f]/25 bg-[#07110a]/75 p-5 sm:p-7 space-y-6"
          >
            <div className="border-b border-white/10 pb-5">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#9de38a]">
                CHAPTER 11 · INTEL &amp; PROBABILITY ANALYSIS
              </span>
              <h2 className="mt-1 flex items-center gap-2.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                <Flame className="h-6 w-6 text-[#2fbf4f]" />
                <span>Avengers: Doomsday Theories &amp; Predictions</span>
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-white/70">
                Every theory below strictly distinguishes Confirmed official facts from Rumored or Speculative fan analysis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DOOMSDAY_THEORIES.map((th) => (
                <div
                  key={th.id}
                  className="rounded-xl border border-white/10 bg-black/45 p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                      {String(th.id).padStart(2, "0")}. {th.title}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                        TAG_STYLES[th.status] ?? ""
                      }`}
                    >
                      {th.status} · {th.probability}%
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-white/80">
                    {th.summary}
                  </p>

                  <div className="space-y-1.5 text-xs">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#9de38a]">
                      Supporting Evidence
                    </p>
                    <ul className="space-y-1 text-white/75">
                      {th.supportingEvidence.map((e, i) => (
                        <li key={i}>• {e}</li>
                      ))}
                    </ul>
                    <p className="pt-1 font-mono text-[10px] uppercase tracking-wider text-amber-300/90">
                      Counterpoint / Caveat
                    </p>
                    <ul className="space-y-1 text-white/65">
                      {th.contradictingEvidence.map((e, i) => (
                        <li key={i}>• {e}</li>
                      ))}
                    </ul>
                    <p className="pt-1 font-mono text-[10px] text-white/50">
                      Comic Source: {th.comicSource}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CHAPTER 12: COMPLETE MARVEL WATCHLIST */}
          <section
            id="complete-watchlist"
            className="scroll-mt-20 rounded-2xl border border-[#2fbf4f]/25 bg-[#07110a]/75 p-5 sm:p-7 space-y-6"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#9de38a]">
                  CHAPTER 12 · VIEWING GUIDE
                </span>
                <h2 className="mt-1 flex items-center gap-2.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                  <Film className="h-6 w-6 text-[#2fbf4f]" />
                  <span>Complete Marvel Watchlist</span>
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setWatchlistOrder("doomsday")}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider cursor-pointer ${
                    watchlistOrder === "doomsday"
                      ? "bg-[#2fbf4f] text-[#031006] font-bold"
                      : "border border-white/15 bg-black/40 text-white/70"
                  }`}
                >
                  Doomsday Prep Order
                </button>
                <button
                  type="button"
                  onClick={() => setWatchlistOrder("chrono")}
                  className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider cursor-pointer ${
                    watchlistOrder === "chrono"
                      ? "bg-[#2fbf4f] text-[#031006] font-bold"
                      : "border border-white/15 bg-black/40 text-white/70"
                  }`}
                >
                  Chronological Order
                </button>
                {(["All", "Essential", "Highly Recommended", "Optional"] as const).map((imp) => (
                  <button
                    key={imp}
                    type="button"
                    onClick={() => setImportanceFilter(imp)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider cursor-pointer ${
                      importanceFilter === imp
                        ? "border border-[#b9e28c] bg-[#b9e28c]/20 text-[#e1ffc2]"
                        : "border border-white/10 text-white/55 hover:text-white"
                    }`}
                  >
                    {imp}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sortedWatchlist.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-black/45 p-4 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-white">
                        {String(idx + 1).padStart(2, "0")}. {item.title}{" "}
                        <span className="font-mono text-xs text-white/45">({item.year})</span>
                      </h3>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                          item.importance === "Essential"
                            ? "bg-[#2fbf4f]/20 text-[#b9f7c6] border border-[#2fbf4f]/50"
                            : item.importance === "Highly Recommended"
                            ? "bg-amber-400/15 text-amber-200 border border-amber-400/40"
                            : "bg-white/10 text-white/65 border border-white/15"
                        }`}
                      >
                        {item.importance}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9de38a]/80">
                      {item.category}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/75">
                      {item.whyItMatters}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CHAPTER 13: MARVEL COMICS READING ORDER */}
          <section
            id="comics-reading-order"
            className="scroll-mt-20 rounded-2xl border border-[#2fbf4f]/25 bg-[#07110a]/75 p-5 sm:p-7 space-y-5"
          >
            <div className="border-b border-white/10 pb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#9de38a]">
                CHAPTER 13 · BEGINNER COMIC ROADMAP
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                Marvel Comics Reading Order
              </h2>
            </div>

            <div className="space-y-3">
              {COMIC_READING_ORDER.map((c) => (
                <div
                  key={c.order}
                  className="rounded-xl border border-white/10 bg-black/45 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#2fbf4f]">
                        #{String(c.order).padStart(2, "0")}
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                        {c.title}
                      </h3>
                      <span className="rounded-full border border-[#2fbf4f]/35 bg-[#2fbf4f]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#c7f2a4]">
                        {c.era}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[#9de38a]">{c.issues}</p>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/75">{c.whyRead}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CHAPTER 14: VISUAL DIAGRAMS HUB */}
          <section
            id="visual-diagrams"
            className="scroll-mt-20 rounded-2xl border border-[#2fbf4f]/25 bg-[#07110a]/75 p-5 sm:p-7 space-y-5"
          >
            <div className="border-b border-white/10 pb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#9de38a]">
                CHAPTER 14 · VISUAL EXPLANATIONS
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                Incursion Mechanics &amp; Quick Visual Reference
              </h2>
            </div>
            <RecapDiagram id="incursion" />
          </section>

          {/* CHAPTER 15: FINAL PREPARATION FOR DOOMSDAY */}
          <section
            id="final-preparation"
            className="scroll-mt-20 rounded-2xl border border-[#2fbf4f]/40 bg-gradient-to-b from-[#0a1a0e]/90 to-[#050b06]/95 p-5 sm:p-8 space-y-8"
          >
            <div className="border-b border-[#2fbf4f]/25 pb-5">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#9de38a]">
                CHAPTER 15 · FINAL PRE-SHOW BRIEFING
              </span>
              <h2 className="mt-1 flex items-center gap-2.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white">
                <Sparkles className="h-6 w-6 text-[#2fbf4f]" />
                <span>Final Preparation for Avengers: Doomsday</span>
              </h2>
            </div>

            {/* Short Summary of the Entire Multiverse Story */}
            <div className="rounded-xl border border-[#2fbf4f]/45 bg-[#2fbf4f]/10 p-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#b9f7c6]">
                THE ENTIRE MARVEL MULTIVERSE STORY IN ONE PARAGRAPH
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-sm sm:text-base leading-relaxed text-white">
                {FINAL_PREP.multiverseShortSummary}
              </p>
            </div>

            {/* 30 Most Important Things */}
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold text-white mb-4">
                1. The 30 Most Important Things to Know Before Watching Doomsday
              </h3>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {FINAL_PREP.thirtyThings.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-lg border border-white/8 bg-black/40 p-3 text-xs leading-relaxed text-white/80"
                  >
                    <span className="font-mono text-[11px] font-bold text-[#2fbf4f]">
                      {String(idx + 1).padStart(2, "0")}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* 20 Characters & 15 Productions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-xl border border-white/10 bg-black/45 p-5">
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white mb-3">
                  2. The 20 Most Important Characters
                </h3>
                <ul className="space-y-1.5 text-xs text-white/80">
                  {FINAL_PREP.twentyCharacters.map((c, i) => (
                    <li key={c.name} className="flex gap-2">
                      <span className="font-mono text-[#2fbf4f]">{String(i + 1).padStart(2, "0")}.</span>
                      <span>
                        <strong className="text-white">{c.name}</strong> — {c.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/45 p-5">
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white mb-3">
                  3. The 15 Most Important MCU Productions
                </h3>
                <ul className="space-y-1.5 text-xs text-white/80">
                  {FINAL_PREP.fifteenProductions.map((p, i) => (
                    <li key={p.title} className="flex gap-2">
                      <span className="font-mono text-[#2fbf4f]">{String(i + 1).padStart(2, "0")}.</span>
                      <span>
                        <strong className="text-white">{p.title}</strong> — {p.reason}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 10 Comics + Unanswered Questions + Strongest Theories + Secret Wars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-white/10 bg-black/45 p-5">
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white mb-3">
                  4. The 10 Essential Comic Storylines
                </h3>
                <ul className="space-y-1.5 text-xs text-white/80">
                  {FINAL_PREP.tenComics.map((c, i) => (
                    <li key={c.title}>
                      <span className="font-mono text-[#2fbf4f] mr-1.5">
                        {String(i + 1).padStart(2, "0")}.
                      </span>
                      <strong className="text-white">{c.title}</strong> — {c.focus}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/45 p-5 space-y-4">
                <div>
                  <h3 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-base font-bold text-white mb-2">
                    <HelpCircle className="h-4 w-4 text-[#9de38a]" />
                    <span>5. Biggest Unanswered MCU Questions</span>
                  </h3>
                  <ul className="space-y-1 text-xs text-white/75">
                    {FINAL_PREP.unansweredQuestions.map((q, i) => (
                      <li key={i}>• {q}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-base font-bold text-white mb-2">
                    <ShieldAlert className="h-4 w-4 text-[#2fbf4f]" />
                    <span>6. Strongest Doomsday Theories</span>
                  </h3>
                  <ul className="space-y-1 text-xs text-white/75">
                    {FINAL_PREP.strongestTheories.map((t, i) => (
                      <li key={i}>• {t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/45 p-5">
              <h3 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-base font-bold text-white mb-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#2fbf4f]" />
                <span>7. What to Expect from Avengers: Secret Wars (2027)</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80">
                {FINAL_PREP.secretWarsExpectations.map((s, i) => (
                  <li key={i} className="rounded-lg border border-white/8 bg-black/35 p-3">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#2fbf4f]/60 bg-gradient-to-r from-[#125c26] via-[#2fbf4f] to-[#197a32] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#031006] shadow-[0_0_36px_rgba(47,191,79,0.4)] hover:shadow-[0_0_52px_rgba(47,191,79,0.7)] transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return to Libreha Kos Doomsday</span>
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
