"use client";

import { Howl, Howler } from "howler";
import type { SceneId } from "./sceneManager";

export type MusicTrackId = "bgm" | "ambient" | "intro" | "doomsday" | "romantic";
export type SfxId =
  | "pageWhoosh"
  | "braam"
  | "uiBlip"
  | "uiConfirm"
  | "celebration"
  | "transition";

const MUSIC_SOURCES: Record<MusicTrackId, { src: string; loop: boolean; baseVol: number; html5?: boolean }> = {
  bgm: { src: "/audio/background-music.mp3", loop: true, baseVol: 0.55, html5: true },
  ambient: { src: "/audio/ambient-void.wav", loop: true, baseVol: 0.42 },
  intro: { src: "/audio/studio-intro.wav", loop: false, baseVol: 0.62 },
  doomsday: { src: "/audio/doomsday-theme.wav", loop: true, baseVol: 0.48 },
  romantic: { src: "/audio/romantic-cinema.wav", loop: true, baseVol: 0.52 },
};

const SFX_SOURCES: Record<SfxId, { src: string; baseVol: number }> = {
  pageWhoosh: { src: "/audio/sfx-page-whoosh.wav", baseVol: 0.48 },
  braam: { src: "/audio/sfx-braam-impact.wav", baseVol: 0.72 },
  uiBlip: { src: "/audio/sfx-ui-blip.wav", baseVol: 0.36 },
  uiConfirm: { src: "/audio/sfx-ui-confirm.wav", baseVol: 0.58 },
  celebration: { src: "/audio/sfx-celebration.wav", baseVol: 0.76 },
  transition: { src: "/audio/sfx-transition.wav", baseVol: 0.45 },
};

class CinematicAudioEngine {
  private musicMap = new Map<MusicTrackId, Howl>();
  private sfxMap = new Map<SfxId, Howl>();
  private currentMusic: MusicTrackId | null = null;
  private unlocked = false;
  private musicEnabled = true;
  private sfxEnabled = true;
  private masterVolume = 0.75;
  private listeners = new Set<() => void>();

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  getState() {
    return {
      unlocked: this.unlocked,
      musicEnabled: this.musicEnabled,
      sfxEnabled: this.sfxEnabled,
      masterVolume: this.masterVolume,
      currentMusic: this.currentMusic,
    };
  }

  private getOrCreateMusic(id: MusicTrackId): Howl {
    let howl = this.musicMap.get(id);
    if (!howl) {
      const cfg = MUSIC_SOURCES[id];
      howl = new Howl({
        src: [cfg.src],
        loop: cfg.loop,
        volume: 0,
        preload: true,
        html5: Boolean(cfg.html5),
      });
      this.musicMap.set(id, howl);
    }
    return howl;
  }

  private getOrCreateSfx(id: SfxId): Howl {
    let howl = this.sfxMap.get(id);
    if (!howl) {
      const cfg = SFX_SOURCES[id];
      howl = new Howl({
        src: [cfg.src],
        loop: false,
        volume: cfg.baseVol * this.masterVolume,
        preload: true,
      });
      this.sfxMap.set(id, howl);
    }
    return howl;
  }

  unlock(initialScene: SceneId = "intro", introSeekSeconds = 0) {
    if (typeof window === "undefined") return;
    if (Howler.ctx && Howler.ctx.state === "suspended") {
      Howler.ctx.resume().catch(() => {});
    }
    Howler.volume(this.masterVolume);

    if (!this.unlocked) {
      this.unlocked = true;
      // Pre-warm key SFX lazily
      this.getOrCreateSfx("braam");
      this.getOrCreateSfx("transition");
      this.getOrCreateSfx("uiBlip");
      this.syncSceneMusic(initialScene, introSeekSeconds);
      this.emit();
    }
  }

  setMasterVolume(vol: number) {
    this.masterVolume = Math.max(0, Math.min(1, vol));
    Howler.volume(this.masterVolume);
    if (this.currentMusic && this.musicEnabled) {
      const howl = this.musicMap.get(this.currentMusic);
      const cfg = MUSIC_SOURCES[this.currentMusic];
      if (howl) howl.volume(cfg.baseVol);
    }
    this.emit();
  }

