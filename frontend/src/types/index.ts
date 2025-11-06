export type BadgeType = 'new' | 'bestseller' | 'trending' | 'limited';

export type Product = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  category: string;
  collections: string[];
  price: number;
  mrp?: number;
  discountPercent?: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  options?: {
    size?: string[];
    finish?: ('silver' | 'gold' | 'rose')[];
  };
  stock: number;
  badges?: BadgeType[];
  specs?: Record<string, string>;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description?: string;
  image?: string;
  parentId?: string;
};

export type Collection = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  products?: string[]; // product IDs
};

export type Banner = {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
  cta?: string;
};

export type FAQ = {
  id: string;
  question: string;
  answer: string;
  category?: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
  selectedOptions?: {
    size?: string;
    finish?: string;
  };
};

export type WishlistItem = {
  productId: string;
  addedAt: string;
};
