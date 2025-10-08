import React from 'react';

const NumberFieldOptimized = React.memo(({ label, field, value, dispatch }) => {
  // Fix: memoized number handler prevents quota slider churn during derived calculations
  console.log(`${label} number render (optimized)`);
  const handleChange = React.useCallback(event => {
    dispatch({ type: 'update', field, value: Number(event.target.value) });
  }, [dispatch, field]);

  return (
    <label className="field">
      {label}
      <input type="number" value={value} onChange={handleChange} />
    </label>
  );
});

export default NumberFieldOptimized;
