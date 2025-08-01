import React, { useState } from 'react';

const ZoomImageWithArrow = ({ src, alt }) => {
  const [isHovered, setIsHovered] = useState(false);

  const containerStyle = {
    position: 'relative',
    width: '300px',
    overflow: 'hidden',
    cursor: 'pointer',
  };

  const imageStyle = {
    width: '100%',
    height: 'auto',
    transition: 'transform 0.3s ease',
    transform: isHovered ? 'scale(1.2)' : 'scale(1)',
  };

  const arrowStyle = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    fontSize: '24px',
    color: 'white',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: '50%',
    padding: '5px',
    cursor: 'pointer',
    zIndex: 2,
  };

  return (
    <div
      style={containerStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
     
      <div style={arrowStyle} title="Zoom in">
        ↑
      </div>
  
      <img src={src} alt={alt} style={imageStyle} />
    </div>
  );
};

const MainLayout = () => {
  const [showSummary, setShowSummary] = useState(false);
  const [venue, setVenue] = useState('');
  const [addons, setAddons] = useState<string[]>([]);
  const [meals, setMeals] = useState('');

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <Header title="Conference Expense Planner" />

      
      <h3>Sample Image with Arrow Zoom Effect</h3>
      <ZoomImageWithArrow src="https://via.placeholder.com/300" alt="Sample" />

      
      <VenueRoomSelection selectedVenue={venue} onSelect={setVenue} />
      <AddonsSelection selectedAddons={addons} onChange={setAddons} />
      <MealsSelection selectedMeals={meals} onChange={setMeals} />

      <button
        onClick={() => setShowSummary(true)}
        style={{ marginTop: '20px', padding: '10px 20px' }}
      >
        Show Details & Total
      </button>

      {showSummary && (
        <SummaryModal
          venue={venue}
          addons={addons}
          meals={meals}
          onClose={() => setShowSummary(false)}
        />
      )}
    </div>
  );
};

export default MainLayout;