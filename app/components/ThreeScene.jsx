"use client";
import React, { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Camera controller component inside Canvas
function CameraRig({ activeSection }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 1.5, 6));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    switch (activeSection) {
      case "hero":
        targetPos.current.set(0, 0.8, 5.5);
        targetLookAt.current.set(0, 0, 0);
        break;
      case "memories":
        targetPos.current.set(-1.6, 1.2, 4.2);
        targetLookAt.current.set(0, 0.4, 0);
        break;
      case "wishes":
        targetPos.current.set(1.6, 2.0, 4.2);
        targetLookAt.current.set(0, 0.8, 0);
        break;
      case "letter":
        targetPos.current.set(0, -0.6, 3.8);
        targetLookAt.current.set(0, -0.2, 0);
        break;
      case "gifts":
        targetPos.current.set(-1.8, 0.1, 4.0);
        targetLookAt.current.set(0, 0.2, 0);
        break;
      case "celebration":
        targetPos.current.set(0, 2.5, 6.0);
        targetLookAt.current.set(0, 0.4, 0);
        break;
      default:
        break;
    }

    // Smoothly lerp camera position and look at target
    camera.position.lerp(targetPos.current, 0.05);
    camera.lookAt(targetLookAt.current);
  });

  return null;
}

// Interactive 3D Cake component
function Cake() {
  const cakeRef = useRef();
  const flameRefs = useRef([]);

  useFrame((state) => {
    if (cakeRef.current) {
      cakeRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
    flameRefs.current.forEach((flame, idx) => {
      if (flame) {
        const scaleVal = 1 + Math.sin(state.clock.getElapsedTime() * 12 + idx) * 0.08;
        flame.scale.set(scaleVal, scaleVal * 1.2, scaleVal);
      }
    });
  });

  return (
    <group ref={cakeRef} position={[0, -0.6, 0]}>
      {/* Bottom Layer */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.8, 32]} />
        <meshStandardMaterial color="#f4b8cd" roughness={0.3} />
      </mesh>
      {/* Bottom Layer Frosting Accent */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[1.52, 1.52, 0.1, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} />
      </mesh>

      {/* Top Layer */}
      <mesh position={[0, 0.8, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1, 1, 0.8, 32]} />
        <meshStandardMaterial color="#ff6541" roughness={0.3} />
      </mesh>
      {/* Top Layer Frosting Accent */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.1, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} />
      </mesh>

      {/* Candles */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i * Math.PI * 2) / 5;
        const radius = 0.6;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        return (
          <group key={i} position={[x, 1.5, z]}>
            <mesh>
              <cylinderGeometry args={[0.04, 0.04, 0.5, 8]} />
              <meshStandardMaterial color={i % 2 === 0 ? "#fff460" : "#9ef3f3"} />
            </mesh>
            <mesh 
              ref={(el) => (flameRefs.current[i] = el)} 
              position={[0, 0.3, 0]}
            >
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshBasicMaterial color="#ff9900" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// 3D Floating Balloons
function Balloons() {
  const balloonsRef = useRef();

  useFrame((state) => {
    if (balloonsRef.current) {
      balloonsRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.5) * 0.15;
      balloonsRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  const colors = ["#ff6541", "#f4b8cd", "#9ef3f3", "#fff460"];

  return (
    <group ref={balloonsRef} position={[0, 1.5, 0]}>
      {colors.map((c, i) => {
        const angle = (i * Math.PI * 2) / 4;
        const radius = 1.2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(i) * 0.4;

        return (
          <group key={i} position={[x, y, z]}>
            <mesh castShadow>
              <sphereGeometry args={[0.3, 16, 16]} />
              <meshStandardMaterial color={c} roughness={0.1} metalness={0.1} />
            </mesh>
            <mesh position={[0, -0.6, 0]}>
              <cylinderGeometry args={[0.005, 0.005, 0.6, 8]} />
              <meshBasicMaterial color="#ffffff" opacity={0.3} transparent />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// 3D Falling Confetti
function FallingParticles() {
  const particleCount = 40;
  const positions = useRef(
    Array.from({ length: particleCount }, () => ({
      x: (Math.random() - 0.5) * 6,
      y: Math.random() * 5 + 2,
      z: (Math.random() - 0.5) * 6,
      speed: Math.random() * 0.02 + 0.01,
      rotSpeed: Math.random() * 0.02,
      color: ["#ff6541", "#f4b8cd", "#9ef3f3", "#fff460"][Math.floor(Math.random() * 4)],
    }))
  );

  const meshRefs = useRef([]);

  useFrame(() => {
    positions.current.forEach((p, i) => {
      const mesh = meshRefs.current[i];
      if (mesh) {
        p.y -= p.speed;
        mesh.rotation.x += p.rotSpeed;
        mesh.rotation.y += p.rotSpeed;

        if (p.y < -3) {
          p.y = 4;
          p.x = (Math.random() - 0.5) * 6;
          p.z = (Math.random() - 0.5) * 6;
        }

        mesh.position.set(p.x, p.y, p.z);
      }
    });
  });

  return (
    <group>
      {positions.current.map((p, i) => (
        <mesh 
          key={i} 
          ref={(el) => (meshRefs.current[i] = el)}
        >
          <boxGeometry args={[0.08, 0.08, 0.01]} />
          <meshStandardMaterial color={p.color} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export default function ThreeScene({ activeSection }) {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none select-none">
      <Canvas
        shadows
        camera={{ position: [0, 1.5, 6], fov: 45 }}
        gl={{ antialias: true }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight
          position={[5, 10, 3]}
          intensity={2.0}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, -2, -3]} intensity={1.0} color="#9ef3f3" />

        <Cake />
        <Balloons />
        <FallingParticles />

        <CameraRig activeSection={activeSection} />
      </Canvas>
    </div>
  );
}
