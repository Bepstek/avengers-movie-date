export type VerificationTag = "Confirmed" | "Rumored" | "Speculative" | "Comic Lore";

export interface RecapSubsection {
  heading: string;
  tag?: VerificationTag;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface RecapChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  diagramId?:
    | "universes"
    | "mcu-timeline"
    | "infinity-stones"
    | "multiverse-tree"
    | "incursion"
    | "doom-power"
    | "cosmic-hierarchy"
    | "secret-wars-flow";
  summary: string;
  subsections: RecapSubsection[];
}

export interface CharacterProfile {
  name: string;
  alias: string;
  faction:
    | "Original Avengers"
    | "New Avengers & Thunderbolts"
    | "Fantastic Four"
    | "X-Men"
    | "Supernatural & Cosmic"
    | "Multiversal Villains";
  actor?: string;
  origin: string;
  powers: string;
  weaknesses: string;
  relationships: string;
  development: string;
  mcuStatus2026: string;
  comicCounterpart: string;
  keyStorylines: string;
  doomsdayRole: string;
}

export interface DoomsdayTheory {
  id: number;
  title: string;
  status: "Confirmed" | "Rumored" | "Speculative";
  probability: number; // 0-100
  summary: string;
  supportingEvidence: string[];
  contradictingEvidence: string[];
  comicSource: string;
}

export interface WatchlistItem {
  title: string;
  year: number;
  category:
    | "Essential MCU Movies"
    | "Essential Disney+ Shows"
    | "Supporting MCU Movies"
    | "Fox X-Men Movies"
    | "Sony Spider-Man Movies"
    | "Previous Fantastic Four"
    | "Animated Marvel Series"
    | "One-Shots & Specials";
  importance: "Essential" | "Highly Recommended" | "Optional";
  chronoOrder: number;
  doomsdayOrder: number;
  whyItMatters: string;
}

export interface ComicReadingEntry {
  order: number;
  title: string;
  issues: string;
  era: string;
  whyRead: string;
}

export interface FinalPrepData {
  thirtyThings: string[];
  twentyCharacters: { name: string; role: string }[];
  fifteenProductions: { title: string; reason: string }[];
  tenComics: { title: string; focus: string }[];
  unansweredQuestions: string[];
  strongestTheories: string[];
  secretWarsExpectations: string[];
  multiverseShortSummary: string;
}
