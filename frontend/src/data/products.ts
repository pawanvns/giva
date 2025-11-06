import productsJson from './products.json';
import { Product } from '@/types';

export const productsData: Product[] = productsJson as Product[];

// Helper function to get products by category
export function getProductsByCategory(categorySlug: string): Product[] {
  return productsData.filter((p) => p.category === categorySlug);
}

// Helper function to get products by collection
export function getProductsByCollection(collectionSlug: string): Product[] {
  return productsData.filter((p) =>
    p.collections.includes(collectionSlug)
  );
}

// Helper function to get product by slug
export function getProductBySlug(slug: string): Product | undefined {
  return productsData.find((p) => p.slug === slug);
}

