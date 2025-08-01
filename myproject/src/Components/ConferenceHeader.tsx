import React from 'react';

const Header: React.FC<{
  onShowDetails: () => void;
  onCategorySelect: (category: 'venue' | 'addons' | 'meals') => void;
  selectedCategory: 'venue' | 'addons' | 'meals' | null;
  currentSection: 'venue' | 'addons' | 'meals';
}> = ({ onShowDetails, onCategorySelect, selectedCategory, currentSection }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#6A5ACD',
      padding: '10px 20px',
    }}
  >
    <div
      style={{
        fontSize: '1.8em',
        fontWeight: 'bold',
        color: '#fce304ff',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      Conference Expense Planner
    </div>

  
    <div style={{ display: 'flex', gap: '15px', flexGrow: 1, justifyContent: 'center' }}>
      <button
        onClick={() => onCategorySelect('venue')}
        style={{
          background: selectedCategory === 'venue' ? '#fff' : 'transparent',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Venue
      </button>
      <button
        onClick={() => onCategorySelect('addons')}
        style={{
          background: selectedCategory === 'addons' ? '#fff' : 'transparent',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Add-ons
      </button>
      <button
        onClick={() => onCategorySelect('meals')}
        style={{
          background: selectedCategory === 'meals' ? '#fff' : 'transparent',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Meals
      </button>
    </div>

  
    <div style={{ marginLeft: 'auto' }}>
      <button
        style={{
          backgroundColor: '#32CD32',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          fontWeight: 'bold',
          cursor: 'pointer',
          color: 'white',
        }}
        onClick={onShowDetails}
      >
        Show Details
      </button>
    </div>
  </div>
);
export default ConferenceHeader;