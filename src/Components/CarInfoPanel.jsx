// src/components/CarInfoPanel.jsx
import React from 'react';
import { X, Gauge, Zap, Clock, TrendingUp } from 'lucide-react';

const CarInfoPanel = ({ car, isOpen, onClose }) => {
  if (!car) return null;

  return (
    <div className={`info-panel ${isOpen ? 'open' : ''}`}>
      <div className="panel-header">
        <h2>{car.name}</h2>
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>
      </div>
      
      <div className="panel-content">
        <p className="car-description">{car.description}</p>
        
        <div className="price-section">
          <span className="price">{car.price}</span>
          <button className="cta-button">Schedule Test Drive</button>
        </div>
        
        <div className="specs-section">
          <h3>Specifications</h3>
          <div className="specs-grid">
            <div className="spec-item">
              <Gauge className="spec-icon" />
              <div>
                <span className="spec-label">Engine</span>
                <span className="spec-value">{car.specs.engine}</span>
              </div>
            </div>
            
            <div className="spec-item">
              <Zap className="spec-icon" />
              <div>
                <span className="spec-label">Horsepower</span>
                <span className="spec-value">{car.specs.horsepower}</span>
              </div>
            </div>
            
            <div className="spec-item">
              <Clock className="spec-icon" />
              <div>
                <span className="spec-label">Acceleration</span>
                <span className="spec-value">{car.specs.acceleration}</span>
              </div>
            </div>
            
            <div className="spec-item">
              <TrendingUp className="spec-icon" />
              <div>
                <span className="spec-label">Top Speed</span>
                <span className="spec-value">{car.specs.topSpeed}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="features-section">
          <h3>Key Features</h3>
          <ul>
            <li>Advanced driver assistance systems</li>
            <li>Premium sound system</li>
            <li>Leather interior with heated seats</li>
            <li>Smart connectivity with navigation</li>
            <li>Panoramic sunroof</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CarInfoPanel;