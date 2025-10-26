// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Collection type
export interface Collection extends CosmicObject {
  type: 'collections';
  metadata: {
    name: string;
    description?: string;
    collection_image?: {
      url: string;
      imgix_url: string;
    };
  };
}

// Product type
export interface Product extends CosmicObject {
  type: 'products';
  metadata: {
    name: string;
    description: string;
    price: number;
    product_images?: Array<{
      url: string;
      imgix_url: string;
    }>;
    in_stock: boolean;
    collections?: Collection[] | string[];
  };
}

// Rating type for reviews
export interface Rating {
  key: string;
  value: string;
}

// Review type
export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    product: Product;
    reviewer_name: string;
    rating: Rating;
    review_text: string;
    verified_purchase: boolean;
  };
}

// API response type
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
}