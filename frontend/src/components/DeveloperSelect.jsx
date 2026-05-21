import React from 'react';

const DeveloperSelect = ({ developers, selectedDev, onChange }) => {
  return (
    <select 
      className="developer-select" 
      value={selectedDev} 
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="" disabled>Select a developer...</option>
      {developers.map(dev => (
        <option key={dev.developer_id} value={dev.developer_id}>
          {dev.developer_name} ({dev.team_name} - {dev.level})
        </option>
      ))}
    </select>
  );
};

export default DeveloperSelect;
