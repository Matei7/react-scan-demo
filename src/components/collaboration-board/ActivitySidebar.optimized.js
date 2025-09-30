import React from 'react';

const ActivitySidebarOptimized = React.memo(({ items }) => {
  console.log('ActivitySidebar render (optimized)');

  return (
    <aside className="card" style={{ minWidth: '240px' }}>
      <h3>Recent syncs</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {items.map(item => (
          <li key={item.id}>
            <strong>{item.time}</strong>
            <p style={{ margin: 0 }}>{item.summary}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
});

export default ActivitySidebarOptimized;
