import React from 'react';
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
} from '../components/simplified';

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

const SimplifiedRepros = () => {
  return (
    <div className="page">
      <section className="example-group">
        <header className="section-header">
          <h1>Simplified reproductions</h1>
          <p>Quick, minimal repros grouped by concept so you can contrast the problem and the fix at a glance.</p>
        </header>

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
    </div>
  );
};

export default SimplifiedRepros;
