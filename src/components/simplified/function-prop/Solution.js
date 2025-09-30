import React from 'react';

const FunctionChild = React.memo(({ onClick }) => {
  console.log('FunctionChild render (solution)');
  return <button onClick={onClick}>Click me</button>;
});

const FunctionPropSolution = () => {
  const [count, setCount] = React.useState(0);
  const handleClick = React.useCallback(() => {
    setCount(value => value + 1);
  }, []);

  return (
    <div>
      <p>Count: {count}</p>
      {/* Solution: Stable callback keeps the child from rerendering */}
      <FunctionChild onClick={handleClick} />
    </div>
  );
};

export default FunctionPropSolution;
