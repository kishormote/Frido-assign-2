import ProductCard from "./ProductCard";

function LoadingCard({ index }) {
  return (
    <article
      className="product-card product-card--skeleton"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="product-card__media skeleton-block" />
      <div className="product-card__body">
        <div className="skeleton-line skeleton-line--wide" />
        <div className="skeleton-line skeleton-line--mid" />
        <div className="product-card__facts">
          <div className="skeleton-block skeleton-block--fact" />
          <div className="skeleton-block skeleton-block--fact" />
          <div className="skeleton-block skeleton-block--fact" />
          <div className="skeleton-block skeleton-block--fact" />
        </div>
      </div>
    </article>
  );
}

export default function ProductGrid({
  isLoading,
  mode,
  products,
  totalProducts,
}) {
  if (isLoading) {
    return (
      <div className="product-grid">
        {Array.from({ length: 4 }).map((_, index) => (
          <LoadingCard key={index} index={index} />
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="empty-state">
        {totalProducts ? (
          <>
            <h3>No {mode} products matched</h3>
            <p>
              Shopify returned products, but none were marked for {mode} mode.
              Add a <code>{mode}</code> tag or use that word in the product
              title to include it in this toggle.
            </p>
          </>
        ) : (
          <>
            <h3>No products returned yet</h3>
            <p>
              Check the Shopify domain and storefront token, then reload to
              render the synced cards.
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <ProductCard
          key={product.node.id}
          index={index}
          mode={mode}
          product={product}
        />
      ))}
    </div>
  );
}
