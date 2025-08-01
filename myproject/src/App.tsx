import React, { useState } from 'react';

const App = () => {
  // Stage state
  const [stage, setStage] = useState<'landing' | 'product'>('landing');
  const [showDetails, setShowDetails] = useState(false);
  
  // Selected data states
  const [detailsData, setDetailsData] = useState<any[]>([]);
  const [detailsTotal, setDetailsTotal] = useState(0);
  const [totalCost, setTotalCost] = useState<number | null>(null);
  const [currentSection, setCurrentSection] = useState<'venue' | 'addons' | 'meals' | null>('venue');
  const [numPeople, setNumPeople] = useState(30);
  
  // Sample options
  const venueOptions = [
    { name: 'Conference Room (Capacity 15)', price: 1500, image: 'https://i.pinimg.com/1200x/c6/35/69/c63569e31640b541e1ef41c94f76e007.jpg' },
    { name: 'Auditorium Hall (Capacity 200)', price: 5500, image: 'https://www.wbdg.org/images/auditorium_05.jpg' },
    { name: 'Presentation Room (Capacity 50)', price: 3500, image: 'https://www.property.mq.edu.au/__data/assets/image/0007/365029/Senate_room_crop.jpg' },
    { name: 'Large Meeting Room (Capacity 100)', price: 5000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9cToCk8q3GQQboEOPleY4fQXPwdc4dIcfFg&s' },
    { name: 'Small Meeting Room (Capacity 5)', price: 800, image: 'https://hb-strapi-media.imgix.net/soho_square_soho_meeting_rooms_1_fe824c5153.jpeg?auto=format&sharp=20&con=15&fit=crop&w=1399.68&h=960' },
  ];

  const addOnsOptions = [
    { name: 'Projector', price: 200, image: 'https://www.popsci.com/wp-content/uploads/2022/04/04/best-projectors-under-200-vavmo-mini-projector.jpg?quality=85&w=768' },
    { name: 'Speaker', price: 35, image: 'https://www.soundlab.co.nz/10288-home_default/elac-debut-connex-dcb41-powered-speakers.jpg' },
    { name: 'Microphone', price: 45, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTOx2QRdbz6hVkauKzdnBtjhEHU99RFcQAUg&s' },
    { name: 'Whiteboard', price: 80, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtMGjZRQ8tYp0af26RD6bPQrvi7wWR8tVHug&' },
    { name: 'Signage', price: 80, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRznxf1tFVunaD3FJofKz8Gh56-2vbpAXAJAA&s' },
  ];

  const mealsOptions = [
    { name: 'Breakfast', price: 50, image: 'https://via.placeholder.com/180x100?text=Breakfast' },
    { name: 'Lunch', price: 60, image: 'https://via.placeholder.com/180x100?text=Lunch' },
    { name: 'High Tea', price: 25, image: 'https://via.placeholder.com/180x100?text=High+Tea' },
    { name: 'Dinner', price: 70, image: 'https://via.placeholder.com/180x100?text=Dinner' },
  ];

  // State for selections
  const [roomCounts, setRoomCounts] = useState<{ [name: string]: number }>({
    'Conference Room (Capacity 15)': 0,
    'Auditorium Hall (Capacity 200)': 0,
    'Presentation Room (Capacity 50)': 0,
    'Large Meeting Room (Capacity 100)': 0,
    'Small Meeting Room (Capacity 5)': 0,
  });
  const [addOnsCount, setAddOnsCount] = useState<{ [name: string]: number }>({});
  const [selectedAddOns, setSelectedAddOns] = useState<{ [name: string]: boolean }>({});
  const [selectedMeals, setSelectedMeals] = useState<{ [name: string]: boolean }>({});

  // State for highlighting selections
  const [selectedVenue, setSelectedVenue] = useState<string | null>(null);
  const [selectedAddOn, setSelectedAddOn] = useState<string | null>(null);
  const [selectedMeal, setSelectedMeal] = useState<string | null>(null);

  // Handler for category buttons
  const handleCategorySelect = (category: 'venue' | 'addons' | 'meals') => {
    setCurrentSection(category);
  };

  // Calculate total
  const handleCalculate = () => {
    let total = 0;
    // Venue
    Object.entries(roomCounts).forEach(([name, count]) => {
      const venue = venueOptions.find((v) => v.name === name);
      if (venue && count > 0) total += venue.price * count;
    });
    // Add-ons
    Object.entries(addOnsCount).forEach(([name, count]) => {
      if (count > 0) {
        const addOn = addOnsOptions.find((a) => a.name === name);
        if (addOn) total += addOn.price * count;
      }
    });
    // Meals
    Object.entries(selectedMeals).forEach(([name, selected]) => {
      if (selected) {
        const meal = mealsOptions.find((m) => m.name === name);
        if (meal) total += meal.price * numPeople;
      }
    });
    setTotalCost(total);
  };

  // Generate details
  const handleShowDetails = () => {
    const data: any[] = [];

    // Venue
    Object.entries(roomCounts).forEach(([name, count]) => {
      if (count > 0) {
        const venue = venueOptions.find((v) => v.name === name);
        if (venue) {
          data.push({
            type: 'Venue',
            unitCost: venue.price,
            quantity: count,
            subtotal: venue.price * count,
          });
        }
      }
    });
    // Add-ons
    Object.entries(addOnsCount).forEach(([name, count]) => {
      if (count > 0) {
        const addOn = addOnsOptions.find((a) => a.name === name);
        if (addOn) {
          data.push({
            type: 'Add-on',
            unitCost: addOn.price,
            quantity: count,
            subtotal: addOn.price * count,
          });
        }
      }
    });
    // Meals
    Object.entries(selectedMeals).forEach(([name, selected]) => {
      if (selected) {
        const meal = mealsOptions.find((m) => m.name === name);
        if (meal) {
          data.push({
            type: 'Meal',
            unitCost: meal.price,
            quantity: numPeople,
            subtotal: meal.price * numPeople,
          });
        }
      }
    });
    console.log('Details data:', data);
    const totalSum = data.reduce((sum, item) => sum + item.subtotal, 0);
    setDetailsData(data);
    setDetailsTotal(totalSum);
    setShowDetails(true);
  };

  return (
    <div style={{ maxWidth: '1600px', margin: '0 auto', padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      {stage === 'landing' && (
        <div
          style={{
            backgroundImage:
              "url('https://d1csarkz8obe9u.cloudfront.net/posterpreviews/natural-zoom-meeting-background-design-template-9e1a80612206f1fc938dbb36e680ece1_screen.jpg?ts=1698302538')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '40px',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(26, 126, 51, 0.5)',
              padding: '40px',
              borderRadius: '10px',
              maxWidth: '600px',
              color: 'white',
            }}
          >
            <h1 style={{ fontSize: '2.5em', marginBottom: '20px', color: '#FFD700' }}>Conference Expense Planner</h1>
            <p style={{ fontSize: '1.2em', marginBottom: '30px' }}>
              Welcome to BudgetEase Solutions, your trusted partner in simplifying budget management and financial solutions.
            </p>
            <button
              style={{
                padding: '12px 24px',
                fontSize: '1em',
                border: 'none',
                borderRadius: '5px',
                backgroundColor: '#FF6347',
                cursor: 'pointer',
                fontWeight: 'bold',
                color: 'white',
              }}
              onClick={() => setStage('product')}
            >
              Get Started
            </button>
          </div>
        </div>
      )}

      {stage === 'product' && (
        <>
         
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#6A5ACD',
              padding: '10px 20px',
            }}
          >
            
            <div style={{ fontSize: '1.8em', fontWeight: 'bold', color: '#fce304ff' }}>Conference Expense Planner</div>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <button
                onClick={() => handleCategorySelect('venue')}
                style={{
                  background: currentSection === 'venue' ? '#fff' : 'transparent',
                  color: 'black',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Venue
              </button>
              <button
                onClick={() => handleCategorySelect('addons')}
                style={{
                  background: currentSection === 'addons' ? '#fff' : 'transparent',
                  color: 'black',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Add-ons
              </button>
              <button
                onClick={() => handleCategorySelect('meals')}
                style={{
                  background: currentSection === 'meals' ? '#fff' : 'transparent',
                  color: 'black',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Meals
              </button>
            </div>
        
            <button
              style={{
                backgroundColor: '#32CD32',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                fontWeight: 'bold',
                cursor: 'pointer',
                color: 'black',
              }}
              onClick={handleShowDetails}
            >
              Show Details
            </button>
          </div>

         
          {currentSection === 'venue' && (
            <div style={{ marginTop: '20px', backgroundColor: '#ffe4b5', padding: '10px', borderRadius: '8px' }}>
              <h3 style={{ textAlign: 'center' }}>Venue Room Selection</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                {Object.entries(roomCounts).map(([name, count]) => {
                  const v = venueOptions.find((v) => v.name === name);
                  const isSelected = selectedVenue === name;
                  return (
                    <div
                      key={name}
                      onClick={() => {
                        setSelectedVenue(name);
                        setRoomCounts((prev) => ({ ...prev, [name]: (prev[name] || 0) > 0 ? prev[name] : 1 })); // Optional: auto-select 1 room
                      }}
                      style={{
                        margin: '20px',
                        border: isSelected ? '3px solid red' : '2px solid #4B0082',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        width: '260px',
                        backgroundColor: isSelected ? '#ffffcc' : '#79f3a1ff',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                      }}
                    >
                      <img src={v?.image} alt={name} style={{ width: '100%', height: 'auto' }} />
                      <div style={{ padding: '20px', textAlign: 'center' }}>
                        <p style={{ margin: '20px 0', fontWeight: 'bold' }}>{name}</p>
                        <p style={{ margin: '2px 0' }}>Price: ${v?.price}</p>
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setRoomCounts((prev) => ({
                                ...prev,
                                [name]: Math.max(0, (prev[name] || 0) - 1),
                              }));
                              if ((roomCounts[name] || 0) <= 1) {
                                setSelectedVenue(null);
                              }
                            }}
                            style={{
                              padding: '4px 8px',
                              marginRight: '5px',
                              backgroundColor: '#FF6347',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                            }}
                          >
                            −
                          </button>
                          <span style={{ minWidth: '20px', display: 'inline-block', textAlign: 'center' }}>
                            {count}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setRoomCounts((prev) => ({
                                ...prev,
                                [name]: (prev[name] || 0) + 1,
                              }));
                              setSelectedVenue(name);
                            }}
                            style={{
                              padding: '4px 8px',
                              marginLeft: '5px',
                              backgroundColor: '#32CD32',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                            }}
                          >
                            +
                          </button>
                        </div>
                        <div style={{ marginTop: '5px' }}>Selected: {count}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ textAlign: 'center', marginTop: '10px' }}>
                <strong>
                  Rooms total: $
                  {Object.entries(roomCounts).reduce(
                    (sum, [name, count]) => sum + (venueOptions.find((v) => v.name === name)?.price || 0) * count,
                    0
                  ).toLocaleString()}
                </strong>
              </div>
            </div>
          )}

          {/* Add-ons Section */}
          {currentSection === 'addons' && (
            <div style={{ marginBottom: '40px', backgroundColor: '#ffe4b5', padding: '10px', borderRadius: '8px' }}>
              <h3 style={{ textAlign: 'center' }}>Add-ons</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                {addOnsOptions.map((addOn) => {
                  const count = addOnsCount[addOn.name] || 0;
                  const isSelected = selectedAddOn === addOn.name;
                  return (
                    <div
                      key={addOn.name}
                      onClick={() => {
                        setSelectedAddOn(addOn.name);
                        setAddOnsCount((prev) => ({
                          ...prev,
                          [addOn.name]: prev[addOn.name] || 0,
                        }));
                      }}
                      style={{
                        margin: '10px',
                        border: isSelected ? '3px solid red' : '1px solid #ccc',
                        borderRadius: '8px',
                        width: '180px',
                        backgroundColor: isSelected ? '#ffffcc' : '#48f0c6ff',
                        padding: '10px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                      }}
                    >
                      <img src={addOn.image} alt={addOn.name} style={{ width: '100%', height: 'auto' }} />
                      <h4 style={{ margin: '10px 0' }}>{addOn.name}</h4>
                      <p>Price: ${addOn.price}</p>
                      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setAddOnsCount((prev) => ({
                              ...prev,
                              [addOn.name]: Math.max(0, (prev[addOn.name] || 0) - 1),
                            }));
                          }}
                          style={{
                            padding: '4px 8px',
                            marginRight: '5px',
                            backgroundColor: '#FF6347',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                          }}
                        >
                          −
                        </button>
                        <span style={{ minWidth: '20px', display: 'inline-block', textAlign: 'center' }}>
                          {count}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setAddOnsCount((prev) => ({
                              ...prev,
                              [addOn.name]: (prev[addOn.name] || 0) + 1,
                            }));
                          }}
                          style={{
                            padding: '4px 8px',
                            marginLeft: '5px',
                            backgroundColor: '#32CD32',
                            color: 'black',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                          }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ textAlign: 'center', marginTop: '10px' }}>
                <strong>
                  Add-ons total: $
                  {Object.entries(addOnsCount).reduce(
                    (sum, [name, count]) =>
                      sum +
                      (addOnsOptions.find((a) => a.name === name)?.price || 0) * count,
                    0
                  ).toLocaleString()}
                </strong>
              </div>
            </div>
          )}

         
          {currentSection === 'meals' && (
            <div style={{ marginBottom: '40px', backgroundColor: '#ffe4b5', padding: '10px', borderRadius: '8px' }}>
              <h3 style={{ textAlign: 'center' }}>Meals</h3>
              <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                <label>
                  Number of People:{' '}
                  <input
                    type="number"
                    min={1}
                    value={numPeople}
                    onChange={(e) => setNumPeople(parseInt(e.target.value, 10))}
                    style={{ width: '60px', padding: '5px', marginLeft: '10px' }}
                  />
                </label>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                {mealsOptions.map((meal) => {
                  const isChecked = !!selectedMeals[meal.name];
                  const isSelected = selectedMeal === meal.name;
                  return (
                    <div
                      key={meal.name}
                      onClick={() => {
                        setSelectedMeal(meal.name);
                        setSelectedAddOn(null); // Optional: unselect add-on when meal selected
                        setSelectedVenue(null); // Optional: unselect venue when meal selected
                      }}
                      style={{
                        margin: '20px',
                        border: isSelected ? '3px solid red' : '1px solid #ccc',
                        borderRadius: '8px',
                        width: '200px',
                        backgroundColor: isSelected ? '#ffffcc' : '#72e9cbff',
                        padding: '10px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        transition: 'all 0.3s',
                      }}
                    >
                      <img src={meal.image} alt={meal.name} style={{ width: '100%', height: 'auto' }} />
                      <h4 style={{ margin: '10px 0' }}>{meal.name}</h4>
                      <p>Price per person: ${meal.price}</p>
                      <div style={{ marginTop: '10px' }}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            setSelectedMeals((prev) => ({
                              ...prev,
                              [meal.name]: e.target.checked,
                            }));
                          }}
                        />{' '}
                        Selected
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ textAlign: 'center', marginTop: '10px' }}>
                <strong>
                  Meals total: $
                  {Object.entries(selectedMeals).reduce((sum, [name, selected]) => {
                    if (selected) {
                      const meal = mealsOptions.find((m) => m.name === name);
                      return sum + (meal?.price || 0) * numPeople;
                    }
                    return sum;
                  }, 0).toLocaleString()}
                </strong>
              </div>
            </div>
          )}

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button
              onClick={handleCalculate}
              style={{
                backgroundColor: '#FF69B4',
                color: 'white',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontWeight: 'bold',
                boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
              }}
            >
              Calculate Total
            </button>
          </div>

          {/* Display total */}
          {totalCost !== null && (
            <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '1.3em', color: '#FF1493' }}>
              <strong>Total Cost: ${totalCost.toLocaleString()}</strong>
            </div>
          )}

          {/* Modal for details */}
          {showDetails && (
            <div
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0,128,128,0.3)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 999,
              }}
            >
              <div
                style={{
                  backgroundColor: 'white',
                  padding: '20px',
                  borderRadius: '8px',
                  maxWidth: '700px',
                  width: '90%',
                  maxHeight: '80vh',
                  overflowY: 'auto',
                }}
              >
                <h2 style={{ textAlign: 'center', color: '#4B0082' }}>Details</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={{ border: '1px solid #ccc', padding: '8px' }}>Type</th>
                      <th style={{ border: '1px solid #ccc', padding: '8px' }}>Unit Cost</th>
                      <th style={{ border: '1px solid #ccc', padding: '8px' }}>Quantity</th>
                      <th style={{ border: '1px solid #ccc', padding: '8px' }}>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailsData.length > 0 ? (
                      detailsData.map((item, index) => (
                        <tr key={index}>
                          <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.type}</td>
                          <td style={{ border: '1px solid #ccc', padding: '8px' }}>${item.unitCost}</td>
                          <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.quantity}</td>
                          <td style={{ border: '1px solid #ccc', padding: '8px' }}>${item.subtotal}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} style={{ textAlign: 'center', padding: '8px' }}>No details available</td>
                      </tr>
                    )}
                  </tbody>
                </table>
                <h3 style={{ textAlign: 'right', marginTop: '10px', color: '#4B0082' }}>
                  Total: ${detailsTotal.toLocaleString()}
                </h3>
                <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
                  <button
                    onClick={() => setShowDetails(false)}
                    style={{
                      backgroundColor: '#FF4500',
                      color: 'white',
                      padding: '8px 16px',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default App;