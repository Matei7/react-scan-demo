import React from 'react';
import { activityLog, transactions } from './data';
import ActivityPanel from './ActivityPanel';
import DealsTable from './DealsTable';
import FilterBar from './FilterBar';
import SummaryPanel from './SummaryPanel';

const AnalyticsDashboard = () => {
  const [query, setQuery] = React.useState('');
  const [status, setStatus] = React.useState('all');
  const [lastSync, setLastSync] = React.useState(() => new Date());
  const [isSyncing, setIsSyncing] = React.useState(false);

  React.useEffect(() => {
    let intervalId;
    let timeoutId;
    const runSync = () => {
      setIsSyncing(true);
      timeoutId = window.setTimeout(() => {
        setLastSync(new Date());
        setIsSyncing(false);
      }, 900);
    };

    runSync();
    intervalId = window.setInterval(runSync, 7000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  const filteredDeals = transactions.filter(deal => {
    const matchesStatus = status === 'all' || deal.status === status;
    const matchesQuery = query.length === 0 || deal.owner.toLowerCase().includes(query.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="example analytics-dashboard">
      <h2>Analytics dashboard (inefficient)</h2>
      <FilterBar
        query={query}
        onQueryChange={setQuery}
        status={status}
        onStatusChange={setStatus}
      />
      <div className={isSyncing ? 'sync-status sync-status--active' : 'sync-status'}>
        <span className="sync-dot" aria-hidden="true" />
        <span>{isSyncing ? 'Syncing metrics…' : `Last sync ${lastSync.toLocaleTimeString()}`}</span>
      </div>
      {/* Issue: SummaryPanel + ActivityPanel re-render on every keystroke and during sync pulses despite stable inputs */}
      <div className="grid">
        <div className={isSyncing ? 'card-wrapper is-syncing' : 'card-wrapper'}>
          <SummaryPanel data={transactions} />
        </div>
        <DealsTable records={filteredDeals} />
        <ActivityPanel events={activityLog} />
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
