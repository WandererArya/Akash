"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { readBrandColors } from "./brand";

/**
 * Shared, mutable drive values written by GSAP/ScrollTrigger outside React.
 *  - fly:    0 → 1 camera travels from orbit, through the core's centre
 *  - settle: 0 → 1 rings align into one plane and come to rest ("finished product")
 *  - pointer: normalised cursor position (-1..1)
 */
export type CoreDrive = { fly: number; settle: number; pointer: { x: number; y: number } };
export const createDrive = (): CoreDrive => ({ fly: 0, settle: 0, pointer: { x: 0, y: 0 } });

const damp = THREE.MathUtils.damp;

function Ticks({ radius, count, color }: { radius: number; count: number; color: string }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const m = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const major = i % 5 === 0;
      m.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
      m.rotation.set(0, 0, a);
      m.scale.set(major ? 0.14 : 0.07, 0.012, 0.03);
      m.updateMatrix();
      ref.current!.setMatrixAt(i, m.matrix);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [radius, count]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} metalness={0.6} roughness={0.4} envMapIntensity={1.2} />
    </instancedMesh>
  );
}

/** Slow spiral of fine points — the "vortex" / data flow, kept quiet. */
function Flow({ color, count = 700 }: { color: string; count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const a = t * Math.PI * 14;
      const r = 0.35 + t * 2.6 + (Math.sin(i * 12.9898) * 0.5 + 0.5) * 0.25;
      p[i * 3] = Math.cos(a) * r;
      p[i * 3 + 1] = Math.sin(a) * r;
      p[i * 3 + 2] = (Math.cos(i * 78.233) * 0.5) * (0.2 + t * 0.6);
    }
    return p;
  }, [count]);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z -= dt * 0.05;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.012} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}

