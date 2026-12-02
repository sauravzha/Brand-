import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { useInView } from "framer-motion";
import StudioCanvasWrapper from "./StudioCanvasWrapper";

const OrbitalSculpture = ({ interactive = true }: { interactive?: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetX = interactive ? state.pointer.y * 0.25 : 0;
      const targetY = interactive ? state.pointer.x * 0.35 + t * 0.14 : t * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        delta * 3
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        delta * 3
      );
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.28;
      innerRef.current.rotation.z += delta * 0.12;
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.35;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.25;
    if (ring3Ref.current) ring3Ref.current.rotation.x += delta * 0.2;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.55}>
      <group ref={groupRef}>
        {/* Brushed Obsidian Metallic Core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#18181b"
            metalness={0.92}
            roughness={0.22}
            flatShading
          />
        </mesh>

        {/* Ember Wireframe Cage */}
        <mesh scale={1.16}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial color="#ff5a1f" wireframe transparent opacity={0.42} />
        </mesh>

        {/* Outer Titanium Precision Rings */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.75, 0.018, 16, 96]} />
          <meshStandardMaterial
            color="#e4e4e7"
            metalness={0.9}
            roughness={0.2}
            emissive="#ff5a1f"
            emissiveIntensity={0.25}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.4, 0.5, 0.4]}>
          <torusGeometry args={[2.05, 0.014, 16, 96]} />
          <meshStandardMaterial
            color="#a1a1aa"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[Math.PI / 2, -0.4, 0]}>
          <torusGeometry args={[2.3, 0.01, 12, 96]} />
          <meshStandardMaterial
            color="#ff5a1f"
            emissive="#ff5a1f"
            emissiveIntensity={0.6}
            transparent
            opacity={0.55}
          />
        </mesh>

        {/* Orbiting Signal Nodes */}
        {[
          [1.75, 0.4, 0.3],
          [-1.65, -0.6, 0.4],
          [0.4, 1.85, -0.4],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <sphereGeometry args={[0.075, 16, 16]} />
            <meshStandardMaterial
              color={idx === 0 ? "#10b981" : "#ff5a1f"}
              emissive={idx === 0 ? "#10b981" : "#ff5a1f"}
              emissiveIntensity={0.9}
            />
          </mesh>
        ))}

        <Sparkles
          count={45}
          scale={5.2}
          size={1.6}
          speed={0.3}
          opacity={0.45}
          color="#ff7a45"
        />
      </group>
    </Float>
  );
};

interface StudioOrbital3DProps {
  className?: string;
  interactive?: boolean;
}

const StudioOrbital3D = ({ className = "", interactive = true }: StudioOrbital3DProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "200px" });

  return (
    <div ref={containerRef} className={`w-full h-full ${className}`}>
      {isInView && (
        <StudioCanvasWrapper fallback={<div className="w-full h-full" />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5.4], fov: 44 }}
            gl={{ powerPreference: "high-performance", antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <ambientLight intensity={0.45} />
            <directionalLight position={[6, 8, 6]} intensity={1.8} color="#ffffff" />
            <pointLight position={[-6, -4, 4]} intensity={2.2} color="#ff5a1f" />
            <pointLight position={[4, -5, -4]} intensity={1.1} color="#10b981" />
            <OrbitalSculpture interactive={interactive} />
          </Canvas>
        </StudioCanvasWrapper>
      )}
    </div>
  );
};

export default StudioOrbital3D;
