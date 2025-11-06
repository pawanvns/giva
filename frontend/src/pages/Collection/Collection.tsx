import { useParams } from 'react-router-dom';
import { ProductCard } from '@/components/ProductCard';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { getProductsByCollection, productsData } from '@/data/products';
import { collectionsData } from '@/data/collections';
import styles from './Collection.module.css';

export function Collection() {
  const { slug } = useParams<{ slug: string }>();
  const collection = collectionsData.find((c) => c.slug === slug);
  const products = slug ? getProductsByCollection(slug) : [];

  if (!collection) {
    return (
      <main className={styles.collection}>
        <div className="container">
          <p>Collection not found</p>
        </div>
      </main>
    );
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Collections', href: '/collections' },
    { label: collection.name },
  ];

  return (
    <main className={styles.collection}>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} className={styles.breadcrumbs} />
        <div className={styles.header}>
          <img
            src={collection.image}
            alt={collection.name}
            className={styles.image}
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
            }}
          />
          <div className={styles.content}>
            <h1 className={styles.title}>{collection.name}</h1>
            <p className={styles.description}>{collection.description}</p>
          </div>
        </div>

        {products.length > 0 ? (
          <div className={styles.grid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <p>No products in this collection yet.</p>
          </div>
        )}
      </div>
    </main>
  );
}

