import React from 'react';

const FunctionChild = ({ onClick }) => {
  console.log('FunctionChild render (problem)');
  return <button onClick={onClick}>Click me</button>;
};

const FunctionPropProblem = () => {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      {/* Issue: Inline function prop recreates the handler on every render */}
      <FunctionChild onClick={() => setCount(count + 1)} />
    </div>
  );
};

export default FunctionPropProblem;
