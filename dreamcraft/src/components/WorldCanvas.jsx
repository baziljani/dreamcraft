import React from "react";
import "./WorldCanvas.css";

const WorldCanvas = ({ objects, updateObjectPosition }) => {
  console.log('WorldCanvas render, objects:', objects);

  const renderEmoji = (type) => {
    switch (type) {
      case 'tree': return '🌳';
      case 'house': return '🏠';
      case 'cloud': return '☁️';
      case 'sun': return '☀️';
      case 'star': return '⭐';
      default: return '❓';
    }
  };

  return (
    <div className="world-canvas">
      {objects && objects.map((obj) => (
        <div
          key={obj.id}
          className="world-object"
          style={{
            position: 'absolute',
            left: `${obj.x}px`,
            top: `${obj.y}px`,
            fontSize: '2rem',
            userSelect: 'none',
            zIndex: 2
          }}
        >
          {renderEmoji(obj.type)}
        </div>
      ))}
    </div>
  );
};

export default WorldCanvas;
