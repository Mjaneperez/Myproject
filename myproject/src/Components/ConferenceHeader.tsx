import React from 'react';

const ConferenceHeader: React.FC<{ onShowDetails: () => void }> = ({ onShowDetails }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#091a63ff',
      padding: '10px 20px',
      color: 'white',
    }}
  >
    <div style={{ flex: 2, fontWeight: 'bold' }}>Venue</div>
    <div style={{ flex: 2, fontWeight: 'bold' }}>Add-ons</div>
    <div style={{ flex: 2, fontWeight: 'bold' }}>Meals</div>
    <div style={{ marginLeft: 'auto' }}>
      <button
        style={{
          backgroundColor: '#f5c228ff',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          fontWeight: 'bold',
          cursor: 'pointer',
        }}
        onClick={onShowDetails}
      >
        Show Details
      </button>
    </div>
  </div>
);

export default ConferenceHeader;