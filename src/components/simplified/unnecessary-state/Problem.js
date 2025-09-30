import React from 'react';

const UnnecessaryStateProblem = () => {
  const [count, setCount] = React.useState(0);
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Issue: Timer state lives here, so the entire component re-renders every second */}
      <p>Current time: {time.toLocaleTimeString()}</p>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
};

export default UnnecessaryStateProblem;
