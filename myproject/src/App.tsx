import React, { useState } from 'react';

const LandingPage: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => (
  <div
    style={{
      backgroundImage:
        "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD3KA1RzfaT2hBFT4mI7PyWGvXrDxf_4Lii7Ri_Gcson4sbpKostg03VvojCho1JkLVZI&usqp=CAU')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '20px',
    }}
  >
    <div
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        padding: '40px',
        borderRadius: '10px',
        maxWidth: '600px',
        color: 'white',
      }}
    >
      <h1 style={{ fontSize: '2.5em', marginBottom: '20px', color: '#FFD700' }}>BudgetEase Solutions</h1>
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
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        }}
        onClick={onGetStarted}
      >
        Get Started
      </button>
    </div>
  </div>
);

const Header: React.FC = () => (
  <h2 style={{ textAlign: 'center', color: '#4B0082', fontFamily: 'Arial, sans-serif' }}>Conference Expense Planner</h2>
);

const Welcome: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => (
  <div style={{ textAlign: 'center', marginBottom: '20px' }}>
    <p>Welcome to the Conference Expense Planner!</p>
    <button
      onClick={onGetStarted}
      style={{
        backgroundColor: '#00CED1',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        color: 'white',
        fontWeight: 'bold',
        boxShadow: '0 4px 6px rgba(0,0,0,0.2)',
      }}
    >
      Get Started
    </button>
  </div>
);

const Summary: React.FC<{ totalCost: number }> = ({ totalCost }) => (
  <div
    style={{
      textAlign: 'center',
      marginTop: '20px',
      padding: '10px',
      backgroundColor: '#E6E6FA',
      borderRadius: '8px',
    }}
  >
    <h3 style={{ color: '#4B0082' }}>Summary</h3>
    <p style={{ fontSize: '1.2em' }}>Total Estimated Cost: ${totalCost.toLocaleString()}</p>
  </div>
);

