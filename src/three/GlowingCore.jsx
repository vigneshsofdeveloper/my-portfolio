
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function GlowingCore() {
  const coreRef = useRef();
  const wireRef = useRef();
  const innerRef = useRef();
  const ringRef = useRef();
  const secondRingRef = useRef();

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.10;
      coreRef.current.rotation.x += delta * 0.04;
    }

    if (wireRef.current) {
      wireRef.current.rotation.x += delta * 0.06;
      wireRef.current.rotation.y -= delta * 0.08;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.10;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.07;
    }

    if (secondRingRef.current) {
      secondRingRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group position={[0, 0, -1]}>
      {/* Outer wireframe structure */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshBasicMaterial
          color="#8190a3"
          wireframe
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </mesh>

      {/* Main central structure */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshStandardMaterial
          color="#718096"
          roughness={0.9}
          metalness={0.15}
          transparent
          opacity={0.28}
          wireframe
          depthWrite={false}
        />
      </mesh>

      {/* Small inner solid sphere */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[0.27, 24, 24]} />
        <meshStandardMaterial
          color="#718096"
          roughness={1}
          metalness={0}
        />
      </mesh>

      {/* Main orbital ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.5, 0.3, 0]}>
        <torusGeometry args={[1.35, 0.006, 8, 100]} />
        <meshBasicMaterial
          color="#8290a1"
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Secondary orbital ring */}
      <mesh ref={secondRingRef} rotation={[0.8, 0.4, 0.7]}>
        <torusGeometry args={[1.18, 0.005, 8, 100]} />
        <meshBasicMaterial
          color="#718096"
          transparent
          opacity={0.25}
        />
      </mesh>
    </group>
  );
}

export default GlowingCore;
