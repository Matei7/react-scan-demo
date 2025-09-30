import React from 'react';
import ActivitySidebar from './ActivitySidebar';
import BoardToolbar from './BoardToolbar';
import ColumnList from './ColumnList';
import { activityFeed, columns, tasks } from './data';
import { calculateFocusStats } from './metrics';

const CollaborationBoard = () => {
  const [team, setTeam] = React.useState('Platform');
  const [onlyDelayed, setOnlyDelayed] = React.useState(false);
  const [highlightedTaskId, setHighlightedTaskId] = React.useState(null);

  const stats = calculateFocusStats(tasks, team);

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

  return (
    <div className="example collaboration-board" style={{ gap: '1.5rem' }}>
      <h2>Collaboration board (thrashy)</h2>
      <BoardToolbar
        team={team}
        onTeamChange={value => setTeam(value)}
        onlyDelayed={onlyDelayed}
        onDelayedToggle={value => setOnlyDelayed(value)}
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
          <ColumnList
            columns={columns}
            tasks={tasks}
            team={team}
            onlyDelayed={onlyDelayed}
            onReassign={payload => console.log('Reassign requested', payload)}
            highlightedTaskId={highlightedTaskId}
          />
        </div>
        <ActivitySidebar items={activityFeed.slice(0, 6)} />
      </div>
    </div>
  );
};

export default CollaborationBoard;
