import React from 'react';
import { teams } from './data';

const BoardToolbarOptimized = React.memo(({ team, onTeamChange, onlyDelayed, onDelayedToggle }) => (
  <div className="filters">
    <label>
      Squad focus
      <select value={team} onChange={event => onTeamChange(event.target.value)}>
        {teams.map(option => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
    <label className="field" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.5rem' }}>
      <input type="checkbox" checked={onlyDelayed} onChange={event => onDelayedToggle(event.target.checked)} />
      Show only delayed
    </label>
  </div>
));

export default BoardToolbarOptimized;
