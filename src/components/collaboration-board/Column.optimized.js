import React from 'react';
import TaskCardOptimized from './TaskCard.optimized';

const ColumnOptimized = React.memo(({ title, tasks, onReassign, highlightedTaskId }) => {
  console.log(`Column render (optimized) ${title}`);

  return (
    <section className="card" style={{ gap: '0.75rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>{title}</h3>
        <span>{tasks.length}</span>
      </header>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {tasks.slice(0, 4).map(task => (
          <TaskCardOptimized
            key={task.id}
            task={task}
            onReassign={onReassign}
            isHighlighted={highlightedTaskId === task.id}
          />
        ))}
      </div>
      <small>Showing 4 of {tasks.length} cards</small>
    </section>
  );
});

export default ColumnOptimized;
