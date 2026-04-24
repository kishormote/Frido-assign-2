const AUDIENCE_KEYWORDS = {
  single: [
    "single",
    "solo",
    "self",
    "self care",
    "self-care",
    "me time",
    "me-time",
    "individual",
    "personal",
  ],
  couple: [
    "couple",
    "couples",
    "pair",
    "duo",
    "partner",
    "partners",
    "shared",
    "together",
    "his and her",
    "his-and-her",
    "valentine",
    "romance",
    "romantic",
  ],
};

function normalize(value = "") {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function getProductText(product) {
  const title = normalize(product?.node?.title || "");
  const tags = (product?.node?.tags || []).map((tag) => normalize(tag));
  const combined = [title, ...tags].join(" ");

  return { combined, tags };
}

function getMatchedKeyword(product, audience) {
  const { combined, tags } = getProductText(product);

  return AUDIENCE_KEYWORDS[audience].find((keyword) => {
    const normalizedKeyword = normalize(keyword);
    return tags.includes(normalizedKeyword) || combined.includes(normalizedKeyword);
  });
}

export function getProductAudience(product) {
  const singleKeyword = getMatchedKeyword(product, "single");
  const coupleKeyword = getMatchedKeyword(product, "couple");

  if (singleKeyword && !coupleKeyword) {
    return "single";
  }

  if (coupleKeyword && !singleKeyword) {
    return "couple";
  }

  return "unassigned";
}

export function getProductAudienceLabel(product) {
  const audience = getProductAudience(product);

  if (audience === "single") {
    return "Single product";
  }

  if (audience === "couple") {
    return "Couple product";
  }

  return "Unassigned";
}

export function getProductAudienceReason(product) {
  const singleKeyword = getMatchedKeyword(product, "single");
  const coupleKeyword = getMatchedKeyword(product, "couple");

  if (singleKeyword && !coupleKeyword) {
    return `Matched "${singleKeyword}" from Shopify title or tags`;
  }

  if (coupleKeyword && !singleKeyword) {
    return `Matched "${coupleKeyword}" from Shopify title or tags`;
  }

  if (singleKeyword && coupleKeyword) {
    return "Matched both single and couple keywords";
  }

  return 'Add "single" or "couple" in Shopify title or tags';
}

export function filterProductsByMode(products, mode) {
  return products.filter((product) => getProductAudience(product) === mode);
}
