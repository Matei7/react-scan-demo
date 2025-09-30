import React from 'react';

const TextField = ({ label, value, onChange }) => {
  console.log(`${label} field render`);
  return (
    <label className="field">
      {label}
      <input value={value} onChange={event => onChange(event.target.value)} />
    </label>
  );
};

export default TextField;
