import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const App = () => {
  return (
    <div style={{ 
      background: '#0f3460', 
      color: 'white', 
      minHeight: '100vh', 
      padding: '20px',
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1>🚗 3D Car Showroom</h1>
      <p>Frontend is working! Backend connection test:</p>
      <button onClick={testBackend} style={{
        padding: '10px 20px',
        background: '#e63946',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        margin: '10px'
      }}>
        Test Backend Connection
      </button>
      <div id="status" style={{margin: '20px'}}></div>
    </div>
  );
};

const testBackend = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/cars');
    const data = await response.json();
    document.getElementById('status').innerHTML = 
      `<p style="color: #2a9d8f;">✅ Backend connected! Found ${data.cars.length} cars</p>`;
  } catch (error) {
    document.getElementById('status').innerHTML = 
      `<p style="color: #ff6b6b;">❌ Backend connection failed: ${error.message}</p>`;
  }
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
