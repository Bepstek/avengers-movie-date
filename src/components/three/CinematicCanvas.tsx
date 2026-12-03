"use client";

import React, { Component, Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { cinematicBridge, useSceneManager, type QualityTier } from "@/lib/sceneManager";
import { CameraController } from "./CameraController";
import { LightingEffects } from "./LightingEffects";
import { ParticleSystem } from "./ParticleSystem";
import { CinematicEnvironment } from "./CinematicEnvironment";
import { HolographicElements } from "./HolographicElements";

function PostEffects({ qualityTier }: { qualityTier: QualityTier }) {
  const chromaOffset = useRef(new THREE.Vector2(0.0005, 0.0005));

  useFrame(() => {
    const spike = cinematicBridge.chromaticSpike * 0.008;
    const base = 0.00045;
    chromaOffset.current.set(base + spike, base + spike * 0.6);
  });

  if (qualityTier === "low") return null;

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={qualityTier === "high" ? 0.92 : 0.68}
        luminanceThreshold={0.48}
        luminanceSmoothing={0.65}
        mipmapBlur
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={chromaOffset.current}
        radialModulation={false}
        modulationOffset={0.15}
      />
      <Vignette eskil={false} offset={0.22} darkness={0.72} />
    </EffectComposer>
  );
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function WebGLFallbackBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 50% 35%, rgba(25, 149, 43, 0.34), rgba(6, 20, 6, 0.94) 62%, #030604 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(175, 221, 108,0.45) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
    </div>
  );
}

export default function CinematicCanvas() {
  const { qualityTier, isMobile, reducedMotion, webglSupported } = useSceneManager();

  if (!webglSupported) {
    return <WebGLFallbackBackdrop />;
  }

  const dpr: [number, number] =
    qualityTier === "high" ? [1, 2] : qualityTier === "medium" ? [1, 1.5] : [1, 1];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    >
      <WebGLErrorBoundary fallback={<WebGLFallbackBackdrop />}>
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0.1, 9.2], fov: isMobile ? 56 : 46, near: 0.1, far: 60 }}
          gl={{
            antialias: qualityTier !== "low",
            alpha: false,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          onCreated={({ gl }) => {
            gl.setClearColor("#030604", 1);
          }}
        >
          <fog attach="fog" args={["#030604", 7.5, 26]} />
          <Suspense fallback={null}>
            <CameraController isMobile={isMobile} reducedMotion={reducedMotion} />
            <LightingEffects />
            <CinematicEnvironment
              qualityTier={qualityTier}
              reducedMotion={reducedMotion}
            />
            <HolographicElements />
            <ParticleSystem
              qualityTier={qualityTier}
              reducedMotion={reducedMotion}
            />
            <PostEffects qualityTier={qualityTier} />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
