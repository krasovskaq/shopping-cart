import { use, useEffect, useState } from "react";
import fetchAPI from "./api.js";

export default function useProducts(url) {
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState([]);
  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const products = await fetchAPI(url);
        setData(products);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  //   setData(
  //     products.forEach((item) => {
  //       {
  //         id: item.id;
  //       }
  //     }),
  //   );
  return { isLoading, error, data };
}
