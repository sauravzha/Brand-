import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import { useInView } from "framer-motion";
import StudioCanvasWrapper from "./StudioCanvasWrapper";

interface GrowthBars3DProps {
  values: number[];
  labels: string[];
}

const AnimatedBar = ({
  x,
  targetHeight,
  color,
}: {
  x: number;
  targetHeight: number;
  color: string;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const currentHeightRef = useRef(0.4);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    currentHeightRef.current = THREE.MathUtils.lerp(
      currentHeightRef.current,
      targetHeight,
      Math.min(1, delta * 5.5)
    );
    const h = Math.max(0.2, currentHeightRef.current);
    meshRef.current.scale.y = h;
    meshRef.current.position.y = h / 2 - 1.1;
  });

  return (
    <mesh ref={meshRef} position={[x, -0.6, 0]}>
      <boxGeometry args={[0.62, 1, 0.62]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.22}
        metalness={0.65}
        roughness={0.25}
      />
    </mesh>
  );
};

const BarsStage = ({ values }: { values: number[] }) => {
  const groupRef = useRef<THREE.Group>(null);
  const colors = ["#52525b", "#a1a1aa", "#ff5a1f", "#10b981"];

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        -0.32 + Math.sin(state.clock.elapsedTime * 0.4) * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.1, 0]}>
      {/* Base Architectural Plinth */}
      <mesh position={[0, -1.16, 0]}>
        <boxGeometry args={[4.4, 0.1, 1.6]} />
        <meshStandardMaterial color="#18181b" metalness={0.85} roughness={0.3} />
      </mesh>

      {values.map((val, idx) => {
        const x = (idx - (values.length - 1) / 2) * 1.05;
        return (
          <AnimatedBar
            key={idx}
            x={x}
            targetHeight={Math.max(0.35, Math.min(2.6, val))}
            color={colors[idx % colors.length]}
          />
        );
      })}
    </group>
  );
};

const GrowthBars3D = ({ values }: GrowthBars3DProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "200px" });

  return (
    <div ref={containerRef} className="w-full h-full">
      {isInView && (
        <StudioCanvasWrapper fallback={<div className="w-full h-full" />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 1.1, 4.4], fov: 40 }}
            gl={{ powerPreference: "high-performance", antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <ambientLight intensity={0.75} />
            <directionalLight position={[4, 6, 5]} intensity={1.6} color="#ffffff" />
            <pointLight position={[-4, 2, 3]} intensity={1.2} color="#ff5a1f" />
            <BarsStage values={values} />
            <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 2.2} />
          </Canvas>
        </StudioCanvasWrapper>
      )}
    </div>
  );
};

export default GrowthBars3D;
