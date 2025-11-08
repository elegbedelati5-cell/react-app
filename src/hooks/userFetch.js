import { useEffect, useState } from "react";

const userFetch = (url) => {
  const [data, setData] = useState();
  const [error, setError] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetcher = async () => {
      try {
        const response = await fetch(url);
        if (response.ok) {
          const responseData = await response.json();
          setData(responseData);
        } else if (response.status === 404) {
            setError("invalid API endpoint url provided.")
        } else {
        setError('something went wrong');
        }
      } catch (error) {
        const errorVal = error.message;
        console.log("errorVal", errorVal)
        setError('somethng went wrong');
      }
      setLoading(false);
    };

    fetcher();
  }, [url]);

  return {data, error, loading}
};

export default userFetch;
