import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

function OrbitalCore() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = Math.sin(Date.now() * 0.0002) * 0.08;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.2}>
        <mesh>
          <icosahedronGeometry args={[1.08, 2]} />
          <meshPhysicalMaterial
            color="#8b7cff"
            metalness={0.78}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.12}
            emissive="#302080"
            emissiveIntensity={0.55}
          />
        </mesh>
      </Float>

      <mesh rotation={[Math.PI / 2.5, 0.2, 0.35]}>
        <torusGeometry args={[1.55, 0.012, 12, 160]} />
        <meshBasicMaterial color="#59d9ff" transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[0.8, -0.55, 0.2]}>
        <torusGeometry args={[1.78, 0.008, 8, 160]} />
        <meshBasicMaterial color="#a18aff" transparent opacity={0.62} />
      </mesh>

      {[
        { position: [1.72, 0.48, 0.1] as [number, number, number], color: "#59d9ff", size: 0.09 },
        { position: [-1.5, -0.72, 0.4] as [number, number, number], color: "#a18aff", size: 0.07 },
        { position: [0.35, 1.72, -0.25] as [number, number, number], color: "#ffffff", size: 0.055 },
      ].map((node, index) => (
        <Float key={index} speed={1.4 + index * 0.25} floatIntensity={0.45}>
          <mesh position={node.position}>
            <sphereGeometry args={[node.size, 20, 20]} />
            <meshBasicMaterial color={node.color} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

const GrowthEngine3D = () => (
  <div className="h-full w-full" aria-label="Animated three-dimensional Brand Yatra growth engine">
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 38 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={<div className="h-full w-full rounded-full bg-primary/10 blur-3xl" />}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 3, 4]} intensity={24} color="#7c70ff" />
      <pointLight position={[-3, -2, 2]} intensity={14} color="#45d7ff" />
      <Suspense fallback={null}>
        <Stars radius={35} depth={18} count={420} factor={2.2} saturation={0} fade speed={0.35} />
        <OrbitalCore />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.22} />
    </Canvas>
  </div>
);

export default GrowthEngine3D;
