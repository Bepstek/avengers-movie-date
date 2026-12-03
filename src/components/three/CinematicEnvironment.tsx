"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { cinematicBridge, type QualityTier } from "@/lib/sceneManager";
import {
  PROJECTOR_BEAM_FRAGMENT,
  PROJECTOR_BEAM_VERTEX,
  VOLUMETRIC_NEBULA_FRAGMENT,
  VOLUMETRIC_NEBULA_VERTEX,
} from "@/lib/shaders";

interface CinematicEnvironmentProps {
  qualityTier: QualityTier;
  reducedMotion: boolean;
}

export function CinematicEnvironment({
  qualityTier,
  reducedMotion,
}: CinematicEnvironmentProps) {
  const metalTex = useLoader(THREE.TextureLoader, "/textures/brushed-metal.png");
  const velvetTex = useLoader(THREE.TextureLoader, "/textures/velvet-fabric.png");

  // Repeat velvet texture smoothly
  useEffect(() => {
    velvetTex.wrapS = velvetTex.wrapT = THREE.RepeatWrapping;
    velvetTex.repeat.set(2, 2);
    metalTex.wrapS = metalTex.wrapT = THREE.RepeatWrapping;
    metalTex.repeat.set(2, 2);
  }, [velvetTex, metalTex]);

  // 1. Volumetric Nebula & Smoke Backdrop Shader
  const nebulaUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCrimson: { value: 0.7 },
      uGold: { value: 0.4 },
      uOpacity: { value: 0.6 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  // 2. Doomsday Floating Fractured Obsidian Debris
  const debrisCount = qualityTier === "high" ? 42 : qualityTier === "medium" ? 26 : 14;
  const debrisMeshRef = useRef<THREE.InstancedMesh>(null);
  const debrisMeta = useMemo(() => {
    return Array.from({ length: debrisCount }, (_, i) => {
      const angle = (i / debrisCount) * Math.PI * 2 + Math.random() * 0.4;
      const radius = 4.2 + Math.random() * 6.5;
      return {
        x: Math.cos(angle) * radius,
        y: (Math.random() - 0.5) * 7.2,
        z: -4.5 + Math.sin(angle) * 4.5 - Math.random() * 4,
        rotSpeedX: (Math.random() - 0.5) * 0.45,
        rotSpeedY: (Math.random() - 0.5) * 0.55,
        scaleX: 0.18 + Math.random() * 0.42,
        scaleY: 0.14 + Math.random() * 0.34,
        scaleZ: 0.16 + Math.random() * 0.38,
        floatPhase: Math.random() * Math.PI * 2,
      };
    });
  }, [debrisCount]);

  // 3. 3D Movie Theater Stage (Red Velvet Seats + Volumetric Projector Beam)
  const theaterGroupRef = useRef<THREE.Group>(null);
  const theaterMixRef = useRef(0);
  const seatBackRef = useRef<THREE.InstancedMesh>(null);
  const seatBaseRef = useRef<THREE.InstancedMesh>(null);

  const seatPositions = useMemo(() => {
    const seats: { x: number; y: number; z: number; rotY: number }[] = [];
    const rows = 4;
    const colsPerSide = 4;
    for (let r = 0; r < rows; r++) {
      const z = 4.2 - r * 1.45;
      const y = -1.75 - r * 0.22;
      for (const side of [-1, 1]) {
        for (let c = 0; c < colsPerSide; c++) {
          const x = side * (1.25 + c * 1.05);
          const curveZ = z + Math.pow(Math.abs(x) * 0.12, 2);
          seats.push({ x, y, z: curveZ, rotY: -side * 0.08 * (c + 1) });
        }
      }
    }
    return seats;
  }, []);

  const projectorUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0 },
    }),
    []
  );

  // 4. 3D Countdown Architectural Monolith Ring
  const countdownGroupRef = useRef<THREE.Group>(null);
  const countdownRingRef = useRef<THREE.Mesh>(null);
  const countdownMixRef = useRef(0);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Populate theater seats once
  useEffect(() => {
    if (!seatBackRef.current || !seatBaseRef.current) return;
    seatPositions.forEach((s, i) => {
      // Backrest
      dummy.position.set(s.x, s.y + 0.55, s.z + 0.24);
      dummy.rotation.set(-0.14, s.rotY, 0);
      dummy.scale.set(0.84, 1.02, 0.2);
      dummy.updateMatrix();
      seatBackRef.current!.setMatrixAt(i, dummy.matrix);

      // Seat cushion
      dummy.position.set(s.x, s.y + 0.08, s.z - 0.12);
      dummy.rotation.set(0, s.rotY, 0);
      dummy.scale.set(0.82, 0.22, 0.72);
      dummy.updateMatrix();
      seatBaseRef.current!.setMatrixAt(i, dummy.matrix);
    });
    seatBackRef.current.instanceMatrix.needsUpdate = true;
    seatBaseRef.current.instanceMatrix.needsUpdate = true;
  }, [seatPositions, dummy]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const motionMult = cinematicBridge.bgPaused ? 0.04 : reducedMotion ? 0.2 : 1;

    // Nebula backdrop uniforms
    nebulaUniforms.uTime.value += dt * motionMult;
    nebulaUniforms.uCrimson.value = cinematicBridge.crimsonGlow;
    nebulaUniforms.uGold.value = cinematicBridge.goldGlow;
    const targetNebOpacity =
      cinematicBridge.activeScene === "intro"
        ? Math.max(0.12, 1 - cinematicBridge.introDarkness * 0.85) * 0.72
        : 0.78;
    nebulaUniforms.uOpacity.value = THREE.MathUtils.lerp(
      nebulaUniforms.uOpacity.value,
      targetNebOpacity,
      dt * 2.5
    );
    nebulaUniforms.uPointer.value.set(
      cinematicBridge.pointer.x,
      cinematicBridge.pointer.y
    );

    // Floating obsidian debris (prominent in Doomsday, Intro, Countdown)
    if (debrisMeshRef.current) {
      const showDebris =
        cinematicBridge.activeScene === "doomsday" ||
        cinematicBridge.activeScene === "countdown" ||
        (cinematicBridge.activeScene === "intro" && cinematicBridge.introPhase >= 3);
      const mat = debrisMeshRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, showDebris ? 0.94 : 0, dt * 2.4);
      debrisMeshRef.current.visible = mat.opacity > 0.02;

      if (debrisMeshRef.current.visible) {
        for (let i = 0; i < debrisCount; i++) {
          const d = debrisMeta[i];
          dummy.position.set(
            d.x + Math.sin(t * 0.28 + d.floatPhase) * 0.35 * motionMult,
            d.y + Math.cos(t * 0.34 + d.floatPhase) * 0.42 * motionMult,
            d.z
          );
          dummy.rotation.set(
            t * d.rotSpeedX * motionMult + d.floatPhase,
            t * d.rotSpeedY * motionMult,
            d.floatPhase * 0.5
          );
          dummy.scale.set(d.scaleX, d.scaleY, d.scaleZ);
          dummy.updateMatrix();
          debrisMeshRef.current.setMatrixAt(i, dummy.matrix);
        }
        debrisMeshRef.current.instanceMatrix.needsUpdate = true;
      }
    }

    // 3D Movie Theater visibility & projector beam
    const targetTheater = cinematicBridge.activeScene === "invitation" ? 1 : 0;
    theaterMixRef.current = THREE.MathUtils.lerp(theaterMixRef.current, targetTheater, dt * 2.6);
    projectorUniforms.uTime.value = t;
    projectorUniforms.uIntensity.value =
      theaterMixRef.current * (cinematicBridge.bgPaused ? 0.25 : 1);

    if (theaterGroupRef.current) {
      theaterGroupRef.current.visible = theaterMixRef.current > 0.02;
      theaterGroupRef.current.position.y = (1 - theaterMixRef.current) * -2.2;
    }

    // 3D Countdown monolithic halo
    const targetCountdown = cinematicBridge.activeScene === "countdown" ? 1 : 0;
    countdownMixRef.current = THREE.MathUtils.lerp(
      countdownMixRef.current,
      targetCountdown,
      dt * 2.4
    );
    if (countdownGroupRef.current) {
      countdownGroupRef.current.visible = countdownMixRef.current > 0.02;
      countdownGroupRef.current.scale.setScalar(0.8 + countdownMixRef.current * 0.2);
    }
    if (countdownRingRef.current) {
      countdownRingRef.current.rotation.z = t * 0.14 * motionMult;
      countdownRingRef.current.rotation.y = Math.sin(t * 0.25) * 0.18;
    }
  });

  return (
    <group>

      {/* Fullscreen Volumetric Nebula & Atmospheric Smoke Plane */}
      <mesh position={[0, 0, -10.5]}>
        <planeGeometry args={[36, 22]} />
        <shaderMaterial
          vertexShader={VOLUMETRIC_NEBULA_VERTEX}
          fragmentShader={VOLUMETRIC_NEBULA_FRAGMENT}
          uniforms={nebulaUniforms}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* Floating Fractured Obsidian Debris */}
      <instancedMesh
        ref={debrisMeshRef}
        args={[undefined, undefined, debrisCount]}
        frustumCulled={false}
      >
        <dodecahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color="#142917"
          map={metalTex}
          metalness={0.85}
          roughness={0.32}
          emissive="#12431c"
          emissiveIntensity={0.35}
          transparent
          opacity={0}
        />
      </instancedMesh>

      {/* Scene 04: 3D Romantic Movie Theater Stage */}
      <group ref={theaterGroupRef} visible={false}>
        {/* Tiered Red Velvet Cinema Seats */}
        <instancedMesh
          ref={seatBackRef}
          args={[undefined, undefined, seatPositions.length]}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color="#18812a"
            map={velvetTex}
            roughness={0.78}
            metalness={0.12}
            emissive="#023a03"
            emissiveIntensity={0.45}
          />
        </instancedMesh>
        <instancedMesh
          ref={seatBaseRef}
          args={[undefined, undefined, seatPositions.length]}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color="#156e25"
            map={velvetTex}
            roughness={0.82}
            metalness={0.1}
          />
        </instancedMesh>

        {/* Warm Golden Aisle Floor Strips */}
        <mesh position={[-0.75, -2.55, 2.0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.06, 7.6]} />
          <meshBasicMaterial color="#a7dd47" transparent opacity={0.75} />
        </mesh>
        <mesh position={[0.75, -2.55, 2.0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.06, 7.6]} />
          <meshBasicMaterial color="#a7dd47" transparent opacity={0.75} />
        </mesh>

        {/* Subtle Dark Cinema Floor */}
        <mesh position={[0, -2.6, 1.5]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[20, 14]} />
          <meshStandardMaterial color="#061606" roughness={0.9} metalness={0.1} />
        </mesh>

        {/* Glowing Cinema Screen Backdrop Frame */}
        <mesh position={[0, 1.2, -5.8]}>
          <planeGeometry args={[11.2, 5.2]} />
          <meshStandardMaterial
            color="#0a270c"
            emissive="#1d432b"
            emissiveIntensity={0.65}
            roughness={0.5}
          />
        </mesh>

        {/* Volumetric Projector Light Cone Beam */}
        <mesh position={[0, 2.4, 0.4]} rotation={[Math.PI * 0.44, 0, 0]}>
          <cylinderGeometry args={[0.18, 4.6, 12.8, 32, 1, true]} />
          <shaderMaterial
            vertexShader={PROJECTOR_BEAM_VERTEX}
            fragmentShader={PROJECTOR_BEAM_FRAGMENT}
            uniforms={projectorUniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      {/* Scene 06: 3D Metallic Countdown Orbital Halo */}
      <group ref={countdownGroupRef} position={[0, 0, -2.8]} visible={false}>
        <mesh ref={countdownRingRef}>
          <torusGeometry args={[4.4, 0.055, 20, 120]} />
          <meshStandardMaterial
            color="#1a371e"
            map={metalTex}
            metalness={0.92}
            roughness={0.22}
            emissive="#1eb533"
            emissiveIntensity={0.65}
          />
        </mesh>
        <mesh rotation={[0.4, 0.25, 0]}>
          <torusGeometry args={[5.15, 0.018, 12, 100]} />
          <meshBasicMaterial
            color="#afdd6c"
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}
