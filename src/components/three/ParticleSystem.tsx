"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { cinematicBridge, type QualityTier } from "@/lib/sceneManager";

interface ParticleSystemProps {
  qualityTier: QualityTier;
  reducedMotion: boolean;
}

function createHeartGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0.25);
  s.bezierCurveTo(0, 0.25, -0.05, 0.45, -0.25, 0.45);
  s.bezierCurveTo(-0.55, 0.45, -0.55, 0.1, -0.55, 0.1);
  s.bezierCurveTo(-0.55, -0.15, -0.3, -0.38, 0, -0.55);
  s.bezierCurveTo(0.3, -0.38, 0.55, -0.15, 0.55, 0.1);
  s.bezierCurveTo(0.55, 0.1, 0.55, 0.45, 0.25, 0.45);
  s.bezierCurveTo(0.1, 0.45, 0, 0.25, 0, 0.25);

  const geom = new THREE.ExtrudeGeometry(s, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.04,
  });
  geom.center();
  return geom;
}

export function ParticleSystem({ qualityTier, reducedMotion }: ParticleSystemProps) {
  const glowTex = useLoader(THREE.TextureLoader, "/textures/particle-glow.png");

  const dustCount = qualityTier === "high" ? 780 : qualityTier === "medium" ? 420 : 180;
  const burstCount = qualityTier === "high" ? 900 : qualityTier === "medium" ? 480 : 200;
  const heartCount = qualityTier === "high" ? 28 : qualityTier === "medium" ? 18 : 10;

  const dustPointsRef = useRef<THREE.Points>(null);
  const burstPointsRef = useRef<THREE.Points>(null);
  const heartsMeshRef = useRef<THREE.InstancedMesh>(null);

  // Ambient dust / golden-crimson embers
  const dustData = useMemo(() => {
    const positions = new Float32Array(dustCount * 3);
    const colors = new Float32Array(dustCount * 3);
    const speeds = new Float32Array(dustCount);

    const cCrimson = new THREE.Color("#29cf31");
    const cGold = new THREE.Color("#afdd6c");
    const cWarmWhite = new THREE.Color("#fff1dc");

    for (let i = 0; i < dustCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 1;
      speeds[i] = 0.15 + Math.random() * 0.45;

      const r = Math.random();
      const chosen = r < 0.42 ? cCrimson : r < 0.82 ? cGold : cWarmWhite;
      colors[i * 3] = chosen.r;
      colors[i * 3 + 1] = chosen.g;
      colors[i * 3 + 2] = chosen.b;
    }
    return { positions, colors, speeds };
  }, [dustCount]);

  // Confirmation 3D explosion particles
  const burstData = useMemo(() => {
    const positions = new Float32Array(burstCount * 3);
    const velocities = new Float32Array(burstCount * 3);
    const colors = new Float32Array(burstCount * 3);
    const cCrimson = new THREE.Color("#2ee642");
    const cGold = new THREE.Color("#bce668");
    const cRose = new THREE.Color("#6de68d");

    for (let i = 0; i < burstCount; i++) {
      // Spherical velocity burst
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 2.2 + Math.random() * 9.5;
      velocities[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
      velocities[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * speed + 1.4;
      velocities[i * 3 + 2] = Math.cos(phi) * speed * 0.7;

      const pick = Math.random();
      const col = pick < 0.45 ? cGold : pick < 0.85 ? cCrimson : cRose;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    return { positions, velocities, colors };
  }, [burstCount]);

  // Floating 3D Hearts metadata
  const heartGeom = useMemo(() => createHeartGeometry(), []);
  const heartMeta = useMemo(() => {
    return Array.from({ length: heartCount }, () => ({
      x: (Math.random() - 0.5) * 12,
      y: -7 + Math.random() * 14,
      z: -3.5 + Math.random() * 5.5,
      scale: 0.16 + Math.random() * 0.22,
      speed: 0.45 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    }));
  }, [heartCount]);

  const lastSeqRef = useRef(0);
  const burstAgeRef = useRef(99);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    return () => {
      heartGeom.dispose();
    };
  }, [heartGeom]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const pausedMult = cinematicBridge.bgPaused ? 0.05 : reducedMotion ? 0.2 : 1;

    // 1. Update atmospheric dust / embers
    if (dustPointsRef.current) {
      const posAttr = dustPointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const riseBias = cinematicBridge.activeScene === "doomsday" ? 1.45 : 0.75;

      for (let i = 0; i < dustCount; i++) {
        const i3 = i * 3;
        arr[i3 + 1] += dustData.speeds[i] * dt * riseBias * pausedMult;
        arr[i3] += Math.sin(t * 0.4 + i) * 0.08 * dt * pausedMult;
        if (arr[i3 + 1] > 7.5) {
          arr[i3 + 1] = -7.5;
        }
      }
      posAttr.needsUpdate = true;

      const mat = dustPointsRef.current.material as THREE.PointsMaterial;
      const introReveal =
        cinematicBridge.activeScene === "intro"
          ? Math.max(0.18, 1 - cinematicBridge.introDarkness * 0.75)
          : 0.82;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, introReveal, dt * 3);
    }

    // 2. Detect new 3D explosion trigger
    if (cinematicBridge.explosionSeq !== lastSeqRef.current) {
      lastSeqRef.current = cinematicBridge.explosionSeq;
      burstAgeRef.current = 0;
      if (burstPointsRef.current) {
        const posAttr = burstPointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        arr.fill(0);
        posAttr.needsUpdate = true;
      }
    }

    // Animate active 3D particle explosion
    if (burstPointsRef.current) {
      const mat = burstPointsRef.current.material as THREE.PointsMaterial;
      if (burstAgeRef.current < 5.5) {
        burstAgeRef.current += dt;
        const age = burstAgeRef.current;
        const drag = Math.exp(-age * 0.78);
        const posAttr = burstPointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;

        for (let i = 0; i < burstCount; i++) {
          const i3 = i * 3;
          arr[i3] += burstData.velocities[i3] * drag * dt;
          arr[i3 + 1] += (burstData.velocities[i3 + 1] * drag - 0.85 * age * 0.25) * dt;
          arr[i3 + 2] += burstData.velocities[i3 + 2] * drag * dt;
        }
        posAttr.needsUpdate = true;
        mat.opacity = Math.max(0, Math.min(1, 1 - Math.pow(age / 5.2, 1.8)));
        burstPointsRef.current.visible = true;
      } else {
        mat.opacity = 0;
        burstPointsRef.current.visible = false;
      }
    }

    // 3. Animate floating 3D luminous hearts in Scene 05 (Confirmation)
    if (heartsMeshRef.current) {
      const targetVisible =
        cinematicBridge.activeScene === "confirmation"
          ? cinematicBridge.heartsIntensity
          : 0;
      const mat = heartsMeshRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetVisible * 0.88, dt * 2.5);
      heartsMeshRef.current.visible = mat.opacity > 0.02;

      if (heartsMeshRef.current.visible) {
        for (let i = 0; i < heartCount; i++) {
          const h = heartMeta[i];
          h.y += h.speed * dt * (reducedMotion ? 0.25 : 1);
          if (h.y > 7.5) h.y = -7.5;
          dummy.position.set(
            h.x + Math.sin(t * 0.8 + h.phase) * 0.45,
            h.y,
            h.z + Math.cos(t * 0.6 + h.phase) * 0.35
          );
          dummy.rotation.set(
            Math.sin(t * 0.5 + h.phase) * 0.25,
            t * 0.7 + h.phase,
            Math.cos(t * 0.4 + h.phase) * 0.15
          );
          const pulse = h.scale * (1 + Math.sin(t * 2.5 + h.phase) * 0.08);
          dummy.scale.setScalar(pulse);
          dummy.updateMatrix();
          heartsMeshRef.current.setMatrixAt(i, dummy.matrix);
        }
        heartsMeshRef.current.instanceMatrix.needsUpdate = true;
      }
    }
  });

  return (
    <group>
      {/* Floating atmospheric dust & glowing embers */}
      <points ref={dustPointsRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustData.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[dustData.colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          map={glowTex}
          size={0.18}
          sizeAttenuation
          transparent
          opacity={0.75}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexColors
        />
      </points>

      {/* 3D Confirmation Explosion Burst */}
      <points ref={burstPointsRef} visible={false} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[burstData.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[burstData.colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          map={glowTex}
          size={0.28}
          sizeAttenuation
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexColors
        />
      </points>

      {/* Luminous Floating 3D Hearts */}
      <instancedMesh
        ref={heartsMeshRef}
        args={[heartGeom, undefined, heartCount]}
        visible={false}
        frustumCulled={false}
      >
        <meshStandardMaterial
          color="#23cb3e"
          emissive="#46e66b"
          emissiveIntensity={1.6}
          metalness={0.55}
          roughness={0.22}
          transparent
          opacity={0}
        />
      </instancedMesh>
    </group>
  );
}
