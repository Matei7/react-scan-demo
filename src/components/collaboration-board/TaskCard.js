import React from 'react';

const TaskCard = ({ task, onReassign, isHighlighted }) => {
  console.log(`TaskCard render ${task.id}`);

  const cardClass = isHighlighted ? 'card task-card task-card--highlight' : 'card task-card';

  return (
    <article className={cardClass} style={{ gap: '0.4rem', padding: '1rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between' }}>
        <strong>{task.id}</strong>
        <span>{task.owner}</span>
      </header>
      <p>{task.title}</p>
      <small>{task.dueInDays} days remaining · {task.comments} comments</small>
      {task.blocked && (
        <span style={{ color: '#dc2626', fontWeight: 600 }}>Blocked</span>
      )}
      <button type="button" onClick={() => onReassign({ id: task.id, team: task.team })}>
        Reassign
      </button>
    </article>
  );
};

export default TaskCard;
