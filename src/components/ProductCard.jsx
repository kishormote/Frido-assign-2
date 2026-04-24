import {
  getProductAudienceLabel,
  getProductAudienceReason,
} from "../utils/productAudience";

function getNumericId(id) {
  return id?.split("/").pop() || "Unavailable";
}

export default function ProductCard({ index, mode, product }) {
  const p = product.node;
  const image = p.images.edges[0]?.node.url;
  const imageCount = p.images.edges.length;
  const variant = p.variants.edges[0]?.node;
  const variantCount = p.variants.edges.length;
  const price =
    variant?.priceV2?.amount || variant?.price?.amount || "Not available";
  const compare =
    variant?.compareAtPriceV2?.amount ||
    variant?.compareAtPrice?.amount ||
    "null";
  const tags = p.tags.length ? p.tags : [];
  const audienceLabel = getProductAudienceLabel(product);
  const audienceReason = getProductAudienceReason(product);
  const modeLabel = mode === "couple" ? "Couple mode active" : "Single mode active";

  return (
    <article
      className="product-card"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="product-card__media">
        {image ? (
          <img alt={p.title} loading="lazy" src={image} />
        ) : (
          <div className="image-fallback image-fallback--card">
            <span>{p.title.slice(0, 1)}</span>
          </div>
        )}

        <div className="product-card__badges">
          <span className="pill">{audienceLabel}</span>
          <span className="pill pill--muted">{variantCount} variant</span>
        </div>
      </div>

      <div className="product-card__body">
        <div className="product-card__header">
          <span className="product-card__eyebrow">Shopify Product</span>
          <h3>{p.title}</h3>
        </div>

        <dl className="product-card__facts">
          <div>
            <dt>GraphQL ID</dt>
            <dd>
              <code>{p.id}</code>
            </dd>
          </div>

          <div>
            <dt>Numeric ID</dt>
            <dd>{getNumericId(p.id)}</dd>
          </div>

          <div>
            <dt>Tags</dt>
            <dd>
              {tags.length ? (
                <div className="tag-row">
                  {tags.map((tag) => (
                    <span key={`${p.id}-${tag}`} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="muted-value">No tags</span>
              )}
            </dd>
          </div>

          <div>
            <dt>Image URL</dt>
            <dd>
              {image ? (
                <a
                  className="asset-link"
                  href={image}
                  rel="noreferrer"
                  target="_blank"
                >
                  {image}
                </a>
              ) : (
                <span className="muted-value">No image returned</span>
              )}
            </dd>
          </div>

          <div>
            <dt>PriceV2 Amount</dt>
            <dd>{price}</dd>
          </div>

          <div>
            <dt>Selected For</dt>
            <dd>{modeLabel}</dd>
          </div>

          <div>
            <dt>Matched By</dt>
            <dd>{audienceReason}</dd>
          </div>

          <div>
            <dt>CompareAtPriceV2</dt>
            <dd>{compare}</dd>
          </div>

          <div>
            <dt>Images Returned</dt>
            <dd>{imageCount}</dd>
          </div>

          <div>
            <dt>Variants Returned</dt>
            <dd>{variantCount}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
