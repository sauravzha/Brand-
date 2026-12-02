import { Canvas } from "@react-three/fiber";
import { Float, PresentationControls, ContactShadows, useTexture } from "@react-three/drei";
import { useRef } from "react";
import { useInView } from "framer-motion";
import StudioCanvasWrapper from "./StudioCanvasWrapper";

const TexturedLaptop = () => {
  const screenMap = useTexture("/dashboard_ui.png");

  return (
    <group position={[0.75, -0.15, -0.3]} rotation={[0.08, -0.38, 0]}>
      {/* Aluminum Unibody Base */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[2.8, 0.08, 1.85]} />
        <meshStandardMaterial color="#27272a" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Recessed Keyboard Deck */}
      <mesh position={[0, 0.005, -0.12]}>
        <boxGeometry args={[2.4, 0.01, 0.95]} />
        <meshStandardMaterial color="#09090b" metalness={0.4} roughness={0.75} />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, 0.005, 0.62]}>
        <boxGeometry args={[0.78, 0.01, 0.42]} />
        <meshStandardMaterial color="#3f3f46" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Lid Assembly */}
      <group position={[0, 0.02, -0.92]} rotation={[-0.18, 0, 0]}>
        {/* Outer Metal Lid */}
        <mesh position={[0, 0.88, 0]}>
          <boxGeometry args={[2.8, 1.76, 0.06]} />
          <meshStandardMaterial color="#27272a" metalness={0.88} roughness={0.22} />
        </mesh>

        {/* Inner Black Bezel */}
        <mesh position={[0, 0.88, 0.032]}>
          <planeGeometry args={[2.72, 1.68]} />
          <meshBasicMaterial color="#050507" />
        </mesh>

        {/* Textured Dashboard Display */}
        <mesh position={[0, 0.88, 0.036]}>
          <planeGeometry args={[2.6, 1.56]} />
          <meshStandardMaterial
            map={screenMap}
            roughness={0.18}
            metalness={0.05}
            emissive="#ffffff"
            emissiveMap={screenMap}
            emissiveIntensity={0.18}
          />
        </mesh>
      </group>
    </group>
  );
};

const TexturedPhone = () => {
  const mobileMap = useTexture("/mobile_ui.png");

  return (
    <group position={[-1.35, 0.25, 0.72]} rotation={[0.05, 0.36, -0.06]}>
      {/* Titanium Frame */}
      <mesh>
        <boxGeometry args={[0.98, 1.98, 0.1]} />
        <meshStandardMaterial color="#18181b" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* Bezel */}
      <mesh position={[0, 0, 0.052]}>
        <planeGeometry args={[0.92, 1.9]} />
        <meshBasicMaterial color="#050507" />
      </mesh>

      {/* Textured Mobile UI */}
      <mesh position={[0, 0, 0.055]}>
        <planeGeometry args={[0.86, 1.82]} />
        <meshStandardMaterial
          map={mobileMap}
          roughness={0.16}
          metalness={0.05}
          emissive="#ffffff"
          emissiveMap={mobileMap}
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
};

const ShowcaseDevices3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "200px" });

  return (
    <div
      ref={containerRef}
      className="w-full h-full relative cursor-grab active:cursor-grabbing select-none"
    >
      {isInView && (
        <StudioCanvasWrapper
          fallback={
            <div className="w-full h-full flex items-center justify-center p-6">
              <img
                src="/dashboard_ui.png"
                alt="Brandयात्रा Campaign Console"
                className="w-full h-full object-contain rounded-xl border border-border"
              />
            </div>
          }
        >
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.35, 4.9], fov: 42 }}
            gl={{ powerPreference: "high-performance", antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <ambientLight intensity={0.95} />
            <directionalLight position={[5, 8, 7]} intensity={1.7} color="#ffffff" />
            <pointLight position={[-5, 3, 4]} intensity={1.4} color="#ff5a1f" />
            <pointLight position={[4, -3, -3]} intensity={0.8} color="#10b981" />

            <PresentationControls
              global
              rotation={[0.08, 0.06, 0]}
              polar={[-0.35, 0.3]}
              azimuth={[-0.85, 0.85]}
              config={{ mass: 2, tension: 350 }}
              snap={{ mass: 3, tension: 320 }}
            >
              <Float rotationIntensity={0.22} floatIntensity={0.7} speed={1.4}>
                <TexturedLaptop />
                <TexturedPhone />
              </Float>
            </PresentationControls>

            <ContactShadows position={[0, -1.25, 0]} opacity={0.45} scale={9} blur={2.4} far={4} />
          </Canvas>
        </StudioCanvasWrapper>
      )}
    </div>
  );
};

export default ShowcaseDevices3D;
