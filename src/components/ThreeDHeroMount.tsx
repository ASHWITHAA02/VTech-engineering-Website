"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

// 3D Procedural Anti-Vibration Mount Model
function AntiVibrationMountModel({ mousePos }: { mousePos: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const cyanRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Slow continuous rotation
      groupRef.current.rotation.y += delta * 0.45;
      
      // Smooth mouse parallax damping
      const targetRotX = mousePos.y * 0.35 + 0.2;
      const targetRotZ = -mousePos.x * 0.35;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.05);
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.3;
      ring1Ref.current.rotation.y += delta * 0.2;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z += delta * 0.25;
      ring2Ref.current.rotation.y -= delta * 0.35;
    }

    if (cyanRingRef.current) {
      // Subtle breathing pulse for vibration damping effect
      const t = state.clock.getElapsedTime();
      const scale = 1 + Math.sin(t * 3) * 0.03;
      cyanRingRef.current.scale.set(scale, 1, scale);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* 1. Base Flange Plate (Lower Cast Steel Base) */}
      <mesh position={[0, -0.85, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.55, 1.65, 0.22, 32]} />
        <meshStandardMaterial
          color="#202A2E"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Base Flange Mounting Ears / Holes */}
      <mesh position={[1.4, -0.85, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.22, 24]} />
        <meshStandardMaterial color="#1E272A" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-1.4, -0.85, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.22, 24]} />
        <meshStandardMaterial color="#1E272A" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* 2. Elastomeric Damping Core (Hourglass / Conical Rubber Body) */}
      <mesh position={[0, -0.3, 0]} castShadow>
        <cylinderGeometry args={[1.15, 1.45, 0.9, 32]} />
        <meshStandardMaterial
          color="#151A1C"
          roughness={0.7}
          metalness={0.15}
        />
      </mesh>

      {/* High-Damping Grooved Ribs */}
      <mesh position={[0, -0.35, 0]}>
        <torusGeometry args={[1.32, 0.06, 16, 48]} />
        <meshStandardMaterial color="#0E1214" roughness={0.8} />
      </mesh>
      <mesh position={[0, -0.15, 0]}>
        <torusGeometry args={[1.22, 0.06, 16, 48]} />
        <meshStandardMaterial color="#0E1214" roughness={0.8} />
      </mesh>

      {/* 3. Glowing Cyan Active Isolation Ring */}
      <mesh ref={cyanRingRef} position={[0, 0.15, 0]}>
        <torusGeometry args={[1.16, 0.05, 16, 48]} />
        <meshStandardMaterial
          color="#36D5D0"
          emissive="#36D5D0"
          emissiveIntensity={1.8}
          roughness={0.2}
        />
      </mesh>

      {/* 4. Upper Protective Metal Bell Hood */}
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.95, 1.25, 0.5, 32]} />
        <meshStandardMaterial
          color="#8A9E9E"
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>

      {/* Upper Top Cap */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.7, 0.95, 0.12, 32]} />
        <meshStandardMaterial
          color="#B9C5C5"
          metalness={0.95}
          roughness={0.15}
        />
      </mesh>

      {/* 5. Central High-Tensile Threaded Stud */}
      <mesh position={[0, 1.25, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.95, 24]} />
        <meshStandardMaterial
          color="#DCE3E3"
          metalness={0.95}
          roughness={0.1}
        />
      </mesh>

      {/* Heavy Hex Nut */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 0.22, 6]} />
        <meshStandardMaterial
          color="#7A8C8C"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Spherical Damping Washer */}
      <mesh position={[0, 0.81, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.06, 24]} />
        <meshStandardMaterial color="#36D5D0" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* 6. Precision Gimbal Metallic Rings (Floating Geometric Accents) */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.2, 0.015, 16, 64]} />
        <meshStandardMaterial
          color="#36D5D0"
          emissive="#36D5D0"
          emissiveIntensity={0.6}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[2.6, 0.015, 16, 64]} />
        <meshStandardMaterial
          color="#B9C5C5"
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
}

// Particle Field for Subtle Depth
function AmbientParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const particleCount = 45;

  const positions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
      pointsRef.current.rotation.x -= delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#36D5D0"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ThreeDHeroMount() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!isClient) {
    return (
      <div className="w-full h-full min-h-[480px] flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-industrial-cyan/20 animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-[460px] md:h-[560px] lg:h-[640px] flex items-center justify-center">
      {/* Radial Cyan Glow Behind Centerpiece */}
      <div className="absolute w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full bg-industrial-cyan/15 blur-[90px] pointer-events-none -z-10" />
      <div className="absolute w-[220px] h-[220px] rounded-full bg-industrial-teal/40 blur-[60px] pointer-events-none -z-10" />

      {/* 3D WebGL Canvas */}
      <Canvas
        className="w-full h-full cursor-grab active:cursor-grabbing"
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <PerspectiveCamera makeDefault position={[0, 0.4, 5.2]} fov={45} />
        
        {/* Cinematic Industrial Lighting */}
        <ambientLight intensity={0.8} />
        
        {/* Key Cyan Rim Light */}
        <spotLight
          position={[5, 6, 4]}
          angle={0.6}
          penumbra={0.8}
          intensity={2.8}
          color="#36D5D0"
          castShadow
        />
        
        {/* Secondary Silver Cool Fill Light */}
        <directionalLight position={[-5, 3, 2]} intensity={1.4} color="#F5F7F6" />
        
        {/* Bottom Cyan Accent Underlight */}
        <pointLight position={[0, -2.5, 1]} intensity={3.5} color="#36D5D0" distance={6} />
        
        {/* Soft Rear Rim Light */}
        <pointLight position={[0, 4, -4]} intensity={1.6} color="#A5E8D5" />

        <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.5}>
          <AntiVibrationMountModel mousePos={mousePos} />
          <AmbientParticles />
        </Float>
      </Canvas>

      {/* HUD Industrial Calibration Indicators */}
      <div className="absolute top-6 right-6 hidden sm:flex flex-col items-end gap-1 pointer-events-none text-[11px] font-mono text-industrial-silver/70 bg-industrial-dark/60 backdrop-blur-md px-3 py-2 rounded border border-industrial-cyan/20">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-industrial-cyan animate-ping" />
          <span className="text-industrial-cyan font-bold">3D RENDER ENGINE</span>
        </div>
        <span>AXIS: TRI-AXIAL DAMPING</span>
        <span>STATUS: ISOLATION ACTIVE</span>
      </div>

      <div className="absolute bottom-6 left-6 hidden sm:flex items-center gap-3 pointer-events-none text-[11px] font-mono text-industrial-silver/70 bg-industrial-dark/60 backdrop-blur-md px-3 py-2 rounded border border-industrial-cyan/20">
        <span className="text-industrial-cyan font-bold">MODEL:</span>
        <span>VT HIGH-DEFLECTION DAMPING MOUNT</span>
      </div>
    </div>
  );
}
