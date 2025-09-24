import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCar, clearCurrentCar } from '../../store/slices/carSlice';
import CarShowroom from '../../components/CarShowroom/CarShowroom';
import CarSpecifications from '../../components/CarSpecifications/CarSpecifications';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import { ArrowLeft, Heart, Share2, Phone } from 'lucide-react';

const CarDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentCar, loading, error } = useSelector(state => state.cars);
  const [selectedColor, setSelectedColor] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    dispatch(fetchCar(id));
    return () => dispatch(clearCurrentCar());
  }, [dispatch, id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <div>Error: {error}</div>;
  if (!currentCar) return <div>Car not found</div>;

  return (
    <div className="car-detail-page">
      {/* Header */}
      <div className="car-detail-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          <ArrowLeft size={20} />
          Back to Catalog
        </button>
        
        <div className="header-actions">
          <button className="icon-btn">
            <Heart size={20} />
          </button>
          <button className="icon-btn">
            <Share2 size={20} />
          </button>
        </div>
      </div>

      <div className="car-detail-content">
        {/* 3D Showroom */}
        <div className="showroom-section">
          <CarShowroom car={currentCar} selectedColor={selectedColor} />
        </div>

        {/* Car Information */}
        <div className="info-section">
          <div className="car-basic-info">
            <h1>{currentCar.name}</h1>
            <p className="car-model">{currentCar.brand} • {currentCar.model} • {currentCar.year}</p>
            <p className="car-price">${currentCar.price.toLocaleString()}</p>
            
            {/* Color Selection */}
            <div className="color-selection">
              <h3>Available Colors</h3>
              <div className="color-options">
                {currentCar.colors.map((color, index) => (
                  <button
                    key={index}
                    className={`color-option ${selectedColor === index ? 'active' : ''}`}
                    style={{ backgroundColor: color.hexCode }}
                    onClick={() => setSelectedColor(index)}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button className="btn-primary">
                <Phone size={18} />
                Contact Dealer
              </button>
              <button className="btn-secondary">
                Schedule Test Drive
              </button>
              <button className="btn-outline">
                Add to Compare
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="info-tabs">
            <div className="tab-headers">
              {['overview', 'specifications', 'features', 'reviews'].map(tab => (
                <button
                  key={tab}
                  className={`tab-header ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            <div className="tab-content">
              {activeTab === 'overview' && (
                <div className="overview-content">
                  <p>{currentCar.description}</p>
                  <CarSpecifications specs={currentCar.specifications} />
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="specs-content">
                  <h3>Technical Specifications</h3>
                  <div className="specs-grid">
                    {Object.entries(currentCar.specifications).map(([key, value]) => (
                      <div key={key} className="spec-item">
                        <span className="spec-label">{key}:</span>
                        <span className="spec-value">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <div className="features-content">
                  <h3>Features & Options</h3>
                  <ul className="features-list">
                    {currentCar.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetailPage;