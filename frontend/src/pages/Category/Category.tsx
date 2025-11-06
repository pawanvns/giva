import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { ProductCard } from '@/components/ProductCard';
import { Filters } from '@/components/Filters';
import { Sort, SortOption } from '@/components/Sort';
import { Pagination } from '@/components/Pagination';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ProductCardSkeleton } from '@/components/Skeletons';
import { getProductsByCategory, productsData } from '@/data/products';
import { categoriesData } from '@/data/categories';
import styles from './Category.module.css';

const ITEMS_PER_PAGE = 12;

export function Category() {
  const { slug } = useParams<{ slug: string }>();
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    priceRange: [0, 10000] as [number, number],
    metals: [] as string[],
    colors: [] as string[],
    occasions: [] as string[],
    styles: [] as string[],
    sizes: [] as string[],
    inStock: null as boolean | null,
  });

  const category = categoriesData.find((c) => c.slug === slug);
  const allProducts = slug ? getProductsByCategory(slug) : [];

  // Apply filters
  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      // Price range
      if (
        product.price < filters.priceRange[0] ||
        product.price > filters.priceRange[1]
      ) {
        return false;
      }

      // Stock
      if (filters.inStock === true && product.stock === 0) {
        return false;
      }

      // Other filters would go here based on product specs
      return true;
    });
  }, [allProducts, filters]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'newest':
        return sorted.sort((a, b) => {
          const aNew = a.badges?.includes('new') ? 1 : 0;
          const bNew = b.badges?.includes('new') ? 1 : 0;
          return bNew - aNew;
        });
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted;
    }
  }, [filteredProducts, sortBy]);

  // Paginate
  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    ...(category ? [{ label: category.name }] : []),
  ];

  if (!category) {
    return (
      <main className={styles.category}>
        <div className="container">
          <p>Category not found</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.category}>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} className={styles.breadcrumbs} />
        <h1 className={styles.title}>{category.name}</h1>
        {category.description && (
          <p className={styles.description}>{category.description}</p>
        )}

        <div className={styles.content}>
          <aside className={styles.sidebar}>
            <Filters
              products={allProducts}
              filters={filters}
              onFiltersChange={setFilters}
            />
          </aside>

          <div className={styles.main}>
            <div className={styles.toolbar}>
              <p className={styles.count}>
                {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''}
              </p>
              <Sort value={sortBy} onChange={setSortBy} />
            </div>

            {paginatedProducts.length > 0 ? (
              <>
                <div className={styles.grid}>
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    className={styles.pagination}
                  />
                )}
              </>
            ) : (
              <div className={styles.empty}>
                <p>No products found matching your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

