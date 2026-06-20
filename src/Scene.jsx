import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

/* ---- Particle field that drifts and reacts to pointer ---- */
function ParticleField({ count = 1400 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.04;
    ref.current.rotation.x += delta * 0.015;
    const { x, y } = state.pointer;
    ref.current.rotation.y += x * delta * 0.15;
    ref.current.rotation.x += y * delta * 0.1;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#8b5cf6"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        opacity={0.85}
      />
    </Points>
  );
}

/* ---- The morphing crystalline core ---- */
function Core() {
  const mesh = useRef();
  const inner = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.x = t * 0.12;
      mesh.current.rotation.y = t * 0.18;
      // ease toward pointer
      mesh.current.rotation.y += state.pointer.x * 0.4;
      mesh.current.rotation.x += state.pointer.y * 0.25;
    }
    if (inner.current) {
      inner.current.rotation.x = -t * 0.2;
      inner.current.rotation.z = t * 0.15;
    }
  });

  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.9}>
        <Icosahedron ref={mesh} args={[1.55, 6]}>
          <MeshDistortMaterial
            color="#3ee9d1"
            emissive="#8b5cf6"
            emissiveIntensity={0.35}
            roughness={0.15}
            metalness={0.85}
            distort={0.38}
            speed={1.6}
            transparent
            opacity={0.92}
          />
        </Icosahedron>
        {/* inner wireframe shard */}
        <Icosahedron ref={inner} args={[1.0, 1]}>
          <meshBasicMaterial color="#ec4899" wireframe transparent opacity={0.25} />
        </Icosahedron>
      </Float>
    </group>
  );
}

function Rig() {
  useFrame((state) => {
    state.camera.position.x += (state.pointer.x * 0.5 - state.camera.position.x) * 0.03;
    state.camera.position.y += (state.pointer.y * 0.5 - state.camera.position.y) * 0.03;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={2.2} color="#3ee9d1" />
        <pointLight position={[-5, -3, 2]} intensity={1.8} color="#ec4899" />
        <pointLight position={[0, 3, -5]} intensity={1.4} color="#8b5cf6" />
        <Core />
        <ParticleField />
        <Rig />
      </Suspense>
    </Canvas>
  );
}
