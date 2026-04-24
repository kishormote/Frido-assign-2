const DOMAIN = import.meta.env.VITE_SHOPIFY_DOMAIN;
const TOKEN = import.meta.env.VITE_SHOPIFY_TOKEN;

const PRODUCTS_QUERY = `
  {
    products(first: 20) {
      edges {
        node {
          id
          title
          tags
          images(first: 1) {
            edges {
              node {
                url
              }
            }
          }
          variants(first: 1) {
            edges {
              node {
                priceV2 {
                  amount
                }
                compareAtPriceV2 {
                  amount
                }
              }
            }
          }
        }
      }
    }
  }
`;

function normalizeProductEdge(edge) {
  return {
    ...edge,
    node: {
      ...edge.node,
      variants: {
        ...edge.node.variants,
        edges:
          edge.node.variants?.edges?.map((variantEdge) => ({
            ...variantEdge,
            node: {
              ...variantEdge.node,
              price: variantEdge.node.priceV2,
              compareAtPrice: variantEdge.node.compareAtPriceV2,
            },
          })) || [],
      },
    },
  };
}

export async function fetchProducts() {
  if (!DOMAIN || !TOKEN) {
    console.error(
      "Missing Shopify config. Add VITE_SHOPIFY_DOMAIN and VITE_SHOPIFY_TOKEN to your .env file."
    );
    return [];
  }

  try {
    const response = await fetch(`https://${DOMAIN}/api/2024-01/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": TOKEN,
      },
      body: JSON.stringify({ query: PRODUCTS_QUERY }),
    });

    const data = await response.json();

    if (!response.ok || data.errors) {
      console.error("Shopify API error:", data.errors || data);
      return [];
    }

    return data.data?.products?.edges?.map(normalizeProductEdge) || [];
  } catch (error) {
    console.error("Frontend fetch error:", error);
    return [];
  }
}
