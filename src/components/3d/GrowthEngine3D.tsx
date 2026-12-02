import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  Sparkles,
  useTexture,
} from "@react-three/drei";
import * as THREE from "three";
import { useInView } from "framer-motion";
import StudioCanvasWrapper from "./StudioCanvasWrapper";

/** Generates a procedural metallic circuit-grid texture & bump map for the 3D core */
function useCoreSurfaceTextures() {
  const textures = useMemo(() => {
    const size = 512;
    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = size;
    colorCanvas.height = size;
    const ctx = colorCanvas.getContext("2d");

    const bumpCanvas = document.createElement("canvas");
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bCtx = bumpCanvas.getContext("2d");

    if (ctx && bCtx) {
      // Base deep navy-violet brushed metallic finish
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, "#101631");
      grad.addColorStop(0.5, "#1a1f47");
      grad.addColorStop(1, "#0d1329");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      bCtx.fillStyle = "#808080";
      bCtx.fillRect(0, 0, size, size);

      // Subtle architectural grid grooves
      ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
      ctx.lineWidth = 1.5;
      bCtx.strokeStyle = "#303030";
      bCtx.lineWidth = 2;

      const step = 32;
      for (let i = 0; i <= size; i += step) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, size);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(size, i);
        ctx.stroke();

        bCtx.beginPath();
        bCtx.moveTo(i, 0);
        bCtx.lineTo(i, size);
        bCtx.stroke();

        bCtx.beginPath();
        bCtx.moveTo(0, i);
        bCtx.lineTo(size, i);
        bCtx.stroke();
      }

      // Highlight intersection nodes in electric violet & cyan
      for (let x = step; x < size; x += step * 2) {
        for (let y = step; y < size; y += step * 2) {
          ctx.fillStyle = (x + y) % 128 === 0 ? "#22d3ee" : "#8b7cff";
          ctx.beginPath();
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fill();

          bCtx.fillStyle = "#ffffff";
          bCtx.beginPath();
          bCtx.arc(x, y, 3, 0, Math.PI * 2);
          bCtx.fill();
        }
      }
    }

    const map = new THREE.CanvasTexture(colorCanvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;

    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    bumpMap.wrapS = THREE.RepeatWrapping;
    bumpMap.wrapT = THREE.RepeatWrapping;

    return { map, bumpMap };
  }, []);

  useEffect(() => {
    return () => {
      textures.map.dispose();
      textures.bumpMap.dispose();
    };
  }, [textures]);

  return textures;
}

/** Generates crisp procedural UI card textures for SEO and Automation orbiting modules */
function useCardCanvasTexture(title: string, subtitle: string, accent: string, type: "seo" | "ai") {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      // Dark navy card surface
      ctx.fillStyle = "#0b1022";
      ctx.fillRect(0, 0, 512, 320);

      // Border rim
      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, 504, 312);

      // Header pill
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(28, 28, 180, 34);
      ctx.fillStyle = accent;
      ctx.font = "bold 18px monospace";
      ctx.fillText(title, 42, 51);

      // Subtitle
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "600 22px sans-serif";
      ctx.fillText(subtitle, 28, 98);

      if (type === "seo") {
        // Search bar + ascending trend line
        ctx.fillStyle = "#161f3d";
        ctx.fillRect(28, 122, 456, 44);
        ctx.strokeStyle = "rgba(148,163,184,0.3)";
        ctx.lineWidth = 2;
        ctx.strokeRect(28, 122, 456, 44);

        ctx.fillStyle = "#94a3b8";
        ctx.font = "16px monospace";
        ctx.fillText("brandyatra.online  /  search-visibility", 44, 150);

        ctx.strokeStyle = accent;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(36, 275);
        ctx.bezierCurveTo(150, 260, 280, 210, 468, 188);
        ctx.stroke();

        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(468, 188, 8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Connected workflow nodes
        const nodes = [
          { x: 40, label: "FORM" },
          { x: 204, label: "AI" },
          { x: 368, label: "CRM" },
        ];
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(140, 220);
        ctx.lineTo(380, 220);
        ctx.stroke();

        nodes.forEach((n) => {
          ctx.fillStyle = "#151d3a";
          ctx.fillRect(n.x, 182, 108, 76);
          ctx.strokeStyle = accent;
          ctx.lineWidth = 3;
          ctx.strokeRect(n.x, 182, 108, 76);
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 18px monospace";
          ctx.fillText(n.label, n.x + 26, 227);
        });
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [title, subtitle, accent, type]);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return texture;
}

