import React from 'react';

const tips = [
  'Try toggling the filters while React Scan watches the analytics dashboard sync pulse.',
  'Use the collaboration board to showcase how memoized selectors calm nested lists.',
  'Drop a simplified repro into React Scan to explain an anti-pattern in under a minute.',
  'Remember: the optimized versions emit far fewer renders—highlight that delta in the report.',
];

const Home = ({ onNavigate }) => {
  const [tipIndex, setTipIndex] = React.useState(0);

  React.useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTipIndex(index => (index + 1) % tips.length);
    }, 5000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="page">
      <header className="page-header">
        <h1>React Scan demo gallery</h1>
        <p>
          Use this gallery to showcase how React Scan flags wasted renders, context churn, and memoization wins.
          Jump into the complex workflows for high-signal scenarios, or browse simplified reproductions for teaching moments.
        </p>
      </header>

      <div className="tip-banner" aria-live="polite">
        <span className="tip-dot" aria-hidden="true" />
        <span>{tips[tipIndex]}</span>
      </div>

      <section className="card intro-card">
        <h2>Pick a path</h2>
        <p>Select the view that best fits your presentation.</p>
        <div className="action-row">
          <button type="button" onClick={() => onNavigate('/workflows')}>
            Explore complex workflows
          </button>
          <button type="button" onClick={() => onNavigate('/simplified')}>
            Review simplified reproductions
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
