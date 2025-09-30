import React from 'react';

const PlainChild = ({ text }) => {
  console.log('PlainChild render (problem)');
  return <div>{text}</div>;
};

const NoMemoProblem = () => {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      {/* Issue: Child re-renders even though props never change */}
      <PlainChild text="Hello" />
    </div>
  );
};

export default NoMemoProblem;
