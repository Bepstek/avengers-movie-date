import type { Metadata } from "next";
import { DoomsdayRecapView } from "@/components/recap/DoomsdayRecapView";

export const metadata: Metadata = {
  title: "Complete Marvel Universe Recap — Before Avengers: Doomsday (2026)",
  description:
    "The complete 15-chapter Marvel Universe guide preparing you for Avengers: Doomsday (Dec 2026) and Secret Wars: Infinity Saga, Multiverse Saga, Doctor Doom, Fantastic Four, X-Men, Secret Wars (2015), theories, and watchlists.",
};

export default function RecapPage() {
  return <DoomsdayRecapView />;
}
