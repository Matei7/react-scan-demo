import React from 'react';
import { statuses } from './data';

const FilterBarOptimized = React.memo(({ query, onQueryChange, status, onStatusChange }) => (
  // Fix: memoized navbar ensures input change does not trigger unnecessary renders
  <div className="filters">
    <label>
      Search deals
      <input
        placeholder="Start typing..."
        value={query}
        onChange={event => onQueryChange(event.target.value)}
      />
    </label>
    <label>
      Status
      <select value={status} onChange={event => onStatusChange(event.target.value)}>
        <option value="all">All</option>
        {statuses.map(option => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  </div>
));

export default FilterBarOptimized;
