import React from 'react';

const TextFieldOptimized = React.memo(({ label, field, value, dispatch }) => {
  // Fix: field uses stable memoized change handler so React memo can skip unchanged siblings
  console.log(`${label} field render (optimized)`);
  const handleChange = React.useCallback(event => {
    dispatch({ type: 'update', field, value: event.target.value });
  }, [dispatch, field]);

  return (
    <label className="field">
      {label}
      <input value={value} onChange={handleChange} />
    </label>
  );
});

export default TextFieldOptimized;
