"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingShape({
  position,
  color,
  shape,
}: {
  position: [number, number, number];
  color: string;
  shape: "box" | "sphere" | "torus";
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.2;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={ref} position={position}>
        {shape === "box" && <boxGeometry args={[0.8, 0.8, 0.8]} />}
        {shape === "sphere" && <sphereGeometry args={[0.5, 32, 32]} />}
        {shape === "torus" && <torusGeometry args={[0.4, 0.15, 16, 48]} />}
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function ParticleField({ count = 2000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    ref.current.rotation.x = state.clock.elapsedTime * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#22d3ee" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function Scene({ mouse }: { mouse: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.3,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mouse.y * 0.2,
      0.05
    );
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#22d3ee" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#8b5cf6" />
      <FloatingShape position={[-2, 1, 0]} color="#22d3ee" shape="box" />
      <FloatingShape position={[2.5, -0.5, -1]} color="#8b5cf6" shape="sphere" />
      <FloatingShape position={[0, 2, -2]} color="#22d3ee" shape="torus" />
      <FloatingShape position={[-3, -1.5, 1]} color="#8b5cf6" shape="torus" />
      <ParticleField />
      <Stars radius={50} depth={50} count={3000} factor={3} saturation={0} fade speed={1} />
    </group>
  );
}

function HeroFallback() {
  return (
    <div className="absolute inset-0 hero-fallback">
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <div className="h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute h-48 w-48 rounded-full bg-accent/20 blur-3xl translate-x-32" />
      </div>
    </div>
  );
}

export default function HeroScene() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setUseFallback(true);
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) setUseFallback(true);
    } catch {
      setUseFallback(true);
    }
  }, []);

  useEffect(() => {
    if (useFallback) return;
    const handleMouse = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [useFallback]);

  if (useFallback) return <HeroFallback />;

  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }} dpr={[1, 1.5]} gl={{ antialias: true }}>
        <Scene mouse={mouse} />
      </Canvas>
    </div>
  );
}
