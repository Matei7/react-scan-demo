import React from 'react';

const DealsTableOptimized = React.memo(({ records }) => {
  // Fix: table memo ensures filtered list only rerenders when records slice changes
  console.log('DealsTable render (optimized)');

  return (
    <section className="card">
      <h3>Filtered deals ({records.length})</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Department</th>
            <th>Owner</th>
            <th>Status</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {records.slice(0, 12).map(record => (
            <tr key={record.id}>
              <td>{record.id}</td>
              <td>{record.department}</td>
              <td>{record.owner}</td>
              <td>{record.status}</td>
              <td>${record.amount.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <small>Showing 12 of {records.length} matches</small>
    </section>
  );
});

export default DealsTableOptimized;
