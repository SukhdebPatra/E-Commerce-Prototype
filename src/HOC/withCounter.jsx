import { useCallback, useState } from "react";

const WithCounter = (WrappedComponent) => {
  return function EnhancedComponent(props) {
    const [count, setCount] = useState(0);

    // console.log(props);

    const increment = useCallback(() => {
      setCount((pre) => pre + 1);
    });
    // const increment = () => setCount(count + 1);
    return <WrappedComponent count={count} increment={increment} {...props} />;
  };
};

export default WithCounter;
