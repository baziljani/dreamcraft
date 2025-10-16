import React from "react";
import "./Toolbar.css";

const Toolbar = ({ onSave, onReset, onNightMode, onHelp, isDarkMode }) => {
  return (
    <div className="toolbar">
      <button onClick={onSave} title="Save your world">
        💾 Save
      </button>
      <button onClick={onReset} title="Reset your world">
        🔄 Reset
      </button>
      <button onClick={onNightMode} title="Toggle night mode">
        {isDarkMode ? '☀️ Day Mode' : '🌙 Night Mode'}
      </button>
      <button onClick={onHelp} title="Show help">
        ❓ Help
      </button>
    </div>
  );
};

export default Toolbar;
