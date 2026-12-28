import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function FloatingObject() {
  const objectRef = useRef();

  useFrame((state, delta) => {
    if (!objectRef.current) return;

    objectRef.current.rotation.x += delta * 0.12;
    objectRef.current.rotation.y += delta * 0.18;

    objectRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.6) * 0.18;
  });

  return (
    <mesh ref={objectRef}>
      <icosahedronGeometry args={[1.1, 1]} />

      <meshStandardMaterial
        color="#64748b"
        roughness={0.65}
        metalness={0.25}
        wireframe={false}
      />
    </mesh>
  );
}

function FloatingShape() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={1.2} />

      <directionalLight position={[3, 4, 5]} intensity={1.5} />

      <pointLight position={[-3, -2, 2]} intensity={0.8} color="#64748b" />

      <FloatingObject />
    </Canvas>
  );
}

export default FloatingShape;
