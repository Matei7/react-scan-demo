import React from 'react';

const Clock = () => {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return <p>Current time: {time.toLocaleTimeString()}</p>;
};

const UnnecessaryStateSolution = () => {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      {/* Solution: Isolate ticking state so the counter stays stable */}
      <Clock />
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

export default UnnecessaryStateSolution;
