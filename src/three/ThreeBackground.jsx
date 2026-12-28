
import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

import "./ThreeBackground.css";

import CodeSymbols from "./CodeSymbols";
import OrbitRing from "./OrbitRing";
import GlowingCore from "./GlowingCore";
import NetworkNodes from "./NetworkNodes";

/* =================================
   RESPONSIVE 3D SCENE
================================= */

function AdaptiveScene() {
  const groupRef = useRef();
  const basePosition = useRef(-0.5);
  const scrollTarget = useRef(0);

  const { size, camera } = useThree();

  useEffect(() => {
    const width = size.width;

    let scale = 0.82;
    let cameraZ = 7.5;
    let cameraFov = 48;
    let verticalPosition = -0.5;

    if (width <= 480) {
      scale = 0.48;
      cameraZ = 9.5;
      cameraFov = 55;
      verticalPosition = -0.3;
    } else if (width <= 768) {
      scale = 0.58;
      cameraZ = 9;
      cameraFov = 52;
      verticalPosition = -0.4;
    } else if (width <= 1024) {
      scale = 0.72;
      cameraZ = 8;
      cameraFov = 49;
      verticalPosition = -0.45;
    } else if (width >= 1440) {
      scale = 0.85;
      cameraZ = 7.5;
      cameraFov = 47;
      verticalPosition = -0.5;
    }

    basePosition.current = verticalPosition;

    if (groupRef.current) {
      groupRef.current.scale.setScalar(scale);

      groupRef.current.position.set(
        0,
        verticalPosition,
        0
      );
    }

    camera.position.set(0, 0, cameraZ);
    camera.fov = cameraFov;
    camera.updateProjectionMatrix();

    // Restore the correct scroll offset after resizing.
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const scrollProgress =
      maxScroll > 0 ? window.scrollY / maxScroll : 0;

    scrollTarget.current = scrollProgress * 0.75;
  }, [size.width, camera]);

  /* =================================
     SMOOTH SCROLL MOVEMENT
  ================================= */

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      const scrollProgress =
        maxScroll > 0 ? window.scrollY / maxScroll : 0;

      // Limit movement so the 3D scene stays visible.
      scrollTarget.current = scrollProgress * 0.75;
    };

    updateScroll();

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateScroll);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  /* =================================
     SMOOTH SCENE ANIMATION
  ================================= */

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const targetY =
      basePosition.current - scrollTarget.current;

    const smoothing = 1 - Math.exp(-2.5 * delta);

    groupRef.current.position.y +=
      (targetY - groupRef.current.position.y) * smoothing;
  });

  return (
    <group ref={groupRef}>
      <OrbitRing />

      <GlowingCore />

      <NetworkNodes />

      <SceneObjects />

      {/* Technology labels on desktop */}
      {size.width > 768 && <CodeSymbols />}
    </group>
  );
}

/* =================================
   FLOATING GEOMETRIC OBJECTS
================================= */

function SceneObjects() {
  const groupRef = useRef();

  const { size } = useThree();

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const isMobile = size.width <= 768;

    // Gentle continuous rotation.
    groupRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.18) * 0.035;

    // Disable pointer movement on mobile.
    const targetX = isMobile
      ? 0
      : state.pointer.y * 0.055;

    const targetZ = isMobile
      ? 0
      : state.pointer.x * 0.055;

    const smoothing = 1 - Math.exp(-2.5 * delta);

    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * smoothing;

    groupRef.current.rotation.z +=
      (targetZ - groupRef.current.rotation.z) * smoothing;
  });

  return (
    <group ref={groupRef}>
      {/* Left geometric object */}
      <mesh position={[-3.2, 1.2, -2]}>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshStandardMaterial
          color="#8293a8"
          wireframe
          transparent
          opacity={0.16}
          depthWrite={false}
        />
      </mesh>

      {/* Right floating sphere */}
      <mesh position={[3.2, -1.1, -2]}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial
          color="#71849b"
          wireframe
          transparent
          opacity={0.13}
          depthWrite={false}
        />
      </mesh>

      {/* Upper geometric object */}
      <mesh position={[1.2, 2.3, -3]}>
        <octahedronGeometry args={[0.32]} />
        <meshStandardMaterial
          color="#9aa9ba"
          wireframe
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>

      {/* Lower geometric object */}
      <mesh position={[-1.8, -2.1, -2]}>
        <dodecahedronGeometry args={[0.28]} />
        <meshStandardMaterial
          color="#64748b"
          wireframe
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* =================================
   RESPONSIVE STAR FIELD
================================= */

function ResponsiveStars() {
  const { size } = useThree();

  const starCount =
    size.width <= 480
      ? 20
      : size.width <= 768
      ? 35
      : size.width <= 1024
      ? 55
      : 80;

  return (
    <Stars
      radius={80}
      depth={50}
      count={starCount}
      factor={1.1}
      saturation={0}
      fade
      speed={0.12}
    />
  );
}

/* =================================
   MAIN THREE.JS BACKGROUND
================================= */

function ThreeBackground() {
  return (
    <div className="three-background">
      <Canvas
        camera={{
          position: [0, 0, 7.5],
          fov: 48,
        }}
        dpr={[1, 1.25]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        performance={{
          min: 0.5,
        }}
      >
        <ambientLight intensity={0.65} />

        <directionalLight
          position={[3, 4, 5]}
          intensity={0.45}
        />

        <pointLight
          position={[0, 0, 2]}
          intensity={0.25}
          color="#94a3b8"
        />

        <ResponsiveStars />

        <AdaptiveScene />
      </Canvas>
    </div>
  );
}

export default ThreeBackground;
