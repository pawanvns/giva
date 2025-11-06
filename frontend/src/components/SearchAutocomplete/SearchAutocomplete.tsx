import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { useDebounce } from '@/hooks/useDebounce';
import { formatCurrency } from '@/lib/currency';
import styles from './SearchAutocomplete.module.css';
import clsx from 'clsx';

interface SearchAutocompleteProps {
  products: Product[];
  onSearch: (query: string) => void;
  className?: string;
}

export function SearchAutocomplete({
  products,
  onSearch,
  className,
}: SearchAutocompleteProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const debouncedQuery = useDebounce(query, 300);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem('aurora-recent-searches');
    if (stored) {
      try {
        setRecentSearches(JSON.parse(stored));
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredProducts = debouncedQuery
    ? products.filter(
        (product) =>
          product.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          product.subtitle?.toLowerCase().includes(debouncedQuery.toLowerCase())
      )
    : [];

  const popularTerms = ['rings', 'earrings', 'necklaces', 'bracelets', 'men'];

  const handleSearch = (searchQuery: string) => {
    if (searchQuery.trim()) {
      const updated = [
        searchQuery,
        ...recentSearches.filter((s) => s !== searchQuery),
      ].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('aurora-recent-searches', JSON.stringify(updated));
    }
    setIsOpen(false);
    onSearch(searchQuery);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearch(query);
  };

  return (
    <div ref={containerRef} className={clsx(styles.container, className)}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search products..."
          className={styles.input}
          aria-label="Search products"
          aria-expanded={isOpen}
          aria-controls="search-results"
        />
        <button type="submit" className={styles.button} aria-label="Search">
          🔍
        </button>
      </form>

      {isOpen && (
        <div id="search-results" className={styles.results}>
          {query ? (
            filteredProducts.length > 0 ? (
              <>
                <div className={styles.section}>
                  <h3 className={styles.sectionTitle}>Products</h3>
                  <ul className={styles.list}>
                    {filteredProducts.slice(0, 5).map((product) => (
                      <li key={product.id}>
                        <Link
                          to={`/product/${product.slug}`}
                          className={styles.productItem}
                          onClick={() => setIsOpen(false)}
                        >
                          <img
                            src={product.images[0] || '/images/placeholder.jpg'}
                            alt={product.title}
                            className={styles.productImage}
                          />
                          <div className={styles.productInfo}>
                            <div className={styles.productTitle}>{product.title}</div>
                            <div className={styles.productPrice}>
                              {formatCurrency(product.price)}
                            </div>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {filteredProducts.length > 5 && (
                    <Link
                      to={`/search?q=${encodeURIComponent(query)}`}
                      className={styles.viewAll}
                      onClick={() => setIsOpen(false)}
                    >
                      View all {filteredProducts.length} results
                    </Link>
                  )}
                </div>
              </>
            ) : (
              <div className={styles.noResults}>No products found</div>
            )
          ) : (
            <>
              {recentSearches.length > 0 && (
                <div className={styles.section}>
                  <h3 className={styles.sectionTitle}>Recent Searches</h3>
                  <ul className={styles.list}>
                    {recentSearches.map((search, index) => (
                      <li key={index}>
                        <button
                          className={styles.searchItem}
                          onClick={() => handleSearch(search)}
                        >
                          {search}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Popular Searches</h3>
                <ul className={styles.list}>
                  {popularTerms.map((term) => (
                    <li key={term}>
                      <button
                        className={styles.searchItem}
                        onClick={() => handleSearch(term)}
                      >
                        {term}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

