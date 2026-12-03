"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { cinematicBridge } from "@/lib/sceneManager";
import { HOLOGRAM_FRESNEL_FRAGMENT, HOLOGRAM_FRESNEL_VERTEX } from "@/lib/shaders";

export function HolographicElements() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const globeRef = useRef<THREE.Mesh>(null);
  const intensityRef = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uColor: { value: new THREE.Color("#29cf3e") },
      uAccent: { value: new THREE.Color("#afdd6c") },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const target = cinematicBridge.activeScene === "mission" ? 1 : 0;
    intensityRef.current = THREE.MathUtils.lerp(intensityRef.current, target, dt * 3.2);

    uniforms.uTime.value = t;
    uniforms.uIntensity.value = intensityRef.current;

    if (groupRef.current) {
      groupRef.current.visible = intensityRef.current > 0.02;
      const scale = 0.72 + intensityRef.current * 0.28;
      groupRef.current.scale.setScalar(scale);
    }

    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.24;
      globeRef.current.rotation.x = Math.sin(t * 0.3) * 0.14;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.35;
      outerRingRef.current.rotation.x = Math.PI * 0.38 + Math.sin(t * 0.4) * 0.08;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.55;
      innerRingRef.current.rotation.y = t * 0.28;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.2, -2.2]} visible={false}>
      {/* Core Fresnel holographic tactical sphere */}
      <mesh ref={globeRef}>
        <icosahedronGeometry args={[2.15, 3]} />
        <shaderMaterial
          vertexShader={HOLOGRAM_FRESNEL_VERTEX}
          fragmentShader={HOLOGRAM_FRESNEL_FRAGMENT}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          wireframe
        />
      </mesh>

      {/* Outer orbital telemetry ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[3.2, 0.022, 16, 96]} />
        <meshBasicMaterial
          color="#3ce652"
          transparent
          opacity={0.55}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Counter-rotating golden tactical reticle ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[2.65, 0.015, 12, 64]} />
        <meshBasicMaterial
          color="#afdd6c"
          transparent
          opacity={0.48}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
