import React, { useState } from 'react';
import Header from './ConferenceHeader';
import VenueRoomSelection from './VenueRoomSelection';
import AddonsSelection from './AddonsSelection';
import MealsSelection from './MealsSelection';
import SummaryModal from './SummaryModal';

const MainLayout: React.FC = () => {
  const [showSummary, setShowSummary] = useState(false);
  const [venue, setVenue] = useState('');
  const [addons, setAddons] = useState<string[]>([]);
  const [meals, setMeals] = useState('');

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <Header title="Conference Expense Planner" />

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