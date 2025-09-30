import React from 'react';

const cards = [
  {
    title: 'Analytics dashboard',
    description: 'Shows how heavy derived calculations and table filtering benefit from memoization.',
    path: '/workflows/analytics',
  },
  {
    title: 'Team settings form',
    description: 'Demonstrates splitting handlers and derived state to calm a monolithic form.',
    path: '/workflows/mega-form',
  },
  {
    title: 'Collaboration board',
    description: 'Highlights nested list churn and memoized selectors for Kanban-style boards.',
    path: '/workflows/collaboration',
  },
];

const WorkflowIndex = ({ onNavigate }) => {
  return (
    <div className="page">
      <section className="example-group">
        <header className="section-header">
          <h1>Complex workflows</h1>
          <p>Select a workflow pair to load the full-sized reproduction in isolation.</p>
        </header>

        <div className="quick-grid">
          {cards.map(card => (
            <article className="card tile" key={card.path}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <button type="button" onClick={() => onNavigate(card.path)}>
                Open workflow
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default WorkflowIndex;