  toggleMusic(force?: boolean) {
    this.musicEnabled = typeof force === "boolean" ? force : !this.musicEnabled;
    if (!this.unlocked && this.musicEnabled) {
      this.unlock();
    }
    if (this.currentMusic) {
      const howl = this.musicMap.get(this.currentMusic);
      const cfg = MUSIC_SOURCES[this.currentMusic];
      if (howl) {
        if (this.musicEnabled) {
          if (!howl.playing()) howl.play();
          howl.fade(howl.volume(), cfg.baseVol, 650);
        } else {
          howl.fade(howl.volume(), 0, 450);
        }
      }
    }
    this.emit();
  }

  toggleSfx(force?: boolean) {
    this.sfxEnabled = typeof force === "boolean" ? force : !this.sfxEnabled;
    this.emit();
  }

  crossfadeMusic(target: MusicTrackId, seekSeconds?: number, fadeMs = 1200) {
    if (!this.unlocked) {
      this.currentMusic = target;
      return;
    }

    if (this.currentMusic === target) {
      const existing = this.getOrCreateMusic(target);
      if (this.musicEnabled && !existing.playing()) {
        if (typeof seekSeconds === "number" && seekSeconds > 0) {
          existing.seek(seekSeconds);
        }
        existing.play();
        existing.fade(0, MUSIC_SOURCES[target].baseVol, fadeMs);
      }
      return;
    }

    // Fade out previous track smoothly
    if (this.currentMusic) {
      const prevId = this.currentMusic;
      const prev = this.musicMap.get(prevId);
      if (prev && prev.playing()) {
        prev.fade(prev.volume(), 0, Math.min(fadeMs, 950));
        window.setTimeout(() => {
          if (this.currentMusic !== prevId) {
            prev.stop();
          }
        }, Math.min(fadeMs, 950) + 80);
      }
    }

    this.currentMusic = target;
    const next = this.getOrCreateMusic(target);
    const targetVol = this.musicEnabled ? MUSIC_SOURCES[target].baseVol : 0;

    if (this.musicEnabled) {
      next.stop();
      if (typeof seekSeconds === "number" && seekSeconds > 0 && seekSeconds < 15) {
        next.seek(seekSeconds);
      }
      next.volume(0);
      next.play();
      next.fade(0, targetVol, fadeMs);
    }
    this.emit();
  }

  stopMusic(fadeMs = 600) {
    if (!this.currentMusic) return;
    const prevId = this.currentMusic;
    const prev = this.musicMap.get(prevId);
    this.currentMusic = null;
    if (prev && prev.playing()) {
      prev.fade(prev.volume(), 0, fadeMs);
      window.setTimeout(() => {
        if (this.currentMusic !== prevId) {
          prev.stop();
        }
      }, fadeMs + 60);
    }
    this.emit();
  }

  syncSceneMusic(scene: SceneId, introSeekSeconds?: number) {
    void introSeekSeconds;
    switch (scene) {
      case "intro":
        // The intro video carries its own audio track; silence BGM during replay/intro.
        this.stopMusic(500);
        break;
      case "doomsday":
      case "mission":
      case "invitation":
      case "confirmation":
      case "countdown":
        this.crossfadeMusic("bgm", undefined, 1400);
        break;
    }
  }

  duckMusic(durationMs = 1500, duckFactor = 0.28) {
    if (!this.unlocked || !this.musicEnabled || !this.currentMusic) return;
    const howl = this.musicMap.get(this.currentMusic);
    const cfg = MUSIC_SOURCES[this.currentMusic];
    if (!howl || !howl.playing()) return;
    howl.fade(howl.volume(), cfg.baseVol * duckFactor, 260);
    window.setTimeout(() => {
      if (this.musicEnabled && this.currentMusic) {
        const cur = this.musicMap.get(this.currentMusic);
        if (cur && cur.playing()) {
          cur.fade(cur.volume(), MUSIC_SOURCES[this.currentMusic].baseVol, 900);
        }
      }
    }, durationMs);
  }

  playSfx(id: SfxId, volumeMultiplier = 1) {
    if (!this.unlocked || !this.sfxEnabled) return;
    const howl = this.getOrCreateSfx(id);
    const cfg = SFX_SOURCES[id];
    howl.volume(Math.min(1, cfg.baseVol * volumeMultiplier));
    howl.play();
  }

  dispose() {
    this.musicMap.forEach((h) => h.unload());
    this.sfxMap.forEach((h) => h.unload());
    this.musicMap.clear();
    this.sfxMap.clear();
  }
}

export const audioEngine = new CinematicAudioEngine();
