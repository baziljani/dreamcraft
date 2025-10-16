import React from "react";
import "./ObjectSelector.css";

const ObjectSelector = ({ addObject }) => {
  console.log('ObjectSelector rendered, addObject is:', typeof addObject);
  
  const handleTreeClick = () => {
    console.log('Tree clicked');
    addObject('tree');
  };

  const handleHouseClick = () => {
    console.log('House clicked');
    addObject('house');
  };

  const handleCloudClick = () => {
    console.log('Cloud clicked');
    addObject('cloud');
  };

  const handleSunClick = () => {
    console.log('Sun clicked');
    addObject('sun');
  };

  const handleStarClick = () => {
    console.log('Star clicked');
    addObject('star');
  };

  return (
    <div className="object-selector">
      <button onClick={handleTreeClick}>🌳</button>
      <button onClick={handleHouseClick}>🏠</button>
      <button onClick={handleCloudClick}>☁️</button>
      <button onClick={handleSunClick}>☀️</button>
      <button onClick={handleStarClick}>⭐</button>
    </div>
  );
};

export default ObjectSelector;
