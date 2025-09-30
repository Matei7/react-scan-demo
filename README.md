# React Scan Demo Gallery

A curated set of React components that intentionally showcase rendering pitfalls and their optimized counterparts. Use this project to run live walkthroughs with [React Scan](https://github.com/react-scan/react-scan) and demonstrate how the inspector flags noisy renders, context churn, and state management wins.

## Quick start

```bash
npm install
npm run start       # plain CRA dev server
npm run scan        # dev server launched through react-scan
```

> The `scan` script expects `react-scan` to be available globally (`npm install -g react-scan`) or somewhere on your PATH. It simply wraps `npm run start`, so all CRA environment variables continue to work.

## What to demo

**Complex workflows**
- `AnalyticsDashboard` / `AnalyticsDashboardOptimized`: heavy summary math plus large tables to highlight memoized derived data.
- `MegaForm` / `MegaFormOptimized`: a monolithic settings form versus a reducer-based layout with stable field handlers.
- `CollaborationBoard` / `CollaborationBoardOptimized`: a cross-team Kanban board with derived statistics, activity sidebars, and nested cards.

Each workflow lives in its own folder under `src/components/` (for example `analytics-dashboard/FilterBar.js`, `collaboration-board/Column.optimized.js`). This makes it easy to jump straight to the subcomponent React Scan flags during a presentation.

**Simplified reproductions**
All small repros are grouped in `src/components/simplified/`:

- `object-prop`: `ObjectPropProblem` vs `ObjectPropSolution` — inline object literal versus memoized data.
- `function-prop`: `FunctionPropProblem` vs `FunctionPropSolution` — inline callback versus `useCallback`.
- `no-memo`: `NoMemoProblem` vs `NoMemoSolution` — uncontrolled child versus `React.memo`.
- `unnecessary-state`: `UnnecessaryStateProblem` vs `UnnecessaryStateSolution` — colocated ticking state versus derived state extracted to a child.
- `frequent-context`: `ChattyTheme` — context churn forcing passive children to re-render.

The UI (`src/App.js`) renders each pair side-by-side inside compact grids so you can drag either tile into React Scan and immediately compare the render waterfall.

## Production build

```bash
npm run build
```

Builds an optimized bundle that you can host or capture for screen recordings.

---

Questions, tweaks, or new scenarios you want covered? Open an issue or extend the gallery with your own components.