function OrbitalEcosystem({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const { map: coreMap, bumpMap: coreBump } = useCoreSurfaceTextures();
  const [dashboardTex, mobileTex, logoTex] = useTexture([
    "/dashboard_ui.png",
    "/mobile_ui.png",
    "/brandyatra-logo.png",
  ]);

  useMemo(() => {
    dashboardTex.colorSpace = THREE.SRGBColorSpace;
    mobileTex.colorSpace = THREE.SRGBColorSpace;
    logoTex.colorSpace = THREE.SRGBColorSpace;
  }, [dashboardTex, mobileTex, logoTex]);

  const seoTex = useCardCanvasTexture("SEO & AEO", "Search Discoverability", "#22d3ee", "seo");
  const aiTex = useCardCanvasTexture("AUTOMATION", "Connected Workflows", "#8b7cff", "ai");

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.14;
      const targetY = state.pointer.x * 0.22 + t * 0.1;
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
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.18;
    }
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.14;
    if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.11;
  });

  return (
    <group ref={groupRef}>
      {/* Central Textured Core Sphere + Brand Emblem Badge */}
      <Float
        speed={reducedMotion ? 0 : 1.1}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.25}
      >
        <group>
          <mesh ref={coreRef}>
            <sphereGeometry args={[0.92, 48, 48]} />
            <meshStandardMaterial
              map={coreMap}
              bumpMap={coreBump}
              bumpScale={0.035}
              metalness={0.78}
              roughness={0.28}
              emissive="#1e1b4b"
              emissiveIntensity={0.45}
            />
          </mesh>

          {/* Subtle Outer Wireframe Meridian Cage */}
          <mesh scale={1.12}>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.24} />
          </mesh>

          {/* Front Brandयात्रा Medallion Crest */}
          <mesh position={[0, 0, 1.02]}>
            <circleGeometry args={[0.32, 32]} />
            <meshStandardMaterial
              map={logoTex}
              transparent
              roughness={0.2}
              metalness={0.1}
            />
          </mesh>
        </group>
      </Float>

      {/* Orbital Precision Rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.5, 0.22, 0.25]}>
        <torusGeometry args={[1.68, 0.014, 16, 140]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={0.45}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.72}
        />
      </mesh>

      <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.45, 0.2]}>
        <torusGeometry args={[2.02, 0.011, 14, 140]} />
        <meshStandardMaterial
          color="#8b7cff"
          emissive="#7c6cff"
          emissiveIntensity={0.4}
          metalness={0.85}
          roughness={0.22}
          transparent
          opacity={0.58}
        />
      </mesh>

      {/* Satellite 1: Textured Website Screen Card (Dashboard UI) */}
      <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={reducedMotion ? 0 : 0.28}>
        <group position={[1.75, 0.58, 0.28]} rotation={[0.08, -0.35, 0.04]}>
          <mesh>
            <boxGeometry args={[1.08, 0.68, 0.04]} />
            <meshStandardMaterial color="#181b33" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.023]}>
            <planeGeometry args={[1.0, 0.6]} />
            <meshStandardMaterial
              map={dashboardTex}
              roughness={0.22}
              emissive="#ffffff"
              emissiveMap={dashboardTex}
              emissiveIntensity={0.14}
            />
          </mesh>
        </group>
      </Float>

      {/* Satellite 2: Textured Mobile Experience Card (Mobile UI) */}
      <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={reducedMotion ? 0 : 0.3}>
        <group position={[-1.65, -0.48, 0.42]} rotation={[-0.05, 0.36, -0.06]}>
          <mesh>
            <boxGeometry args={[0.52, 0.96, 0.04]} />
            <meshStandardMaterial color="#14182e" metalness={0.88} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0, 0.023]}>
            <planeGeometry args={[0.46, 0.9]} />
            <meshStandardMaterial
              map={mobileTex}
              roughness={0.2}
              emissive="#ffffff"
              emissiveMap={mobileTex}
              emissiveIntensity={0.16}
            />
          </mesh>
        </group>
      </Float>

      {/* Satellite 3: Textured SEO & Search Module */}
      <Float speed={reducedMotion ? 0 : 1.3} floatIntensity={reducedMotion ? 0 : 0.26}>
        <group position={[-1.12, 1.25, -0.25]} rotation={[0.12, 0.28, -0.05]}>
          <mesh>
            <boxGeometry args={[0.96, 0.6, 0.04]} />
            <meshStandardMaterial color="#10172e" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.023]}>
            <planeGeometry args={[0.9, 0.54]} />
            <meshStandardMaterial
              map={seoTex}
              roughness={0.22}
              emissive="#22d3ee"
              emissiveMap={seoTex}
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>
      </Float>

      {/* Satellite 4: Textured AI Workflow Module */}
      <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={reducedMotion ? 0 : 0.25}>
        <group position={[1.15, -1.12, -0.15]} rotation={[-0.1, -0.28, 0.06]}>
          <mesh>
            <boxGeometry args={[0.96, 0.6, 0.04]} />
            <meshStandardMaterial color="#131632" metalness={0.8} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.023]}>
            <planeGeometry args={[0.9, 0.54]} />
            <meshStandardMaterial
              map={aiTex}
              roughness={0.22}
              emissive="#8b7cff"
              emissiveMap={aiTex}
              emissiveIntensity={0.22}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

