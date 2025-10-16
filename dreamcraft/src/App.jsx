import React, { useState } from "react";
import Header from "./components/Header";
import Toolbar from "./components/Toolbar";
import ObjectSelector from "./components/ObjectSelector";
import WorldCanvas from "./components/WorldCanvas";
import AnimationLayer from "./components/AnimationLayer";
import "./App.css";

function App() {
  const [objects, setObjects] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [savedState, setSavedState] = useState(null);
  console.log('Current objects:', objects);

  const addObject = (objectType) => {
    console.log('addObject called with type:', objectType);
    try {
      const newObj = {
        id: Date.now(),
        type: objectType,
        x: 200,
        y: 200,
      };
      
      setObjects(prevObjects => {
        const newObjects = [...prevObjects, newObj];
        console.log('Setting objects to:', newObjects);
        return newObjects;
      });
    } catch (error) {
      console.error('Error in addObject:', error);
    }
  };

  const handleSave = () => {
    try {
      const state = {
        objects,
        isDarkMode
      };
      localStorage.setItem('dreamcraft-state', JSON.stringify(state));
      setSavedState(state);
      alert('World saved successfully!');
    } catch (error) {
      console.error('Error saving state:', error);
      alert('Failed to save world');
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset? This will clear all objects.')) {
      setObjects([]);
    }
  };

  const handleNightMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const handleHelp = () => {
    alert('DreamCraft Help:\n\n' +
          '1. Click objects on the left to add them to your world\n' +
          '2. Click and drag objects to move them\n' +
          '3. Use Save to keep your creation\n' +
          '4. Use Reset to start over\n' +
          '5. Toggle Night Mode for different ambiance');
  };

  const updateObjectPosition = (id, x, y) => {
    setObjects((prev) =>
      prev.map((obj) => (obj.id === id ? { ...obj, x, y } : obj))
    );
  };

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : ''}`}>
      <Header />
      <Toolbar 
        onSave={handleSave}
        onReset={handleReset}
        onNightMode={handleNightMode}
        onHelp={handleHelp}
        isDarkMode={isDarkMode}
      />
      <div className="main-area">
        <ObjectSelector addObject={addObject} />
        <WorldCanvas
          objects={objects}
          updateObjectPosition={updateObjectPosition}
        />
        <AnimationLayer />
      </div>
    </div>
  );
}

export default App;
