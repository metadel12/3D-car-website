import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import './App.css';

// Simple 3D Car component
const CarModel = () => {
  return (
    <group>
      {/* Car body */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[2, 0.5, 4]} />
        <meshStandardMaterial color="#e63946" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Windows */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[1.8, 0.3, 1.8]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </mesh>
      
      {/* Wheels */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 1.2, 0.2, -1.2]} castShadow>
            <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
            <meshStandardMaterial color="#333" />
          </mesh>
          <mesh position={[side * 1.2, 0.2, 1.2]} castShadow>
            <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
            <meshStandardMaterial color="#333" />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// Car showroom component
const CarShowroom = () => {
  return (
    <div className="showroom-container">
      <Canvas shadows camera={{ position: [5, 2, 5], fov: 50 }}>
        <color attach="background" args={['#1a1a2e']} />
        
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
        />
        
        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#16213e" />
        </mesh>
        
        <CarModel />
        
        <OrbitControls 
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          autoRotate={true}
          autoRotateSpeed={1}
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

function App() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch cars from backend API
    fetch('http://localhost:5000/api/cars')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        if (data.success) {
          setCars(data.cars);
        } else {
          console.error('API returned error:', data.message);
        }
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading cars:', error);
        setLoading(false);
        // Fallback data if API is not available
        setCars([
          {
            id: 1,
            name: "Sports Coupe 2024",
            brand: "LuxAuto",
            year: 2024,
            price: 85000,
            description: "High-performance sports car (Demo data)",
            specifications: {
              engine: "V8 Twin-Turbo",
              horsepower: 650,
              acceleration: "0-60 mph in 3.2s"
            },
            colors: [{ name: "Red", hexCode: "#e63946" }]
          }
        ]);
      });
  }, []);

  return (
    <div className="App">
      <header className="app-header">
        <h1>🚗 3D Car Showroom</h1>
        <p>Experience cars in immersive 3D</p>
        <p className="backend-status">
          Backend: {loading ? 'Connecting...' : 'Connected'}
        </p>
      </header>

      <div className="content">
        <div className="showroom-section">
          <CarShowroom />
        </div>
        
        <div className="cars-list">
          <h2>Available Cars ({cars.length})</h2>
          {loading ? (
            <div className="loading">Loading cars from backend...</div>
          ) : (
            <div className="cars-grid">
              {cars.map(car => (
                <div key={car.id} className="car-card">
                  <h3>{car.name}</h3>
                  <p className="car-info">{car.brand} • {car.year}</p>
                  <p className="price">${car.price?.toLocaleString() || '0'}</p>
                  <p className="description">{car.description}</p>
                  
                  {car.specifications && (
                    <div className="specs">
                      <span>{car.specifications.engine}</span>
                      <span>{car.specifications.horsepower} HP</span>
                      <span>{car.specifications.acceleration}</span>
                    </div>
                  )}
                  
                  {car.colors && (
                    <div className="colors">
                      {car.colors.map((color, index) => (
                        <span 
                          key={index}
                          className="color-swatch"
                          style={{ backgroundColor: color.hexCode }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