const StaticWebGLFallback = () => (
  <div className="relative h-full w-full flex items-center justify-center p-6">
    <div className="relative w-full max-w-sm rounded-2xl border border-primary/30 bg-card/90 p-4 shadow-xl space-y-3">
      <img
        src="/dashboard_ui.png"
        alt="Brand Yatra Digital Architecture"
        className="w-full h-40 object-cover rounded-xl border border-border"
      />
      <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
        <span>Web · Search · Brand · Automation</span>
        <span className="text-secondary">Interactive Core</span>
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
      className="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Brand Yatra textured growth ecosystem"
    >
      {isInView ? (
        <StudioCanvasWrapper fallback={<StaticWebGLFallback />}>
          <Canvas
            camera={{ position: [0, 0.1, isMobile ? 6.1 : 5.35], fov: 40 }}
            dpr={isMobile ? [1, 1.25] : [1, 1.75]}
            gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
            style={{ background: "transparent" }}
          >
            <ambientLight intensity={0.75} />
            <directionalLight position={[5, 6, 6]} intensity={1.6} color="#ffffff" />
            <pointLight position={[4, 4, 5]} intensity={18} color="#8b7cff" />
            <pointLight position={[-4, -3, 3]} intensity={14} color="#38bdf8" />

            <Environment resolution={128} frames={1}>
              <Lightformer
                form="rect"
                intensity={2.4}
                color="#a78bfa"
                position={[4, 3, 4]}
                scale={[6, 3, 1]}
              />
              <Lightformer
                form="rect"
                intensity={2.0}
                color="#38bdf8"
                position={[-4, -2, 3]}
                scale={[5, 2.5, 1]}
              />
              <Lightformer
                form="circle"
                intensity={1.6}
                color="#ffffff"
                position={[0, 5, 0]}
                scale={[4, 4, 1]}
              />
            </Environment>

            <Suspense fallback={null}>
              {!reducedMotion && (
                <Sparkles
                  count={isMobile ? 18 : 42}
                  scale={5.4}
                  size={isMobile ? 1.3 : 1.7}
                  speed={0.25}
                  opacity={0.4}
                  color="#7dd3fc"
                />
              )}
              <OrbitalEcosystem reducedMotion={reducedMotion} />
            </Suspense>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate={!reducedMotion}
              autoRotateSpeed={0.3}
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
