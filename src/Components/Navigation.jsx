// src/components/Navigation.jsx
import React from 'react';
import { Car, Menu, X } from 'lucide-react';

const Navigation = ({ cars, selectedCar, onCarSelect, onPanelToggle }) => {
  return (
    <nav className="navigation">
      <div className="nav-brand">
        <Car className="logo-icon" />
        <span>3D Auto Gallery</span>
      </div>
      
      <div className="nav-controls">
        <div className="car-selector">
          {cars.map((car) => (
            <button
              key={car.id}
              className={`car-option ${selectedCar === car.id ? 'active' : ''}`}
              onClick={() => onCarSelect(car.id)}
            >
              {car.name}
            </button>
          ))}
        </div>
        
        <button className="info-toggle" onClick={onPanelToggle}>
          <Menu className="icon" />
        </button>
      </div>
    </nav>
  );
};

export default Navigation;