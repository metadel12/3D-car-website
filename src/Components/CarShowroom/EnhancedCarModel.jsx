import React, { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF, Text } from '@react-three/drei';
import * as THREE from 'three';

const EnhancedCarModel = ({ car, selectedColor, onColorChange }) => {
  const { scene, nodes, materials } = useGLTF(car.model3d.gltfUrl || '/models/default-car.glb');
  const meshRef = useRef();
  const [hoveredPart, setHoveredPart] = useState(null);
  
  // Animation and interactions
  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.02;
    }
  });

  const handlePartClick = (partName) => {
    // Handle part interactions (open doors, etc.)
    console.log(`Clicked on: ${partName}`);
  };

  return (
    <group ref={meshRef} scale={car.model3d.scale || 1}>
      <primitive 
        object={scene} 
        onClick={(e) => {
          e.stopPropagation();
          handlePartClick(e.object.name);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPart(e.object.name);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHoveredPart(null);
        }}
      />
      
      {/* Interactive labels for car parts */}
      {hoveredPart && (
        <Text
          position={[0, 3, 0]}
          color="white"
          fontSize={0.3}
          anchorX="center"
          anchorY="middle"
        >
          {hoveredPart}
        </Text>
      )}
    </group>
  );
};

const CarShowroom = ({ car, controlsEnabled = true }) => {
  const [currentView, setCurrentView] = useState('exterior');
  const [isRotating, setIsRotating] = useState(true);
  
  const views = {
    exterior: { position: [5, 2, 5], target: [0, 0, 0] },
    interior: { position: [0, 1, 2], target: [0, 1, 0] },
    engine: { position: [3, 1.5, 0], target: [0, 1, 0] }
  };

  return (
    <div className="car-showroom-container">
      <Canvas shadows camera={{ position: views[currentView].position, fov: 50 }}>
        <color attach="background" args={['#1a1a2e']} />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Environment preset="city" />
        
        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#16213e" roughness={0.8} />
        </mesh>
        
        {/* Car Model */}
        <EnhancedCarModel car={car} />
        
        {/* Controls */}
        {controlsEnabled && (
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            autoRotate={isRotating}
            autoRotateSpeed={1}
            target={views[currentView].target}
          />
        )}
      </Canvas>
      
      {/* Controls UI */}
      <div className="showroom-controls">
        <div className="view-controls">
          {Object.keys(views).map(view => (
            <button
              key={view}
              className={`view-btn ${currentView === view ? 'active' : ''}`}
              onClick={() => setCurrentView(view)}
            >
              {view.charAt(0).toUpperCase() + view.slice(1)}
            </button>
          ))}
        </div>
        
        <div className="animation-controls">
          <button 
            className={`control-btn ${isRotating ? 'active' : ''}`}
            onClick={() => setIsRotating(!isRotating)}
          >
            {isRotating ? 'Pause Rotation' : 'Auto Rotate'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarShowroom;