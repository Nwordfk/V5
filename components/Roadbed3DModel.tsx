
import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface Roadbed3DModelProps {
  diseaseState: 'before' | 'after';
  activeDisease: string | null;
}

const RoadbedMesh: React.FC<{ position: [number, number, number], color: string, label?: string }> = ({ position, color, label }) => {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.scale.x = THREE.MathUtils.lerp(mesh.current.scale.x, hovered ? 1.05 : 1, 0.1);
      mesh.current.scale.y = THREE.MathUtils.lerp(mesh.current.scale.y, hovered ? 1.05 : 1, 0.1);
      mesh.current.scale.z = THREE.MathUtils.lerp(mesh.current.scale.z, hovered ? 1.05 : 1, 0.1);
    }
  });

  return (
    <group position={new THREE.Vector3(...position)}>
      <mesh
        ref={mesh}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        <boxGeometry args={[2, 0.5, 4]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
      </mesh>
      {label && (
        <Text
          position={[0, 0.5, 0]}
          fontSize={0.2}
          color="black"
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
      )}
    </group>
  );
};

const SlopeMesh: React.FC<{ position: [number, number, number], rotation: [number, number, number], color: string, label?: string }> = ({ position, rotation, color, label }) => {
    return (
        <group position={new THREE.Vector3(...position)} rotation={new THREE.Euler(...rotation)}>
            <mesh>
                <boxGeometry args={[3, 0.2, 4]} />
                <meshStandardMaterial color={color} roughness={0.8} />
            </mesh>
             {label && (
                <Text
                  position={[0, 0.2, 0]}
                  rotation={[-Math.PI / 2, 0, 0]}
                  fontSize={0.2}
                  color="white"
                  anchorX="center"
                  anchorY="middle"
                >
                  {label}
                </Text>
              )}
        </group>
    )
}


const Roadbed3DModel: React.FC<Roadbed3DModelProps> = ({ diseaseState, activeDisease }) => {
  // Colors based on state
  const baseColor = '#e5e7eb'; // Gray-200
  const healthyColor = '#10b981'; // Emerald-500
  const damagedColor = '#ef4444'; // Red-500
  const warningColor = '#f59e0b'; // Amber-500

  const getColor = (part: string) => {
    if (diseaseState === 'after') return healthyColor;
    if (activeDisease && activeDisease.startsWith(part)) return damagedColor;
    return baseColor;
  };

  return (
    <div className="w-full h-[400px] bg-gradient-to-b from-blue-50 to-white rounded-xl overflow-hidden shadow-inner border border-gray-200">
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <group position={[0, -1, 0]}>
            {/* Road Surface (Top) */}
            <mesh position={[0, 1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[4, 10]} />
                <meshStandardMaterial color="#374151" roughness={0.8} />
            </mesh>
             <Text position={[0, 1.1, 4]} rotation={[-Math.PI/2, 0, 0]} fontSize={0.3} color="white">
                Road Surface
            </Text>

            {/* Shoulder (Left) */}
            <RoadbedMesh 
                position={[-2.5, 0.75, 0]} 
                color={getColor('shoulder')} 
                label="路肩 (Shoulder)"
            />

            {/* Embankment (Center Body) */}
             <mesh position={[0, 0, 0]}>
                <boxGeometry args={[4, 1.5, 10]} />
                <meshStandardMaterial color={getColor('embankment')} opacity={0.8} transparent />
            </mesh>
            <Text position={[0, 0, 5.1]} fontSize={0.3} color="black">
                路堤 (Embankment)
            </Text>

            {/* Slope (Right) */}
            <SlopeMesh 
                position={[3.5, 0, 0]} 
                rotation={[0, 0, -Math.PI / 4]} 
                color={getColor('slope')}
                label="边坡 (Slope)"
            />
            
             {/* Retaining Wall (Bottom Right) */}
             <mesh position={[4.5, -1, 0]}>
                <boxGeometry args={[1, 2, 10]} />
                <meshStandardMaterial color={getColor('protection')} />
            </mesh>
             <Text position={[5.1, -1, 0]} rotation={[0, Math.PI / 2, 0]} fontSize={0.3} color="black">
                支挡结构 (Retaining Wall)
            </Text>

            {/* Drainage (Side Ditch) */}
             <mesh position={[5.5, -1.8, 0]}>
                <cylinderGeometry args={[0.5, 0.5, 10, 16]} rotation={[Math.PI / 2, 0, 0]} />
                 <meshStandardMaterial color={getColor('drainage')} />
            </mesh>
             <Text position={[6.2, -1.8, 0]} fontSize={0.3} color="black">
                排水 (Drainage)
            </Text>

        </group>

        <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
        <Environment preset="city" />
      </Canvas>
      
      <div className="absolute bottom-4 right-4 bg-white/90 p-2 rounded shadow text-xs">
        <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span>健康/修复后 (Healthy/Repaired)</span>
        </div>
        <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span>病害 (Damaged)</span>
        </div>
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-200"></div>
            <span>正常 (Normal)</span>
        </div>
      </div>
    </div>
  );
};

export default Roadbed3DModel;
