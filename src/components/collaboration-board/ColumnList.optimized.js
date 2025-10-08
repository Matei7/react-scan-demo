import React from 'react';
import ColumnOptimized from './Column.optimized';

const ColumnListOptimized = React.memo(({ columns, columnTasks, onReassign, highlightedTaskId }) => {
  // Fix: receive pre-grouped memoized data so each column re-renders only when its bucket updates
  console.log('ColumnList render (optimized)');

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
      {columns.map(column => (
        <ColumnOptimized
          key={column.id}
          title={column.title}
          tasks={columnTasks.get(column.id) ?? []}
          onReassign={onReassign}
          highlightedTaskId={highlightedTaskId}
        />
      ))}
    </div>
  );
});

export default ColumnListOptimized;
