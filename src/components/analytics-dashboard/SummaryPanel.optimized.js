import React from 'react';
import { calculateTotals } from './calculations';

const SummaryPanelOptimized = React.memo(({ data }) => {
  // Fix: wraps expensive calculation in useMemo so stable data skips rerenders
  console.log('SummaryPanel render (optimized)');
  const summary = React.useMemo(() => calculateTotals(data), [data]);

  return (
    <section className="card">
      <h3>Revenue summary</h3>
      <p>Total: ${summary.total.toLocaleString()}</p>
      <ul>
        {[...summary.departmentTotals.entries()].map(([department, value]) => (
          <li key={department}>{department}: ${value.toLocaleString()}</li>
        ))}
      </ul>
      <small>Entropy seed: {summary.entropy.toFixed(2)}</small>
    </section>
  );
});

export default SummaryPanelOptimized;
