import { Link } from 'react-router-dom';
import { ProductCard } from '@/components/ProductCard';
import { useWishlist } from '@/features/wishlist';
import { productsData } from '@/data/products';
import styles from './Wishlist.module.css';

export function Wishlist() {
  const { items } = useWishlist();

  const wishlistProducts = items
    .map((item) => productsData.find((p) => p.id === item.productId))
    .filter((p): p is typeof productsData[0] => p !== undefined);

  if (wishlistProducts.length === 0) {
    return (
      <main className={styles.wishlist}>
        <div className="container">
          <h1 className={styles.title}>My Wishlist</h1>
          <div className={styles.empty}>
            <p>Your wishlist is empty</p>
            <Link to="/" className={styles.continueShopping}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.wishlist}>
      <div className="container">
        <h1 className={styles.title}>My Wishlist</h1>
        <p className={styles.count}>
          {wishlistProducts.length} item{wishlistProducts.length !== 1 ? 's' : ''}
        </p>
        <div className={styles.grid}>
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}

