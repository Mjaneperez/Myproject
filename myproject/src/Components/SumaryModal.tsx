import React, { useState } from 'react';
import SummaryModal from './SummaryModal'; 

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'landing' | 'welcome' | 'product' | 'summary'>('landing');

  const [showSummary, setShowSummary] = useState(false);

  const [selectedVenue, setSelectedVenue] = useState<string>('Room A');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['Name Tag', 'Souvenir']);
  const [selectedMeal, setSelectedMeal] = useState<string>('Lunch');

  const venuePrices: { [key: string]: number } = {
    'Room A': 8000,
    'Room B': 10000,
    'Room C': 12000,
  };

  const addonPrices: { [key: string]: number } = {
    'Name Tag': 300,
    'Souvenir': 500,
    'Certificate': 200,
  };

  const mealPrices: { [key: string]: number } = {
    Lunch: 1500,
    Dinner: 2000,
  };


  const handleShowSummary = () => {
    setShowSummary(true);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>

      <button onClick={handleShowSummary}>Show Summary</button>

      {showSummary && (
        <SummaryModal
          venue={selectedVenue}
          addons={selectedAddOns}
          meals={selectedMeal}
          onClose={() => setShowSummary(false)}
        />
      )}
    </div>
  );
};

export default App;