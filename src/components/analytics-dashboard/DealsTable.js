import React from 'react';

const DealsTable = ({ records }) => {
  console.log('DealsTable render');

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
};

export default DealsTable;
