"use client";

import React, { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Float, Text3D } from "@react-three/drei";
import * as THREE from "three";

const FONT_URL = "/fonts/helvetiker_bold.typeface.json";

interface DigitBlockProps {
  value: number;
  label: string;
  position: [number, number, number];
  reducedMotion: boolean;
  accentColor?: string;
}

function DigitBlock3D({
  value,
  label,
  position,
  reducedMotion,
  accentColor = "#2fbf4f",
}: DigitBlockProps) {
  const formatted = String(value).padStart(2, "0");
  const digitGroupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef(0);
  const prevValueRef = useRef(formatted);

  useEffect(() => {
    if (prevValueRef.current !== formatted) {
      prevValueRef.current = formatted;
      pulseRef.current = 1;
    }
  }, [formatted]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!digitGroupRef.current) return;

    if (pulseRef.current > 0.001) {
      pulseRef.current = Math.max(0, pulseRef.current - dt * 3.4);
    }

    const p = reducedMotion ? 0 : pulseRef.current;
    // Smooth 3D tick kick on value change
    const targetRotX = Math.sin(p * Math.PI) * -0.42;
    const targetScale = 1 + Math.sin(p * Math.PI) * 0.085;
    digitGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      digitGroupRef.current.rotation.x,
      targetRotX,
      dt * 14
    );
    const s = THREE.MathUtils.lerp(digitGroupRef.current.scale.x, targetScale, dt * 14);
    digitGroupRef.current.scale.setScalar(s);
  });

  return (
    <group position={position}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.18}
      >
        {/* True 3D Extruded & Beveled Numeric Mesh floating freely in space */}
        <group ref={digitGroupRef} position={[0, 0.22, 0.04]}>
          <Center>
            <Text3D
              font={FONT_URL}
              size={0.92}
              height={0.32}
              curveSegments={10}
              bevelEnabled
              bevelThickness={0.045}
              bevelSize={0.03}
              bevelOffset={0}
              bevelSegments={4}
              letterSpacing={0.05}
            >
              {formatted}
              <meshStandardMaterial
                color="#e8f5ea"
                metalness={0.88}
                roughness={0.18}
                emissive={accentColor}
                emissiveIntensity={0.36}
              />
            </Text3D>
          </Center>
        </group>

        {/* 3D Extruded Unit Label (DAYS / HOURS / MINUTES / SECONDS) */}
        <group position={[0, -0.58, 0.02]}>
          <Center>
            <Text3D
              font={FONT_URL}
              size={0.18}
              height={0.055}
              curveSegments={6}
              bevelEnabled
              bevelThickness={0.01}
              bevelSize={0.008}
              bevelSegments={2}
              letterSpacing={0.09}
            >
              {label}
              <meshStandardMaterial
                color="#d8f8c4"
                metalness={0.65}
                roughness={0.25}
                emissive="#2fbf4f"
                emissiveIntensity={0.75}
              />
            </Text3D>
          </Center>
        </group>
      </Float>
    </group>
  );
}

interface RigProps {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

function Countdown3DStage({
  days,
  hours,
  minutes,
  seconds,
  isMobile,
  reducedMotion,
}: RigProps) {
  const rigRef = useRef<THREE.Group>(null);
  const sweepLightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (rigRef.current) {
      const pointerX = reducedMotion ? 0 : state.pointer.x;
      const pointerY = reducedMotion ? 0 : state.pointer.y;
      // Gentle interactive 3D tilt so user sees the extruded beveled sides
      const targetRotY = pointerX * 0.28 + (reducedMotion ? 0 : Math.sin(t * 0.45) * 0.07);
      const targetRotX = -pointerY * 0.16 + (reducedMotion ? 0 : Math.cos(t * 0.35) * 0.035);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, dt * 4);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, dt * 4);
    }

    if (sweepLightRef.current) {
      sweepLightRef.current.position.x = Math.sin(t * 0.85) * 6.5;
    }
  });

  // Responsive layout: 2x2 grid on mobile, 4-across on desktop/tablet
  const positions: [number, number, number][] = isMobile
    ? [
        [-1.32, 1.12, 0],
        [1.32, 1.12, 0],
        [-1.32, -1.12, 0],
        [1.32, -1.12, 0],
      ]
    : [
        [-4.05, 0, 0],
        [-1.35, 0, 0],
        [1.35, 0, 0],
        [4.05, 0, 0],
      ];

  return (
    <>
      <ambientLight intensity={0.55} color="#c9f0d2" />
      <directionalLight position={[4, 6, 8]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-5, -3, 5]} intensity={1.1} color="#2fbf4f" />
      <pointLight
        ref={sweepLightRef}
        position={[0, 2.2, 4.5]}
        intensity={18}
        distance={18}
        color="#b9e28c"
      />
      <pointLight position={[0, -2.5, 3.5]} intensity={12} distance={16} color="#1da83e" />

      <group ref={rigRef}>
        <DigitBlock3D
          value={days}
          label="DAYS"
          position={positions[0]}
          reducedMotion={reducedMotion}
        />
        <DigitBlock3D
          value={hours}
          label="HOURS"
          position={positions[1]}
          reducedMotion={reducedMotion}
        />
        <DigitBlock3D
          value={minutes}
          label="MINUTES"
          position={positions[2]}
          reducedMotion={reducedMotion}
        />
        <DigitBlock3D
          value={seconds}
          label="SECONDS"
          position={positions[3]}
          reducedMotion={reducedMotion}
          accentColor="#b9e28c"
        />
      </group>
    </>
  );
}

export interface Countdown3DProps {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

export default function Countdown3D(props: Countdown3DProps) {
  return (
    <div className="relative w-full h-[360px] sm:h-[260px] md:h-[310px] select-none">
      <Canvas
        dpr={[1, 2]}
        camera={{
          position: [0, 0.15, props.isMobile ? 7.6 : 7.1],
          fov: props.isMobile ? 42 : 34,
          near: 0.1,
          far: 50,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <Suspense fallback={null}>
          <Countdown3DStage {...props} />
        </Suspense>
      </Canvas>
    </div>
  );
}
