import React from 'react';

const ActivityPanelOptimized = React.memo(({ events }) => {
  // Fix: memo keeps sidebar static when only filters change
  console.log('ActivityPanel render (optimized)');

  return (
    <section className="card">
      <h3>Workflow activity</h3>
      <ul>
        {events.slice(0, 8).map(event => (
          <li key={event.id}>{event.description}</li>
        ))}
      </ul>
    </section>
  );
});

export default ActivityPanelOptimized;