function Core({ drive, idle }: { drive: CoreDrive; idle: boolean }) {
  const c = useMemo(readBrandColors, []);
  const root = useRef<THREE.Group>(null);
  const outer = useRef<THREE.Group>(null);
  const middle = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const heart = useRef<THREE.Mesh>(null);
  const spin = useRef({ o: 0.4, m: 1.1, i: 2.2, h: 0 });
  const { camera } = useThree();

  useFrame((state, dt) => {
    const d = Math.min(dt, 1 / 30);
    const s = drive.settle;
    const live = 1 - s; // motion energy — reaches 0 when the product is "finished"
    const k = idle ? 0.35 : 1;

    // Each ring spins on its own axis; speeds decay to zero as it settles.
    spin.current.o += d * 0.18 * live * k;
    spin.current.m += d * -0.26 * live * k;
    spin.current.i += d * 0.34 * live * k;
    spin.current.h += d * 0.25 * (0.3 + live * 0.7) * k;

    if (outer.current && middle.current && inner.current && heart.current) {
      // Aligned pose = all rings coplanar and facing the viewer.
      outer.current.rotation.x = damp(outer.current.rotation.x, THREE.MathUtils.lerp(Math.sin(spin.current.o) * 0.9, 0, s), 6, d);
      outer.current.rotation.y = damp(outer.current.rotation.y, THREE.MathUtils.lerp(spin.current.o, 0, s), 6, d);
      middle.current.rotation.y = damp(middle.current.rotation.y, THREE.MathUtils.lerp(Math.sin(spin.current.m) * 1.2, 0, s), 6, d);
      middle.current.rotation.x = damp(middle.current.rotation.x, THREE.MathUtils.lerp(1.1 + Math.sin(spin.current.m * 0.7) * 0.5, 0, s), 6, d);
      inner.current.rotation.x = damp(inner.current.rotation.x, THREE.MathUtils.lerp(spin.current.i, 0, s), 6, d);
      inner.current.rotation.z = damp(inner.current.rotation.z, THREE.MathUtils.lerp(Math.cos(spin.current.i) * 0.8, 0, s), 6, d);
      heart.current.rotation.y = spin.current.h;
      heart.current.rotation.x = spin.current.h * 0.6;
    }

    // Cursor: a subtle tilt of the whole assembly (max ~0.2 rad), less once settled.
    if (root.current) {
      const t = 0.2 * (0.4 + live * 0.6);
      // Resting pose: a composed three-quarter view of the aligned assembly.
      root.current.rotation.y = damp(root.current.rotation.y, drive.pointer.x * t + s * 0.32, 3, d);
      root.current.rotation.x = damp(root.current.rotation.x, -drive.pointer.y * t - s * 0.42, 3, d);
      root.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.04 * live;
    }

    // Camera: orbit distance → fly through the centre.
    const f = drive.fly;
    const z = THREE.MathUtils.lerp(7, -1.2, THREE.MathUtils.smootherstep(f, 0, 1));
    camera.position.z = damp(camera.position.z, z, 5, d);
    camera.position.x = damp(camera.position.x, drive.pointer.x * 0.15 * (1 - f), 3, d);
    camera.position.y = damp(camera.position.y, drive.pointer.y * 0.12 * (1 - f), 3, d);
    camera.lookAt(0, 0, -2);
  });

  const metal = { color: c.glassNavy, metalness: 0.85, roughness: 0.3, envMapIntensity: 1.6 };

  return (
    <group ref={root}>
      {/* Outer ring — brushed metal with precision ticks and the blue (AXON) under-glow */}
      <group ref={outer}>
        <mesh>
          <torusGeometry args={[1.62, 0.055, 32, 200]} />
          <meshStandardMaterial {...metal} />
        </mesh>
        <mesh position={[0, 0, -0.07]}>
          <torusGeometry args={[1.62, 0.006, 8, 200]} />
          <meshBasicMaterial color={c.electricBlue} toneMapped={false} />
        </mesh>
        <Ticks radius={1.76} count={60} color={c.softWhite} />
      </group>

      {/* Middle band — frosted glass */}
      <group ref={middle}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.22, 1.22, 0.2, 160, 1, true]} />
          <meshPhysicalMaterial
            color={c.softWhite}
            transmission={1}
            thickness={0.2}
            roughness={0.45}
            ior={1.3}
            attenuationColor={c.glassNavy}
            attenuationDistance={1.5}
            metalness={0}
            side={THREE.DoubleSide}
            transparent
            opacity={0.55}
            envMapIntensity={1.2}
          />
        </mesh>
        <mesh position={[0, 0, -0.11]}>
          <torusGeometry args={[1.22, 0.005, 8, 200]} />
          <meshBasicMaterial color={c.amberGold} toneMapped={false} />
        </mesh>
      </group>

      {/* Inner ring — polished, amber (VORTEX) edge */}
      <group ref={inner}>
        <mesh>
          <torusGeometry args={[0.86, 0.04, 24, 160]} />
          <meshStandardMaterial color={c.softWhite} metalness={1} roughness={0.2} envMapIntensity={1.4} />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <torusGeometry args={[0.86, 0.004, 8, 160]} />
          <meshBasicMaterial color={c.amberGold} toneMapped={false} />
        </mesh>
      </group>

      {/* Heart — faceted glass core */}
      <mesh ref={heart}>
        <icosahedronGeometry args={[0.26, 1]} />
        <meshPhysicalMaterial color={c.glassNavy} metalness={0.5} roughness={0.12} clearcoat={1} clearcoatRoughness={0.1} envMapIntensity={2} flatShading />
      </mesh>

      <Flow color={c.mutedGray} />
    </group>
  );
}

export default function CoreScene({
  drive,
  idle = false,
  onReady,
  className,
}: {
  drive: CoreDrive;
  idle?: boolean;
  onReady?: () => void;
  className?: string;
}) {
  const c = useMemo(readBrandColors, []);
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 7], fov: 35, near: 0.05, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          requestAnimationFrame(() => onReady?.());
        }}
        frameloop="always"
      >
        <PauseWhenHidden />
        <ambientLight intensity={0.35} color={c.softWhite} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} color={c.softWhite} />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={4} color={c.softWhite} position={[0, 4, 3]} scale={[8, 1.5, 1]} />
          <Lightformer form="rect" intensity={2.4} color={c.electricBlue} position={[-5, -1, 1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
          <Lightformer form="rect" intensity={2.2} color={c.amberGold} position={[5, -2, 1]} rotation-y={-Math.PI / 2} scale={[4, 2, 1]} />
          <Lightformer form="ring" intensity={1.2} color={c.glassNavy} position={[0, 0, -6]} scale={6} />
        </Environment>
        <Core drive={drive} idle={idle} />
      </Canvas>
    </div>
  );
}

/** Stop rendering entirely while the canvas is off-screen. */
function PauseWhenHidden() {
  const { gl, setFrameloop } = useThree();
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setFrameloop(e.isIntersecting ? "always" : "never"), { rootMargin: "120px" });
    io.observe(gl.domElement);
    return () => io.disconnect();
  }, [gl, setFrameloop]);
  return null;
}
