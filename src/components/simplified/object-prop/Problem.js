import React from 'react';

const ObjectChild = ({ data }) => {
  console.log('ObjectChild render (problem)');
  return <div>{data.value}</div>;
};

const ObjectPropProblem = () => {
  const [count, setCount] = React.useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      {/* Issue: Passing an inline object literal causes needless child rerenders */}
      <ObjectChild data={{ value: 'hello' }} />
    </div>
  );
};

export default ObjectPropProblem;
