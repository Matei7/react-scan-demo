import React from 'react';
import './App.css';
import Home from './pages/Home';
import SimplifiedRepros from './pages/SimplifiedRepros';
import WorkflowIndex from './pages/workflows/WorkflowIndex';
import AnalyticsWorkflow from './pages/workflows/AnalyticsWorkflow';
import MegaFormWorkflow from './pages/workflows/MegaFormWorkflow';
import CollaborationWorkflow from './pages/workflows/CollaborationWorkflow';
import { useSimpleRouter } from './useSimpleRouter';

const routeTable = [
  { path: '/', Component: Home },
  { path: '/workflows', Component: WorkflowIndex },
  { path: '/workflows/analytics', Component: AnalyticsWorkflow },
  { path: '/workflows/mega-form', Component: MegaFormWorkflow },
  { path: '/workflows/collaboration', Component: CollaborationWorkflow },
  { path: '/simplified', Component: SimplifiedRepros },
];

const navLinks = [
  { label: 'Overview', path: '/', match: path => path === '/' },
  { label: 'Workflows hub', path: '/workflows', match: path => path === '/workflows' },
  { label: 'Analytics workflow', path: '/workflows/analytics', match: path => path === '/workflows/analytics' },
  { label: 'Mega form workflow', path: '/workflows/mega-form', match: path => path === '/workflows/mega-form' },
  { label: 'Collaboration workflow', path: '/workflows/collaboration', match: path => path === '/workflows/collaboration' },
  { label: 'Simplified reproductions', path: '/simplified', match: path => path.startsWith('/simplified') },
];

const findRoute = path => routeTable.find(route => route.path === path);

function App() {
  const { path, navigate } = useSimpleRouter();
  const activeRoute = findRoute(path) || routeTable[0];

  React.useEffect(() => {
    if (!findRoute(path)) {
      navigate(routeTable[0].path);
    }
  }, [path, navigate]);

  const CurrentPage = activeRoute.Component;

  return (
    <div className="App">
      <header className="top-bar">
        <div className="brand">
          <span role="img" aria-label="spark">✨</span> React Scan demo gallery
        </div>
        <nav className="main-nav">
          {navLinks.map(link => {
            const isActive = link.match(path);
            return (
              <button
                key={link.path}
                type="button"
                className={isActive ? 'nav-link nav-link--active' : 'nav-link'}
                onClick={() => navigate(link.path)}
              >
                {link.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="layout">
        <CurrentPage onNavigate={navigate} />
      </main>
    </div>
  );
}

export default App;
