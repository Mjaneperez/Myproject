import React from 'react';

interface MealsSelectionProps {
  selectedMeals: string;
  onChange: (meal: string) => void;
}

const mealOptions = [
  { name: 'Lunch', price: 1500 },
  { name: 'Dinner', price: 2000 },
];

const MealsSelection: React.FC<MealsSelectionProps> = ({ selectedMeals, onChange }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <h3>Select Meals</h3>
      {mealOptions.map((meal) => (
        <div key={meal.name} style={{ marginBottom: '10px' }}>
          <input
            type="radio"
            id={meal.name}
            name="meals"
            value={meal.name}
            checked={selectedMeals === meal.name}
            onChange={() => onChange(meal.name)}
          />
          <label htmlFor={meal.name} style={{ marginLeft: '8px' }}>
            {meal.name} - ₱{meal.price.toLocaleString()}
          </label>
        </div>
      ))}
    </div>
  );
};

export default MealsSelection;