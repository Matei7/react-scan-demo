import React from 'react';

const MemoChild = React.memo(({ text }) => {
  console.log('MemoChild render (solution)');
  return <div>{text}</div>;
});

const NoMemoSolution = () => {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      {/* Solution: React.memo prevents unnecessary rerenders */}
      <MemoChild text="Hello" />
    </div>
  );
};

export default NoMemoSolution;
