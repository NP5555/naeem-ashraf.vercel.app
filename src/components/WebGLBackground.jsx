import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { DoubleSide } from 'three';

const ParticleField = ({ count }) => {
  const pointsRef = useRef(null);
  const meshRef = useRef(null);
  const knotRef = useRef(null);

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 40;
      positions[i3 + 1] = (Math.random() - 0.5) * 26;
      positions[i3 + 2] = (Math.random() - 0.5) * 24 - 4;
      const brightness = 0.25 + Math.random() * 0.75;
      colors[i3] = brightness;
      colors[i3 + 1] = brightness;
      colors[i3 + 2] = brightness;
    }
    return { positions, colors };
  }, [count]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const { pointer } = state;
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.035 + pointer.x * 0.25;
      pointsRef.current.rotation.x = Math.sin(t * 0.08) * 0.12 - pointer.y * 0.18;
    }
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.16;
      meshRef.current.rotation.y += delta * 0.22;
      meshRef.current.position.y = Math.sin(t * 0.55) * 0.35 + 1.2;
    }
    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.12;
      knotRef.current.rotation.y = t * 0.18;
      knotRef.current.position.y = Math.cos(t * 0.45) * 0.5 - 1.6;
    }
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <mesh ref={meshRef} position={[4.5, 1.2, -3]}>
        <icosahedronGeometry args={[1.7, 0]} />
        <meshBasicMaterial
          color="#FAFAFA"
          wireframe
          transparent
          opacity={0.28}
          side={DoubleSide}
        />
      </mesh>

      <mesh ref={knotRef} position={[-5, -1.6, -5]}>
        <torusKnotGeometry args={[1.1, 0.3, 140, 16]} />
        <meshBasicMaterial color="#94A3B8" wireframe transparent opacity={0.16} />
      </mesh>
    </>
  );
};

// Loaded lazily so Three.js does not block the portfolio's first render.
const WebGLBackground = () => {
  const isSmallScreen = window.matchMedia('(max-width: 768px)').matches;

  return (
    <div className="webgl-bg" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        dpr={isSmallScreen ? [1, 1.25] : [1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <ParticleField count={isSmallScreen ? 900 : 1800} />
      </Canvas>
    </div>
  );
};

export default WebGLBackground;
