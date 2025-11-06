import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { Badge } from '@/components/Badge';
import { Price } from '@/components/Price';
import { Rating } from '@/components/Rating';
import { useWishlist } from '@/features/wishlist';
import { useCart } from '@/features/cart';
import { useToast } from '@/features/toast';
import styles from './ProductCard.module.css';
import clsx from 'clsx';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { isInWishlist, toggleItem } = useWishlist();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const inWishlist = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product.id);
    showToast(
      inWishlist ? 'Removed from wishlist' : 'Added to wishlist',
      'success'
    );
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    addItem({ productId: product.id, quantity: 1 });
    showToast('Added to cart', 'success');
  };

  const imageSrc = product.images?.[imageIndex] || product.images?.[0] || '/images/placeholder.svg';

  return (
    <article
      className={clsx(styles.card, className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.slug}`} className={styles.link}>
        <div className={styles.imageContainer}>
          <img
            src={imageSrc}
            alt={product.title}
            className={styles.image}
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              if (!target.src.includes('placeholder.svg')) {
                target.src = '/images/placeholder.svg';
              }
            }}
          />
          {product.badges && product.badges.length > 0 && (
            <div className={styles.badges}>
              {product.badges.map((badge) => (
                <Badge key={badge} type={badge} />
              ))}
            </div>
          )}
          <div className={styles.actions}>
            <button
              className={clsx(styles.wishlistBtn, inWishlist && styles.active)}
              onClick={handleWishlistToggle}
              aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              {inWishlist ? '♥' : '♡'}
            </button>
            {!isOutOfStock && (
              <button
                className={styles.quickAddBtn}
                onClick={handleQuickAdd}
                aria-label="Quick add to cart"
              >
                Add to Cart
              </button>
            )}
          </div>
          {isOutOfStock && (
            <div className={styles.outOfStock}>
              <span>Out of Stock</span>
            </div>
          )}
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{product.title}</h3>
          {product.subtitle && (
            <p className={styles.subtitle}>{product.subtitle}</p>
          )}
          <Rating
            rating={product.rating}
            reviewsCount={product.reviewsCount}
            size="sm"
            className={styles.rating}
          />
          <Price
            price={product.price}
            mrp={product.mrp}
            className={styles.price}
          />
        </div>
      </Link>
    </article>
  );
}

