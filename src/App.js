import React from 'react';
import './App.css';
import { AnalyticsDashboard, AnalyticsDashboardOptimized } from './components/analytics-dashboard';
import { CollaborationBoard, CollaborationBoardOptimized } from './components/collaboration-board';
import { MegaForm, MegaFormOptimized } from './components/mega-form';
import {
  ChattyTheme,
  FunctionPropProblem,
  FunctionPropSolution,
  NoMemoProblem,
  NoMemoSolution,
  ObjectPropProblem,
  ObjectPropSolution,
  UnnecessaryStateProblem,
  UnnecessaryStateSolution,
} from './components/simplified';

const simplifiedPairs = [
  {
    title: 'Object prop stability',
    items: [
      { title: 'Inline object prop', Component: ObjectPropProblem },
      { title: 'Memoized object prop', Component: ObjectPropSolution },
    ],
  },
  {
    title: 'Function prop stability',
    items: [
      { title: 'Inline function prop', Component: FunctionPropProblem },
      { title: 'Stable function prop', Component: FunctionPropSolution },
    ],
  },
  {
    title: 'Memoized children',
    items: [
      { title: 'Missing memo', Component: NoMemoProblem },
      { title: 'Memoized child', Component: NoMemoSolution },
    ],
  },
  {
    title: 'Derived state',
    items: [
      { title: 'Unnecessary state', Component: UnnecessaryStateProblem },
      { title: 'Derived state', Component: UnnecessaryStateSolution },
    ],
  },
];

const standaloneSimplified = [{ title: 'Chatty context provider', Component: ChattyTheme }];

const ExampleTile = ({ title, Component }) => (
  <article className="card tile">
    <h3>{title}</h3>
    <Component />
  </article>
);

function App() {
  return (
    <div className="App">
      <main className="layout">
        <header className="page-header">
          <h1>React Scan demo gallery</h1>
          <p>Drop these components into the inspector to showcase how React Scan surfaces wasted renders, noisy state, and memoization wins.</p>
        </header>

        <section className="example-group">
          <h2>Complex workflows</h2>
          <p>Three rich scenarios that generate plenty of render noise—perfect for live demos.</p>
          <div className="pair-grid">
            <AnalyticsDashboard />
            <AnalyticsDashboardOptimized />
          </div>
          <div className="pair-grid">
            <MegaForm />
            <MegaFormOptimized />
          </div>
          <div className="pair-grid">
            <CollaborationBoard />
            <CollaborationBoardOptimized />
          </div>
        </section>

        <section className="example-group">
          <h2>Simplified reproductions</h2>
          <p>Handy quick hits grouped by concept so you can contrast the problem and fix at a glance.</p>
          {simplifiedPairs.map(pair => (
            <div className="pair-grid compact" key={pair.title}>
              {pair.items.map(({ title, Component }) => (
                <ExampleTile key={title} title={title} Component={Component} />
              ))}
            </div>
          ))}
          <div className="quick-grid">
            {standaloneSimplified.map(({ title, Component }) => (
              <ExampleTile key={title} title={title} Component={Component} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
