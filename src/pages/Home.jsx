import { useEffect, useState } from "react";
import { fetchProducts } from "../api/shopify";

function Home({ mode }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await fetchProducts();
      setProducts(data || []);
    }
    load();
  }, []);

  return (
    <div>
      {products.map((item) => (
        <div key={item.node.id}>
          <h3>{item.node.title}</h3>
        </div>
      ))}
    </div>
  );
}

export default Home;