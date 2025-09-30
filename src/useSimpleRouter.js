import React from 'react';

const DEFAULT_ROUTE = '/';

function getPathname() {
  if (typeof window === 'undefined') return DEFAULT_ROUTE;
  return window.location.pathname || DEFAULT_ROUTE;
}

export function useSimpleRouter() {
  const [path, setPath] = React.useState(getPathname);

  React.useEffect(() => {
    const handlePopState = () => {
      setPath(getPathname());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = React.useCallback(
    nextPath => {
      if (typeof window === 'undefined') return;
      if (!nextPath || nextPath === path) {
        setPath(nextPath || DEFAULT_ROUTE);
        return;
      }
      window.history.pushState({}, '', nextPath);
      setPath(nextPath);
    },
    [path]
  );

  return { path, navigate };
}
