import React from 'react';

const TaskCardOptimized = React.memo(({ task, onReassign }) => {
  console.log(`TaskCard render (optimized) ${task.id}`);

  const handleReassign = React.useCallback(() => {
    onReassign(task.id);
  }, [onReassign, task.id]);

  return (
    <article className="card" style={{ gap: '0.4rem', padding: '1rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between' }}>
        <strong>{task.id}</strong>
        <span>{task.owner}</span>
      </header>
      <p>{task.title}</p>
      <small>{task.dueInDays} days remaining · {task.comments} comments</small>
      {task.blocked && (
        <span style={{ color: '#dc2626', fontWeight: 600 }}>Blocked</span>
      )}
      <button type="button" onClick={handleReassign}>
        Reassign
      </button>
    </article>
  );
});

export default TaskCardOptimized;
