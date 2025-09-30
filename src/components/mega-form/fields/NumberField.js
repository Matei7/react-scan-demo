import React from 'react';

const NumberField = ({ label, value, onChange }) => {
  console.log(`${label} number render`);
  return (
    <label className="field">
      {label}
      <input type="number" value={value} onChange={event => onChange(Number(event.target.value))} />
    </label>
  );
};

export default NumberField;
