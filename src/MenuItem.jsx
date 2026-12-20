import React, { useState } from 'react';

const MenuItem = ({ name, price, imagePath, modelPath }) => {
  // Aa state naki karse ke 3D model open rakhvu che ke bandh
  const [showAR, setShowAR] = useState(false);

  return (
    <div className="menu-card" style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '10px', margin: '10px', textAlign: 'center' }}>
      
      {/* 1. Pehla khali normal image dekhado (aa turant load thase) */}
      <img src={imagePath} alt={name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }} />
      
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>

      {/* 2. Aa button par click karvathi showAR state 'true' thai jase */}
      <button 
        onClick={() => setShowAR(true)} 
        style={{ padding: '10px 20px', backgroundColor: '#ff4b4b', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        View in 3D / AR
      </button>

      {/* 3. Jyare showAR true hase, tyare j aa niche no bhag (Modal) render thase ane 3D model load thase */}
      {showAR && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
          backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', 
          alignItems: 'center', zIndex: 1000
        }}>
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', width: '90%', maxWidth: '500px' }}>
            
            {/* Close button - click karvathi showAR fari 'false' thai jase */}
            <button 
              onClick={() => setShowAR(false)} 
              style={{ float: 'right', padding: '5px 10px', backgroundColor: 'black', color: 'white', border: 'none', cursor: 'pointer' }}
            >
              X Close
            </button>
            
            <h3 style={{ marginTop: 0 }}>{name} (3D View)</h3>

            {/* Ahi tamaro model-viewer aavse. src ma public folder no path aavse */}
            <model-viewer
              src={modelPath}
              alt={`A 3D model of ${name}`}
              ar
              ar-modes="webxr scene-viewer quick-look"
              camera-controls
              auto-rotate
              style={{ width: '100%', height: '300px', backgroundColor: '#f4f4f4' }}
            ></model-viewer>

          </div>
        </div>
      )}

    </div>
  );
};

export default MenuItem;