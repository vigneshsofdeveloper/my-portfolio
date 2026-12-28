import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const nodes = [
  [-2.5, 1.2, -2],
  [-1, 2, -2],
  [1, 1.5, -2],
  [2.5, 0.8, -2],
  [-2, -1, -2],
  [0, -0.5, -2],
  [2, -1.5, -2],
  [-0.8, -2, -2],
  [1.5, 2.2, -2],
  [-2.8, -0.2, -2],
];

const connections = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [4, 5],
  [5, 6],
  [1, 5],
  [2, 5],
  [3, 6],
  [4, 7],
  [5, 7],
  [2, 8],
  [1, 8],
  [0, 9],
  [4, 9],
];

function ConnectionLines() {
  return (
    <group>
      {connections.map(([start, end], index) => {
        const points = [...nodes[start], ...nodes[end]];

        return (
          <line key={index}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[new Float32Array(points), 3]}
              />
            </bufferGeometry>

            <lineBasicMaterial
              color="#8190a3"
              transparent
              opacity={0.2}
              depthWrite={false}
            />
          </line>
        );
      })}
    </group>
  );
}

function NetworkNodes() {
  const groupRef = useRef();
  const nodeRefs = useRef([]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;

    // Smooth network rotation
    groupRef.current.rotation.y += delta * 0.01;

    groupRef.current.rotation.x = Math.sin(time * 0.15) * 0.015;

    // Gentle individual node pulsing
    nodeRefs.current.forEach((node, index) => {
      if (!node) return;

      const pulse = 1 + Math.sin(time * 1.5 + index * 1.2) * 0.12;

      node.scale.setScalar(pulse);
    });
  });

  return (
    <group ref={groupRef}>
      <ConnectionLines />

      {nodes.map((position, index) => (
        <mesh
          key={index}
          ref={(element) => {
            nodeRefs.current[index] = element;
          }}
          position={position}
        >
          <sphereGeometry args={[0.045, 16, 16]} />

          <meshBasicMaterial
            color="#a5b4c5"
            transparent
            opacity={0.65}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export default NetworkNodes;
