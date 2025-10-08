import React from 'react';

const ToggleFieldOptimized = React.memo(({ label, field, value, dispatch }) => {
  // Fix: memoized checkbox handler keeps sibling toggles from rerendering
  console.log(`${label} toggle render (optimized)`);
  const handleChange = React.useCallback(event => {
    dispatch({ type: 'update', field, value: event.target.checked });
  }, [dispatch, field]);

  return (
    <label className="field">
      <input type="checkbox" checked={value} onChange={handleChange} />
      {label}
    </label>
  );
});

export default ToggleFieldOptimized;
