"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text, Grid, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function MonitorScreen() {
  const screenRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!screenRef.current) return;
    const material = screenRef.current.material as THREE.MeshStandardMaterial;
    material.emissiveIntensity = 0.6 + Math.sin(state.clock.elapsedTime * 2) * 0.15;
  });

  return (
    <group position={[0, 1.1, 0]}>
      {/* Monitor frame */}
      <mesh position={[0, 0, -0.05]}>
        <boxGeometry args={[2.4, 1.5, 0.1]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Screen glow */}
      <mesh ref={screenRef} position={[0, 0, 0.01]}>
        <boxGeometry args={[2.1, 1.2, 0.02]} />
        <meshStandardMaterial
          color="#0a1628"
          emissive="#22d3ee"
          emissiveIntensity={0.6}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>
      {/* Code lines on screen */}
      {[0.4, 0.15, -0.1, -0.35].map((y, i) => (
        <mesh key={i} position={[-0.3 + i * 0.1, y, 0.03]}>
          <boxGeometry args={[1.2 - i * 0.2, 0.04, 0.01]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#22d3ee" : "#8b5cf6"}
            emissive={i % 2 === 0 ? "#22d3ee" : "#8b5cf6"}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
      {/* Monitor stand */}
      <mesh position={[0, -0.9, 0]}>
        <boxGeometry args={[0.15, 0.5, 0.1]} />
        <meshStandardMaterial color="#2a2a3e" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, -1.15, 0.05]}>
        <boxGeometry args={[0.8, 0.05, 0.4]} />
        <meshStandardMaterial color="#2a2a3e" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Keyboard() {
  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <group position={[0, -1.6, 0.6]} rotation={[-0.3, 0, 0]}>
        <mesh>
          <boxGeometry args={[2, 0.08, 0.7]} />
          <meshStandardMaterial color="#1e1e30" metalness={0.7} roughness={0.3} />
        </mesh>
        {Array.from({ length: 12 }).map((_, i) => (
          <mesh
            key={i}
            position={[-0.85 + (i % 6) * 0.34, 0.05, -0.2 + Math.floor(i / 6) * 0.35]}
          >
            <boxGeometry args={[0.28, 0.04, 0.28]} />
            <meshStandardMaterial
              color="#2a2a40"
              emissive={i % 3 === 0 ? "#22d3ee" : "#000000"}
              emissiveIntensity={i % 3 === 0 ? 0.3 : 0}
              metalness={0.5}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function OrbitRing() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = state.clock.elapsedTime * 0.3;
    ref.current.rotation.x = Math.PI / 2;
  });

  return (
    <mesh ref={ref} position={[0, 0.5, 0]}>
      <torusGeometry args={[2.8, 0.02, 16, 100]} />
      <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.5} transparent opacity={0.6} />
    </mesh>
  );
}

function FloatingIcons() {
  const icons = ["</>", "{ }", "01", "AI", "3D"];
  return (
    <>
      {icons.map((icon, i) => {
        const angle = (i / icons.length) * Math.PI * 2;
        const radius = 3.5;
        return (
          <Float key={icon} speed={2 + i * 0.3} rotationIntensity={0.2} floatIntensity={0.5}>
            <Text
              position={[Math.cos(angle) * radius, 0.5 + Math.sin(i) * 0.5, Math.sin(angle) * radius]}
              fontSize={0.25}
              color={i % 2 === 0 ? "#22d3ee" : "#8b5cf6"}
              anchorX="center"
              anchorY="middle"
            >
              {icon}
            </Text>
          </Float>
        );
      })}
    </>
  );
}

export default function ComputerModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.1;
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0]} scale={0.9}>
      <MonitorScreen />
      <Keyboard />
      <OrbitRing />
      <FloatingIcons />
      <Sparkles count={80} scale={6} size={2} speed={0.4} color="#22d3ee" />
      <Grid
        position={[0, -2, 0]}
        args={[20, 20]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#22d3ee"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#8b5cf6"
        fadeDistance={15}
        fadeStrength={1}
        infiniteGrid
      />
    </group>
  );
}
