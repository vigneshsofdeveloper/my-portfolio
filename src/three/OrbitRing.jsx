import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function OrbitRing() {
  const mainRingRef = useRef();
  const secondRingRef = useRef();
  const thirdRingRef = useRef();
  const outerRingRef = useRef();

  useFrame((state, delta) => {
    if (mainRingRef.current) {
      mainRingRef.current.rotation.z += delta * 0.025;
      mainRingRef.current.rotation.x += delta * 0.01;
    }

    if (secondRingRef.current) {
      secondRingRef.current.rotation.z -= delta * 0.018;
      secondRingRef.current.rotation.y += delta * 0.012;
    }

    if (thirdRingRef.current) {
      thirdRingRef.current.rotation.x += delta * 0.015;
      thirdRingRef.current.rotation.y -= delta * 0.01;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.009;
      outerRingRef.current.rotation.y -= delta * 0.008;
    }
  });

  return (
    <group position={[0, 0, -1.5]}>
      {/* Main orbital ring */}
      <mesh ref={mainRingRef} rotation={[0.8, 0.2, 0]}>
        <torusGeometry args={[2.2, 0.009, 8, 140]} />
        <meshBasicMaterial
          color="#94a3b8"
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </mesh>

      {/* Secondary orbital ring */}
      <mesh ref={secondRingRef} rotation={[1.1, 0.6, 0.4]}>
        <torusGeometry args={[1.9, 0.007, 8, 120]} />
        <meshBasicMaterial
          color="#8191a5"
          transparent
          opacity={0.25}
          depthWrite={false}
        />
      </mesh>

      {/* Inner orbital ring */}
      <mesh ref={thirdRingRef} rotation={[0.3, 1.2, 0.2]}>
        <torusGeometry args={[1.55, 0.006, 8, 110]} />
        <meshBasicMaterial
          color="#aab6c5"
          transparent
          opacity={0.21}
          depthWrite={false}
        />
      </mesh>

      {/* Outer orbital ring */}
      <mesh ref={outerRingRef} rotation={[1.4, 0.3, 0.8]}>
        <torusGeometry args={[2.45, 0.005, 8, 140]} />
        <meshBasicMaterial
          color="#64748b"
          transparent
          opacity={0.17}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default OrbitRing;