const ConferenceHeader: React.FC<{ onShowDetails: () => void }> = ({ onShowDetails }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      backgroundColor: '#6A5ACD',
      padding: '10px 20px',
      color: 'white',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      marginBottom: '20px',
    }}
  >
    <div style={{ flex: 2, fontWeight: 'bold', color: '#FFE4B5' }}>Venue</div>
    <div style={{ flex: 2, fontWeight: 'bold', color: '#FFE4B5' }}>Add-ons</div>
    <div style={{ flex: 2, fontWeight: 'bold', color: '#FFE4B5' }}>Meals</div>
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
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
        }}
        onClick={onShowDetails}
      >
        Show Details
      </button>
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'landing' | 'welcome' | 'product' | 'summary'>('landing');

  // State for modal control
  const [showDetails, setShowDetails] = useState(false);
  const [detailsData, setDetailsData] = useState<any[]>([]);
  const [detailsTotal, setDetailsTotal] = useState<number>(0);

  // Sample data options
  const venueOptions = [
    { name: 'Conference Room (Capacity 15)', price: 1500, image: 'https://i.pinimg.com/1200x/c6/35/69/c63569e31640b541e1ef41c94f76e007.jpg' },
    { name: 'Auditorium Hall (Capacity 200)', price: 5500, image: 'https://www.wbdg.org/images/auditorium_05.jpg' },
    { name: 'Presentation Room (Capacity 50)', price: 3500, image: 'https://www.property.mq.edu.au/__data/assets/image/0007/365029/Senate_room_crop.jpg' },
    { name: 'Large Meeting Room (Capacity 100)', price: 5000, image: 'https://aicc.tokyo/facility/401/img/img_01.jpg' },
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

  const [addOnsCount, setAddOnsCount] = useState<{ [name: string]: number }>({
    'Projector': 0,
    'Speaker': 0,
    'Microphone': 0,
    'Whiteboard': 0,
    'Signage': 0,
  });

  const [selectedAddOns, setSelectedAddOns] = useState<{ [name: string]: boolean }>({});
  const [selectedMeals, setSelectedMeals] = useState<{ [name: string]: boolean }>({});
  const [numPeople, setNumPeople] = useState<number>(30);
  const [totalCost, setTotalCost] = useState<number | null>(null);

  const handleCalculate = () => {
    let total = 0;
    Object.entries(roomCounts).forEach(([name, count]) => {
      const venue = venueOptions.find((v) => v.name === name);
      if (venue && count > 0) total += venue.price * count;
    });
    Object.entries(addOnsCount).forEach(([name, count]) => {
      if (count > 0) {
        const a = addOnsOptions.find((a) => a.name === name);
        if (a) total += a.price * count;
      }
    });
    Object.entries(selectedMeals).forEach(([name, selected]) => {
      if (selected) {
        const meal = mealsOptions.find((m) => m.name === name);
        if (meal) total += meal.price * numPeople;
      }
    });
    setTotalCost(total);
  };

  const handleShowDetails = () => {
    const data: any[] = [];

    // Venues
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

    const totalSum = data.reduce((sum, item) => sum + item.subtotal, 0);

    setDetailsData(data);
    setDetailsTotal(totalSum);
    setShowDetails(true);
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <Header />

      {currentPage === 'landing' && (
        <LandingPage onGetStarted={() => setCurrentPage('product')} />
      )}

      {currentPage === 'welcome' && (
        <Welcome onGetStarted={() => setCurrentPage('product')} />
      )}

      {currentPage === 'product' && (
        <>
          {/* Header with show details button */}
          <ConferenceHeader onShowDetails={handleShowDetails} />

          {/* Venue Room Selection */}
          <div style={{ marginBottom: '40px' }}>
            {/* Section Header */}
            <div
              style={{
                backgroundColor: '#007BFF',
                padding: '10px',
                borderRadius: '8px',
                textAlign: 'center',
                marginBottom: '10px',
              }}
            >
              <h3 style={{ margin: 0, color: 'white' }}>Venue Room Selection</h3>
            </div>
            {/* Venue options */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
              {Object.entries(roomCounts).map(([name, count]) => {
                const venue = venueOptions.find((v) => v.name === name);
                return (
                  <div
                    key={name}
                    style={{
                      margin: '10px',
                      border: '2px solid #4B0082',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      width: '220px',
                      backgroundColor: '#79f3a1ff',
                    }}
                  >
                    <img src={venue?.image} alt={name} style={{ width: '100%', height: 'auto' }} />
                    <div style={{ padding: '10px', textAlign: 'center' }}>
                      <p style={{ margin: '5px 0', fontWeight: 'bold' }}>{name}</p>
                      <p style={{ margin: '5px 0' }}>Price: ${venue?.price}</p>
                      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <button
                          onClick={() => {
                            setRoomCounts((prev) => ({
                              ...prev,
                              [name]: Math.max(0, (prev[name] || 0) - 1),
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
                          onClick={() => {
                            setRoomCounts((prev) => ({
                              ...prev,
                              [name]: (prev[name] || 0) + 1,
                            }));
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
            {/* Total for Rooms */}
            <div style={{ textAlign: 'center', marginTop: '10px' }}>
              <strong>
                Rooms total: $
                {Object.entries(roomCounts).reduce((sum, [name, count]) => {
                  const venue = venueOptions.find((v) => v.name === name);
                  return sum + (venue?.price || 0) * count;
                }, 0).toLocaleString()}
              </strong>
            </div>
          </div>

          {/* Add-ons */}
          <div style={{ marginBottom: '40px' }}>
            {/* Section Header */}
            <div
              style={{
                backgroundColor: '#007BFF',
                padding: '10px',
                borderRadius: '8px',
                textAlign: 'center',
                marginBottom: '10px',
              }}
            >
              <h3 style={{ margin: 0, color: 'white' }}>Add-ons</h3>
            </div>
            {/* Add-ons options */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
              {addOnsOptions.map((addOn) => {
                const count = addOnsCount[addOn.name] || 0;
                const checked = !!(selectedAddOns[addOn.name]);
                return (
                  <div
                    key={addOn.name}
                    style={{
                      margin: '10px',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                      width: '180px',
                      backgroundColor: '#48f0c6ff',
                      padding: '10px',
                      textAlign: 'center',
                    }}
                  >
                    <img src={addOn.image} alt={addOn.name} style={{ width: '100%', height: 'auto' }} />
                    <h4 style={{ margin: '10px 0' }}>{addOn.name}</h4>
                    <p>Price: ${addOn.price}</p>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <button
                        onClick={() => {
                          setAddOnsCount((prev) => ({
                            ...prev,
                            [addOn.name]: Math.max(0, (prev[addOn.name] || 0) - 1),
                          }));
                          setSelectedAddOns((prev) => ({ ...prev, [addOn.name]: false }));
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
                        onClick={() => {
                          setAddOnsCount((prev) => ({
                            ...prev,
                            [addOn.name]: (prev[addOn.name] || 0) + 1,
                          }));
                          setSelectedAddOns((prev) => ({ ...prev, [addOn.name]: true }));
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
                  </div>
                );
              })}
            </div>
            {/* Total for Add-ons */}
            <div style={{ textAlign: 'center', marginTop: '10px' }}>
              <strong>
                Add-ons total: $
                {Object.entries(addOnsCount).reduce((sum, [name, count]) => {
                  const addOn = addOnsOptions.find((a) => a.name === name);
                  return sum + (addOn?.price || 0) * count;
                }, 0).toLocaleString()}
              </strong>
            </div>
          </div>

          {/* Meals */}
          <div style={{ marginBottom: '40px' }}>
            {/* Section Header */}
            <div
              style={{
                backgroundColor: '#007BFF',
                padding: '10px',
                borderRadius: '8px',
                textAlign: 'center',
                marginBottom: '10px',
              }}
            >
              <h3 style={{ margin: 0, color: 'white' }}>Meals</h3>
            </div>
              {/* Number of People */}
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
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

            {/* Meals options */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
              {mealsOptions.map((meal) => {
                const isSelected = !!selectedMeals[meal.name];
                return (
                  <div
                    key={meal.name}
                    style={{
                      margin: '10px',
                      border: '1px solid #ccc',
                      borderRadius: '8px',
                      width: '180px',
                      backgroundColor: '#72e9cbff',
                      padding: '10px',
                      textAlign: 'center',
                    }}
                  >
                    <img src={meal.image} alt={meal.name} style={{ width: '100%', height: 'auto' }} />
                    <h4 style={{ margin: '10px 0' }}>{meal.name}</h4>
                    <p>Price per person: ${meal.price}</p>
                    <div style={{ marginTop: '10px' }}>
                      <input
                        type="checkbox"
                        checked={isSelected}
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
            {/* Total for Meals */}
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


          {/* Calculate Button */}
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <button
              onClick={() => {
                handleCalculate();
              }}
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

          {/* Total Cost Display */}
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
                {/* Data table */}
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
                    {detailsData.map((item, index) => (
                      <tr key={index}>
                        <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.type}</td>
                        <td style={{ border: '1px solid #ccc', padding: '8px' }}>${item.unitCost}</td>
                        <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.quantity}</td>
                        <td style={{ border: '1px solid #ccc', padding: '8px' }}>${item.subtotal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <h3 style={{ textAlign: 'right', marginTop: '10px', color: '#4B0082' }}>Total: ${detailsTotal.toLocaleString()}</h3>
                {/* Buttons: Close and Back to Edit */}
                <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
                  {/* Close Button */}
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
                  {/* Back to Edit Button */}
                  <button
                    onClick={() => {
                      setShowDetails(false);
                      // Additional logic can be added here if needed
                    }}
                    style={{
                      backgroundColor: '#4682B4',
                      color: 'white',
                      padding: '8px 16px',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                    }}
                  >
                    Back to Edit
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