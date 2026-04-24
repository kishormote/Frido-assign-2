import { startTransition, useEffect, useState } from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProductGrid from "./components/ProductGrid";
import { fetchProducts } from "./api/shopify";
import { filterProductsByMode } from "./utils/productAudience";

const MODE_CONTENT = {
  single: {
    eyebrow: "Single Mode",
    heading: "A composed storefront that feels premium, quick, and intentional.",
    description:
      "The toggle keeps the experience fast and polished while the cards surface every field returned by Shopify in a cleaner, more formal layout.",
    summary: "Solo discovery flow with softer motion",
  },
  couple: {
    eyebrow: "Couple Mode",
    heading: "A richer, higher-contrast state built for shared gifting moments.",
    description:
      "The hero, surface tones, and card accents all shift together so the transition feels snappy like a quick-commerce mode switch, not like a full page reload.",
    summary: "Shared gifting flow with bolder contrast",
  },
};

export default function App() {
  const [mode, setMode] = useState("single");
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      setIsLoading(true);
      const data = await fetchProducts();

      if (!isMounted) {
        return;
      }

      setProducts(data || []);
      setIsLoading(false);
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  function handleModeChange(nextMode) {
    if (nextMode === mode) {
      return;
    }

    startTransition(() => {
      setMode(nextMode);
    });
  }

  const activeContent = MODE_CONTENT[mode];
  const visibleProducts = filterProductsByMode(products, mode);

  return (
    <div className="app-shell" data-mode={mode}>
      <div className="ambient ambient--left" aria-hidden="true" />
      <div className="ambient ambient--right" aria-hidden="true" />

      <div className="page-shell">
        <Navbar mode={mode} setMode={handleModeChange} />
        <Hero mode={mode} />

        <main className="content-shell">
          <section className="section-heading">
            <div>
              <span className="section-heading__eyebrow">
                {activeContent.eyebrow}
              </span>
              <h2>{activeContent.heading}</h2>
              <p>{activeContent.description}</p>
            </div>

            <div className="section-heading__summary">
              <span>
                {visibleProducts.length} of {products.length} Shopify products
                match {mode} mode
              </span>
              <strong>{activeContent.summary}</strong>
            </div>
          </section>

          <ProductGrid
            isLoading={isLoading}
            mode={mode}
            products={visibleProducts}
            totalProducts={products.length}
          />
        </main>
      </div>
    </div>
  );
}
