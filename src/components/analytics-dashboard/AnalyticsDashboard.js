import React from 'react';
import { activityLog, transactions } from './data';
import ActivityPanel from './ActivityPanel';
import DealsTable from './DealsTable';
import FilterBar from './FilterBar';
import SummaryPanel from './SummaryPanel';

const AnalyticsDashboard = () => {
  const [query, setQuery] = React.useState('');
  const [status, setStatus] = React.useState('all');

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
      {/* Issue: SummaryPanel + ActivityPanel re-render on every keystroke despite stable inputs */}
      <div className="grid">
        <SummaryPanel data={transactions} />
        <DealsTable records={filteredDeals} />
        <ActivityPanel events={activityLog} />
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
