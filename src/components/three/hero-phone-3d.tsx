"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, RoundedBox } from "@react-three/drei";
import { Suspense, useRef, useState } from "react";
import type { Group } from "three";

const titanium = "#b9b3a8";
const titaniumDark = "#8e887d";
const glass = "#0e1c1e";

function Lens({ x, y }: { x: number; y: number }) {
  return (
    <group position={[x, y, -0.3]}>
      <mesh>
        <cylinderGeometry args={[0.15, 0.15, 0.08, 36]} />
        <meshStandardMaterial color={titaniumDark} metalness={0.95} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.105, 0.105, 0.02, 36]} />
        <meshPhysicalMaterial color="#071014" metalness={0.5} roughness={0.05} clearcoat={1} />
      </mesh>
      <mesh position={[-0.035, 0.035, -0.065]}>
        <sphereGeometry args={[0.028, 16, 16]} />
        <meshBasicMaterial color="#cfe4e0" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function PhoneModel() {
  const group = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!group.current) return;
    const speed = hovered ? 0.12 : 0.38;
    group.current.rotation.y += delta * speed;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.06 - 0.1;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.07;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.35}>
      <group
        ref={group}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* titanium frame / back */}
        <RoundedBox args={[1.72, 3.44, 0.14]} radius={0.2} smoothness={8}>
          <meshPhysicalMaterial color={titanium} metalness={0.92} roughness={0.28} clearcoat={0.35} />
        </RoundedBox>

        {/* back glass panel */}
        <RoundedBox args={[1.6, 3.32, 0.02]} radius={0.16} smoothness={8} position={[0, 0, 0.08]}>
          <meshPhysicalMaterial color="#d7d2c8" metalness={0.55} roughness={0.35} clearcoat={0.5} />
        </RoundedBox>

        {/* horizontal camera plateau */}
        <RoundedBox args={[1.5, 0.68, 0.1]} radius={0.16} smoothness={8} position={[0, 1.24, 0.16]}>
          <meshPhysicalMaterial color={titaniumDark} metalness={0.9} roughness={0.25} clearcoat={0.4} />
        </RoundedBox>
        <Lens x={-0.42} y={1.28} />
        <Lens x={0} y={1.28} />
        <Lens x={0.42} y={1.28} />
        <mesh position={[0.6, 1.05, -0.24]}>
          <sphereGeometry args={[0.05, 20, 20]} />
          <meshStandardMaterial color="#f6e2bd" emissive="#d9a441" emissiveIntensity={0.35} />
        </mesh>

        {/* front display */}
        <RoundedBox args={[1.56, 3.28, 0.03]} radius={0.17} smoothness={8} position={[0, 0, -0.085]}>
          <meshPhysicalMaterial color={glass} metalness={0.2} roughness={0.08} clearcoat={1} />
        </RoundedBox>
        <RoundedBox args={[1.42, 3.12, 0.012]} radius={0.13} smoothness={8} position={[0, 0, -0.104]}>
          <meshStandardMaterial color="#0f2f30" emissive="#2c6f6b" emissiveIntensity={0.55} roughness={0.2} />
        </RoundedBox>
        {/* dynamic island */}
        <RoundedBox args={[0.42, 0.12, 0.01]} radius={0.06} smoothness={6} position={[0, 1.32, -0.114]}>
          <meshBasicMaterial color="#04090a" />
        </RoundedBox>

        {/* side controls */}
        <RoundedBox args={[0.04, 0.34, 0.07]} radius={0.02} smoothness={4} position={[0.88, 0.85, 0]}>
          <meshStandardMaterial color={titanium} metalness={0.9} roughness={0.25} />
        </RoundedBox>
        <RoundedBox args={[0.04, 0.5, 0.07]} radius={0.02} smoothness={4} position={[-0.88, 0.6, 0]}>
          <meshStandardMaterial color={titanium} metalness={0.9} roughness={0.25} />
        </RoundedBox>
      </group>
    </Float>
  );
}

export function HeroPhone3D() {
  return (
    <div className="relative h-[440px] w-full sm:h-[560px]">
      <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(201,218,212,0.45),transparent_62%)] blur-2xl" aria-hidden="true" />
      <Canvas camera={{ position: [0, 0, 6.4], fov: 38 }} dpr={[1, 1.8]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 5, 5]} intensity={1.5} color="#fff6ef" />
        <directionalLight position={[-4, -2, 3]} intensity={0.8} color="#c9dad4" />
        <spotLight position={[0, 6, 4]} intensity={1.3} angle={0.4} penumbra={0.8} color="#ffd9c8" />
        <Suspense fallback={null}>
          <PhoneModel />
          <Environment preset="city" />
          <ContactShadows position={[0, -2.2, 0]} opacity={0.35} scale={8} blur={2.6} far={4} />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#16494a]/35 to-transparent" />
    </div>
  );
}
