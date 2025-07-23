import React from 'react';

interface AddonsSelectionProps {
  selectedAddons: string[];
  onChange: (addons: string[]) => void;
}

const addonsOptions = [
  { name: 'Name Tag', price: 300 },
  { name: 'Souvenir', price: 500 },
  { name: 'Certificate', price: 200 },
];

const AddonsSelection: React.FC<AddonsSelectionProps> = ({ selectedAddons, onChange }) => {
  const handleCheckboxChange = (name: string) => {
    if (selectedAddons.includes(name)) {
      onChange(selectedAddons.filter((item) => item !== name));
    } else {
      onChange([...selectedAddons, name]);
    }
  };

  return (
    <div style={{ marginBottom: '20px' }}>
      <h3>Select Add-ons</h3>
      {addonsOptions.map((addon) => (
        <div key={addon.name} style={{ marginBottom: '10px' }}>
          <input
            type="checkbox"
            id={addon.name}
            checked={selectedAddons.includes(addon.name)}
            onChange={() => handleCheckboxChange(addon.name)}
          />
          <label htmlFor={addon.name} style={{ marginLeft: '8px' }}>
            {addon.name} - ₱{addon.price.toLocaleString()}
          </label>
        </div>
      ))}
    </div>
  );
};

export default AddonsSelection;