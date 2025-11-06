import { useSearchParams } from 'react-router-dom';
import { ProductCard } from '@/components/ProductCard';
import { productsData } from '@/data/products';
import styles from './Search.module.css';

export function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const filteredProducts = query
    ? productsData.filter(
        (product) =>
          product.title.toLowerCase().includes(query.toLowerCase()) ||
          product.subtitle?.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <main className={styles.search}>
      <div className="container">
        <h1 className={styles.title}>
          {query ? `Search Results for "${query}"` : 'Search Products'}
        </h1>

        {query && (
          <p className={styles.count}>
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
        )}

        {filteredProducts.length > 0 ? (
          <div className={styles.grid}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : query ? (
          <div className={styles.empty}>
            <p>No products found matching "{query}"</p>
          </div>
        ) : (
          <div className={styles.empty}>
            <p>Enter a search term to find products</p>
          </div>
        )}
      </div>
    </main>
  );
}

