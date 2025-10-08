import React from 'react';
import { activityLog, transactions } from './data';
import ActivityPanelOptimized from './ActivityPanel.optimized';
import DealsTableOptimized from './DealsTable.optimized';
import FilterBarOptimized from './FilterBar.optimized';
import SummaryPanelOptimized from './SummaryPanel.optimized';

const AnalyticsDashboardOptimized = () => {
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

  const handleQueryChange = React.useCallback(value => {
    // Fix: stabilize input handler so memoized children ignore keypress noise
    setQuery(value);
  }, []);

  const handleStatusChange = React.useCallback(value => {
    setStatus(value);
  }, []);

  const filteredDeals = React.useMemo(() => {
    // Fix: memoize derived list to avoid recomputing during sync pulses
    return transactions.filter(deal => {
      const matchesStatus = status === 'all' || deal.status === status;
      const matchesQuery = query.length === 0 || deal.owner.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [query, status]);

  return (
    <div className="example analytics-dashboard">
      <h2>Analytics dashboard (optimized)</h2>
      <FilterBarOptimized
        query={query}
        onQueryChange={handleQueryChange}
        status={status}
        onStatusChange={handleStatusChange}
      />
      <div className={isSyncing ? 'sync-status sync-status--active' : 'sync-status'}>
        <span className="sync-dot" aria-hidden="true" />
        <span>{isSyncing ? 'Syncing metrics…' : `Last sync ${lastSync.toLocaleTimeString()}`}</span>
      </div>
      <div className="grid">
        <div className={isSyncing ? 'card-wrapper is-syncing' : 'card-wrapper'}>
          <SummaryPanelOptimized data={transactions} />
        </div>
        <DealsTableOptimized records={filteredDeals} />
        <ActivityPanelOptimized events={activityLog} />
      </div>
    </div>
  );
};

export default AnalyticsDashboardOptimized;
