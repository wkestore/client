import productFragment from "../fragments/product";

export const getProductQuery = /* GraphQL */ `
  query getProduct($handle: String!) {
    product(handle: $handle) {
      ...product
    }
  }
  ${productFragment}
`;

export const getArtworkMetafieldsQuery = /* GraphQL */ `
  query getArtworkMetafields($handle: String!) {
    product(handle: $handle) {
      metafields(
        identifiers: [
          { namespace: "wke", key: "medium" }
          { namespace: "wke", key: "dimensions" }
          { namespace: "wke", key: "year" }
          { namespace: "wke", key: "work_type" }
          { namespace: "wke", key: "edition" }
          { namespace: "wke", key: "framing" }
        ]
      ) {
        key
        value
      }
    }
  }
`;

export const getProductsQuery = /* GraphQL */ `
  query getProducts(
    $sortKey: ProductSortKeys
    $reverse: Boolean
    $query: String
  ) {
    products(sortKey: $sortKey, reverse: $reverse, query: $query, first: 100) {
      edges {
        node {
          ...product
        }
      }
    }
  }
  ${productFragment}
`;

export const getProductRecommendationsQuery = /* GraphQL */ `
  query getProductRecommendations($productId: ID!) {
    productRecommendations(productId: $productId) {
      ...product
    }
  }
  ${productFragment}
`;
