import React from 'react';

const NumberFieldOptimized = React.memo(({ label, field, value, dispatch }) => {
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
