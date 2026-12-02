import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useInView } from "framer-motion";
import StudioCanvasWrapper from "./StudioCanvasWrapper";

const SATELLITES: {
  position: [number, number, number];
  color: string;
  size: number;
  speed: number;
}[] = [
  { position: [1.85, 0.55, 0.25], color: "#38bdf8", size: 0.095, speed: 1.5 }, // Websites
  { position: [-1.75, -0.65, 0.45], color: "#8b7cff", size: 0.085, speed: 1.8 }, // Search
  { position: [0.42, 1.82, -0.35], color: "#2dd4bf", size: 0.08, speed: 1.4 }, // Marketing
  { position: [-0.55, -1.78, -0.4], color: "#c4b5fd", size: 0.075, speed: 1.6 }, // Automation
];

function OrbitalCore({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.16;
      const targetY = state.pointer.x * 0.22 + t * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        delta * 2.5
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        delta * 2.5
      );
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.22;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={reducedMotion ? 0 : 1.25}
        rotationIntensity={reducedMotion ? 0 : 0.16}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        {/* Translucent Faceted Obsidian-Violet Core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.02, 1]} />
          <meshPhysicalMaterial
            color="#5b4ef0"
            metalness={0.72}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.1}
            emissive="#251a72"
            emissiveIntensity={0.65}
            flatShading
          />
        </mesh>

        {/* Precision Cyan Wireframe Cage */}
        <mesh scale={1.18}>
          <icosahedronGeometry args={[1.02, 1]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.38} />
        </mesh>
      </Float>

      {/* Orbital Rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.22, 0.3]}>
        <torusGeometry args={[1.65, 0.013, 14, 140]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.55}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.82}
        />
      </mesh>

      <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.5, 0.25]}>
        <torusGeometry args={[1.95, 0.01, 12, 140]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#7c6cff"
          emissiveIntensity={0.4}
          metalness={0.85}
          roughness={0.22}
          transparent
          opacity={0.62}
        />
      </mesh>

      {/* Four Ecosystem Satellites */}
      {SATELLITES.map((sat, idx) => (
        <Float
          key={idx}
          speed={reducedMotion ? 0 : sat.speed}
          floatIntensity={reducedMotion ? 0 : 0.35}
        >
          <mesh position={sat.position}>
            <sphereGeometry args={[sat.size, 20, 20]} />
            <meshStandardMaterial
              color={sat.color}
              emissive={sat.color}
              emissiveIntensity={0.95}
              roughness={0.2}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

const StaticWebGLFallback = () => (
  <div className="relative h-full w-full flex items-center justify-center">
    <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-primary/30 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 flex items-center justify-center">
      <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-secondary/40 bg-card/80 flex items-center justify-center">
        <div className="w-4 h-4 rounded-full bg-primary shadow-[0_0_24px_hsl(var(--primary))]" />
      </div>
    </div>
  </div>
);

const GrowthEngine3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "160px" });
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener("resize", checkViewport);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMotionChange);

    return () => {
      window.removeEventListener("resize", checkViewport);
      mq.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      aria-label="Interactive 3D Brand Yatra digital growth ecosystem"
    >
      {isInView ? (
        <StudioCanvasWrapper fallback={<StaticWebGLFallback />}>
          <Canvas
            camera={{ position: [0, 0, isMobile ? 5.8 : 5.1], fov: 40 }}
            dpr={isMobile ? [1, 1.25] : [1, 1.75]}
            gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
            style={{ background: "transparent" }}
          >
            <ambientLight intensity={0.6} />
            <pointLight position={[4, 4, 5]} intensity={20} color="#8b7cff" />
            <pointLight position={[-4, -3, 3]} intensity={14} color="#38bdf8" />

            {/* Procedural Local Studio Environment Lighting (no external HDR network calls) */}
            <Environment resolution={128} frames={1}>
              <Lightformer
                form="rect"
                intensity={2.2}
                color="#a78bfa"
                position={[4, 3, 4]}
                scale={[6, 3, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.8}
                color="#38bdf8"
                position={[-4, -2, 3]}
                scale={[5, 2.5, 1]}
              />
              <Lightformer
                form="circle"
                intensity={1.5}
                color="#ffffff"
                position={[0, 5, 0]}
                scale={[4, 4, 1]}
              />
            </Environment>

            <Suspense fallback={null}>
              {!reducedMotion && (
                <Sparkles
                  count={isMobile ? 22 : 55}
                  scale={5.2}
                  size={isMobile ? 1.4 : 1.9}
                  speed={0.28}
                  opacity={0.45}
                  color="#7dd3fc"
                />
              )}
              <OrbitalCore reducedMotion={reducedMotion} />
            </Suspense>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate={!reducedMotion}
              autoRotateSpeed={0.35}
            />
          </Canvas>
        </StudioCanvasWrapper>
      ) : (
        <StaticWebGLFallback />
      )}
    </div>
  );
};

export default GrowthEngine3D;
