import { useRef } from "react";
import { Float, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

const symbols = [
  {
    text: "JAVA",
    position: [-0.35, 1.8, 0.5],
    size: 0.3,
    color: "#dbeafe",
  },
  {
    text: "REACT",
    position: [1.15, 1.55, 0.2],
    size: 0.27,
    color: "#bae6fd",
  },
  {
    text: "SPRING",
    position: [-0.35, -1.7, 0.5],
    size: 0.27,
    color: "#bbf7d0",
  },
  {
    text: "MYSQL",
    position: [1.15, -1.75, 0.5],
    size: 0.27,
    color: "#bfdbfe",
  },
  {
    text: "BOOT",
    position: [1.45, 0, 0.5],
    size: 0.25,
    color: "#bbf7d0",
  },
  {
    text: "</>",
    position: [0.35, 2.45, 0],
    size: 0.36,
    color: "#e2e8f0",
  },
  {
    text: "{ }",
    position: [0.35, -2.4, 0],
    size: 0.34,
    color: "#cbd5e1",
  },
];

function GlitchText({ symbol, index }) {
  const mainRef = useRef();
  const cyanRef = useRef();
  const redRef = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Irregular glitch bursts for each label
    const wave = Math.sin(time * 4.2 + index * 3.1);
    const glitch = wave > 0.88;

    const flicker = 0.94 + Math.sin(time * 1.8 + index * 2) * 0.04;

    if (mainRef.current) {
      mainRef.current.material.opacity = glitch ? 0.72 : flicker;
    }

    if (cyanRef.current) {
      cyanRef.current.position.x = glitch ? 0.09 : 0.018;
      cyanRef.current.position.y = glitch ? 0.035 : 0;

      cyanRef.current.material.opacity = glitch ? 1 : 0.28;
    }

    if (redRef.current) {
      redRef.current.position.x = glitch ? -0.09 : -0.018;
      redRef.current.position.y = glitch ? -0.035 : 0;

      redRef.current.material.opacity = glitch ? 0.95 : 0.25;
    }
  });

  return (
    <group position={symbol.position}>
      {/* Cyan glitch layer */}
      <Text
        ref={cyanRef}
        position={[0.018, 0, -0.025]}
        fontSize={symbol.size}
        color="#00e5ff"
        anchorX="center"
        anchorY="middle"
        fillOpacity={0.28}
        depthWrite={false}
        toneMapped={false}
      >
        {symbol.text}
      </Text>

      {/* Red glitch layer */}
      <Text
        ref={redRef}
        position={[-0.018, 0, -0.02]}
        fontSize={symbol.size}
        color="#ff426b"
        anchorX="center"
        anchorY="middle"
        fillOpacity={0.25}
        depthWrite={false}
        toneMapped={false}
      >
        {symbol.text}
      </Text>

      {/* Main readable text */}
      <Text
        ref={mainRef}
        fontSize={symbol.size}
        color={symbol.color}
        anchorX="center"
        anchorY="middle"
        fillOpacity={1}
        outlineWidth={0.001}
        outlineColor="#ffffff"
        depthOffset={-2}
        toneMapped={false}
      >
        {symbol.text}
      </Text>
    </group>
  );
}

function CodeSymbols() {
  return (
    <>
      {symbols.map((symbol, index) => (
        <Float
          key={symbol.text}
          speed={0.35 + index * 0.06}
          rotationIntensity={0.025}
          floatIntensity={0.12}
          floatingRange={[-0.05, 0.05]}
        >
          <GlitchText symbol={symbol} index={index} />
        </Float>
      ))}
    </>
  );
}

export default CodeSymbols;
