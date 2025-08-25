import axios from "axios";
import { useCallback, useEffect, useState } from "react";

export const WithApiData = (WrappedComponent, url) => {
  return function EnhancedComponent(props) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    const getData = () => {
      setLoading(true);
      axios
        .get(url)
        .then((res) => {
          console.log(res.data);
          setData(res.data);
          setLoading(false)
        })
        .catch((err) => {
          console.error("Api Error", err);
          setError(err);
          setLoading(false);
        });
    };
    useEffect(() => {
      getData();
    }, []);

    return (
      <WrappedComponent
        data={data}
        error={error}
        loading={loading}
        {...props}
      />
    );
  };
};
