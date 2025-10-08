import React from 'react';
import ActivitySidebarOptimized from './ActivitySidebar.optimized';
import BoardToolbarOptimized from './BoardToolbar.optimized';
import ColumnListOptimized from './ColumnList.optimized';
import { activityFeed, columns, tasks } from './data';
import { calculateFocusStats } from './metrics';

const CollaborationBoardOptimized = () => {
  // Fix: memoized selectors + callbacks stop board churn while highlights rotate
  const [team, setTeam] = React.useState('Platform');
  const [onlyDelayed, setOnlyDelayed] = React.useState(false);
  const [highlightedTaskId, setHighlightedTaskId] = React.useState(null);

  const handleTeamChange = React.useCallback(value => {
    setTeam(value);
  }, []);

  const handleDelayedToggle = React.useCallback(value => {
    setOnlyDelayed(value);
  }, []);

  const stats = React.useMemo(() => calculateFocusStats(tasks, team), [team]);

  const columnTasks = React.useMemo(() => {
    const grouped = new Map(columns.map(column => [column.id, []]));

    for (let i = 0; i < tasks.length; i += 1) {
      const task = tasks[i];
      if (team && task.team !== team) {
        continue;
      }
      if (onlyDelayed && !(task.dueInDays <= 3 || task.blocked)) {
        continue;
      }

      const list = grouped.get(task.status);
      if (list) {
        list.push(task);
      }
    }

    return grouped;
  }, [team, onlyDelayed]);

  React.useEffect(() => {
    const relevantTasks = tasks.filter(task => {
      const matchesTeam = !team || task.team === team;
      const matchesDelay = !onlyDelayed || task.dueInDays <= 3 || task.blocked;
      return matchesTeam && matchesDelay;
    });

    if (!relevantTasks.length) {
      setHighlightedTaskId(null);
      return;
    }

    let index = 0;
    setHighlightedTaskId(relevantTasks[index].id);
    const intervalId = window.setInterval(() => {
      index = (index + 1) % relevantTasks.length;
      setHighlightedTaskId(relevantTasks[index].id);
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, [team, onlyDelayed]);

  const activityItems = React.useMemo(() => activityFeed.slice(0, 6), []);

  const handleReassign = React.useCallback(id => {
    console.log('Reassign requested', { id, team });
  }, [team]);

  return (
    <div className="example collaboration-board" style={{ gap: '1.5rem' }}>
      <h2>Collaboration board (optimized)</h2>
      <BoardToolbarOptimized
        team={team}
        onTeamChange={handleTeamChange}
        onlyDelayed={onlyDelayed}
        onDelayedToggle={handleDelayedToggle}
      />
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <section className="card">
            <h3>{team} focus snapshot</h3>
            <ul>
              <li>Active tracks: {stats.focus}</li>
              <li>Blocked: {stats.blocked}</li>
              <li>Due in 3 days: {stats.dueSoon}</li>
              <li>Entropy seed: {stats.micro}</li>
            </ul>
          </section>
          <ColumnListOptimized
            columns={columns}
            columnTasks={columnTasks}
            onReassign={handleReassign}
            highlightedTaskId={highlightedTaskId}
          />
        </div>
        <ActivitySidebarOptimized items={activityItems} />
      </div>
    </div>
  );
};

export default CollaborationBoardOptimized;
