import React from 'react';

interface VenueRoomSelectionProps {
  selectedVenue: string;
  onSelect: (venue: string) => void;
}

const venueOptions = [
  { name: 'Room A', price: 8000 },
  { name: 'Room B', price: 10000 },
  { name: 'Room C', price: 12000 },
];

const VenueRoomSelection: React.FC<VenueRoomSelectionProps> = ({ selectedVenue, onSelect }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <h3>Select Venue Room</h3>
      {venueOptions.map((venue) => (
        <div key={venue.name} style={{ marginBottom: '10px' }}>
          <input
            type="radio"
            id={venue.name}
            name="venue"
            value={venue.name}
            checked={selectedVenue === venue.name}
            onChange={() => onSelect(venue.name)}
          />
          <label htmlFor={venue.name} style={{ marginLeft: '8px' }}>
            {venue.name} - ₱{venue.price.toLocaleString()}
          </label>
        </div>
      ))}
    </div>
  );
};

export default VenueRoomSelection;