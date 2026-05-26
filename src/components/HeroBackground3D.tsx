"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls, Points, PointMaterial, Edges } from "@react-three/drei";
import * as THREE from "three";

function CivilEngineeringSite() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Construction Hub (BIM Model style) */}
      <group position={[0, 0, 0]}>
        {/* Half-finished structure showing steel frames */}
        <mesh position={[0, 8, 0]}>
          <boxGeometry args={[12, 16, 12]} />
          <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.9} transparent opacity={0.4} />
          <Edges color="#ffffff" threshold={15} />
        </mesh>
        {/* Internal Steel Grid (鉄骨) */}
        {[-4, 0, 4].map((x) => (
          [-4, 0, 4].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, 8, z]}>
              <boxGeometry args={[0.2, 16, 0.2]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          ))
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh key={i} position={[0, i * 4, 0]}>
            <boxGeometry args={[12.2, 0.2, 12.2]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}
      </group>

      {/* Scaffolding & Support Structures (足場) */}
      <group position={[20, 0, -15]}>
        {Array.from({ length: 4 }).map((_, i) => (
          <group key={i} position={[i * 4, 0, 0]}>
            <mesh position={[0, 10, 0]}>
              <boxGeometry args={[0.1, 20, 0.1]} />
              <meshBasicMaterial color="#94a3b8" />
            </mesh>
            <mesh position={[0, 10, 4]}>
              <boxGeometry args={[0.1, 20, 0.1]} />
              <meshBasicMaterial color="#94a3b8" />
            </mesh>
            {/* Cross braces */}
            <mesh position={[0, 10, 2]} rotation={[Math.PI / 4, 0, 0]}>
              <boxGeometry args={[0.05, 6, 0.05]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0, 10, 2]} rotation={[-Math.PI / 4, 0, 0]}>
              <boxGeometry args={[0.05, 6, 0.05]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Finished Architectural Monoliths */}
      <group>
        <mesh position={[-20, 12, 15]}>
          <boxGeometry args={[8, 24, 8]} />
          <meshStandardMaterial color="#1e293b" roughness={0.1} metalness={1.0} />
          <Edges color="#ffffff" threshold={15} />
        </mesh>
        <mesh position={[-25, 8, -10]}>
          <boxGeometry args={[6, 16, 12]} />
          <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
          <Edges color="#cbd5e1" threshold={15} />
        </mesh>
      </group>

      {/* Floating Construction Data Nodes */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh 
          key={i} 
          position={[
            Math.sin(i * 2) * 30, 
            15 + Math.cos(i) * 5, 
            Math.cos(i * 2) * 30
          ]}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#ffffff" />
          <Edges color="#000000" threshold={1} />
        </mesh>
      ))}

      {/* Cyber Highway System */}
      <group>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -4.5, 0]}>
          <ringGeometry args={[28, 28.5, 64]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Tower Crane (Simplified Modern Style) */}
      <group position={[15, 0, 15]}>
        <mesh position={[0, 15, 0]}>
          <boxGeometry args={[0.8, 40, 0.8]} />
          <meshStandardMaterial color="#ffffff" />
          <Edges color="#000000" threshold={15} />
        </mesh>
        <mesh position={[8, 32, 0]}>
          <boxGeometry args={[25, 0.8, 0.8]} />
          <meshStandardMaterial color="#ffffff" />
          <Edges color="#000000" threshold={15} />
        </mesh>
      </group>

      {/* Digital Terrain (Floor Plan Style) */}
      <mesh position={[0, -5.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 100, 10, 10]} />
        <meshBasicMaterial color="#334155" wireframe />
      </mesh>
      <gridHelper args={[100, 20, "#ffffff", "#334155"]} position={[0, -5, 0]} />
    </group>
  );
}

function Particles() {
  const count = 1500;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 100;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100;
    }
    return pos;
  }, [count]);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.02;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 2;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.08}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.4}
      />
    </Points>
  );
}

export default function HeroBackground3D() {
  return (
    <div className="absolute inset-0 z-0 bg-slate-50">
      <Canvas camera={{ position: [30, 20, 30], fov: 45 }}>
        <fog attach="fog" args={["#f8fafc", 30, 80]} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[20, 40, 20]} intensity={2} color="#ffffff" />
        <directionalLight position={[-20, 20, -20]} intensity={1} color="#bae6fd" />
        <pointLight position={[0, 10, 0]} intensity={1.5} color="#fbbf24" distance={30} />
        
        <CivilEngineeringSite />
        <Particles />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2 + 0.1}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
      {/* Overlay to blend the 3D canvas smoothly into the rest of the Hero section */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-50/80 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
