import React from 'react';

const ToggleField = ({ label, value, onChange }) => {
  console.log(`${label} toggle render`);
  return (
    <label className="field">
      <input type="checkbox" checked={value} onChange={event => onChange(event.target.checked)} />
      {label}
    </label>
  );
};

export default ToggleField;
