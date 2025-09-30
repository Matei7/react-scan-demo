import React from 'react';
import { activityLog, transactions } from './data';
import ActivityPanelOptimized from './ActivityPanel.optimized';
import DealsTableOptimized from './DealsTable.optimized';
import FilterBarOptimized from './FilterBar.optimized';
import SummaryPanelOptimized from './SummaryPanel.optimized';

const AnalyticsDashboardOptimized = () => {
  const [query, setQuery] = React.useState('');
  const [status, setStatus] = React.useState('all');

  const handleQueryChange = React.useCallback(value => {
    setQuery(value);
  }, []);

  const handleStatusChange = React.useCallback(value => {
    setStatus(value);
  }, []);

  const filteredDeals = React.useMemo(() => {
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
      <div className="grid">
        <SummaryPanelOptimized data={transactions} />
        <DealsTableOptimized records={filteredDeals} />
        <ActivityPanelOptimized events={activityLog} />
      </div>
    </div>
  );
};

export default AnalyticsDashboardOptimized;
