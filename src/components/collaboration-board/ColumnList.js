import React from 'react';
import Column from './Column';

const ColumnList = ({ columns, tasks, team, onlyDelayed, onReassign, highlightedTaskId }) => {
  // Fix counterpart: this version still filters inline and shows why memoization matters
  console.log('ColumnList render');

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
      {columns.map(column => {
        const columnTasks = tasks.filter(task => {
          const matchesColumn = task.status === column.id;
          const matchesTeam = !team || task.team === team;
          const matchesDelay = !onlyDelayed || task.dueInDays <= 3 || task.blocked;
          return matchesColumn && matchesTeam && matchesDelay;
        });

        return (
          <Column
            key={column.id}
            title={column.title}
            tasks={columnTasks}
            onReassign={onReassign}
            highlightedTaskId={highlightedTaskId}
          />
        );
      })}
    </div>
  );
};

export default ColumnList;
