import React from 'react';

const ObjectChild = React.memo(({ data }) => {
  console.log('ObjectChild render (solution)');
  return <div>{data.value}</div>;
});

const ObjectPropSolution = () => {
  const [count, setCount] = React.useState(0);
  const data = React.useMemo(() => ({ value: 'hello' }), []);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      {/* Solution: Memoize the object literal so children stay stable */}
      <ObjectChild data={data} />
    </div>
  );
};

export default ObjectPropSolution;
