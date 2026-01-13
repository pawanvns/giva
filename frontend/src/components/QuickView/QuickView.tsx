import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/features/cart';
import { useWishlist } from '@/features/wishlist';
import { useToast } from '@/features/toast';
import { Product } from '@/types';
import { formatCurrency } from '@/lib/currency';
import styles from './QuickView.module.css';

interface QuickViewProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickView({ product, isOpen, onClose }: QuickViewProps) {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const { showToast } = useToast();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedFinish, setSelectedFinish] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setSelectedSize(product.options?.size?.[0] || '');
      setSelectedFinish(product.options?.finish?.[0] || '');
    }
  }, [product]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    if (!selectedSize && product.options?.size) {
      showToast('Please select a size', 'error');
      return;
    }
    if (!selectedFinish && product.options?.finish) {
      showToast('Please select a finish', 'error');
      return;
    }

    addItem(product.id, 1, {
      size: selectedSize,
      finish: selectedFinish,
    });
    showToast('Added to cart!', 'success');
  };

  const handleQuickBuy = () => {
    handleAddToCart();
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className={styles.content}>
          <div className={styles.imageSection}>
            <div className={styles.mainImage}>
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.title}
              />
            </div>
            {product.images.length > 1 && (
              <div className={styles.thumbnails}>
                {product.images.slice(0, 4).map((img, idx) => (
                  <button
                    key={idx}
                    className={`${styles.thumbnail} ${
                      selectedImage === idx ? styles.active : ''
                    }`}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img src={img} alt={`${product.title} ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.detailsSection}>
            <h2 className={styles.title}>{product.title}</h2>
            {product.subtitle && (
              <p className={styles.subtitle}>{product.subtitle}</p>
            )}

            <div className={styles.priceSection}>
              <span className={styles.price}>{formatCurrency(product.price)}</span>
              {product.mrp && product.mrp > product.price && (
                <>
                  <span className={styles.mrp}>{formatCurrency(product.mrp)}</span>
                  {product.discountPercent && (
                    <span className={styles.discount}>
                      {product.discountPercent}% OFF
                    </span>
                  )}
                </>
              )}
            </div>

            {product.rating > 0 && (
              <div className={styles.rating}>
                <span className={styles.stars}>
                  {'★'.repeat(Math.floor(product.rating))}
                  {'☆'.repeat(5 - Math.floor(product.rating))}
                </span>
                <span className={styles.ratingText}>
                  {product.rating} ({product.reviewsCount} reviews)
                </span>
              </div>
            )}

            {product.options?.size && (
              <div className={styles.optionGroup}>
                <label>Size</label>
                <div className={styles.options}>
                  {product.options.size.map((size) => (
                    <button
                      key={size}
                      className={`${styles.optionBtn} ${
                        selectedSize === size ? styles.selected : ''
                      }`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.options?.finish && (
              <div className={styles.optionGroup}>
                <label>Finish</label>
                <div className={styles.options}>
                  {product.options.finish.map((finish) => (
                    <button
                      key={finish}
                      className={`${styles.optionBtn} ${
                        selectedFinish === finish ? styles.selected : ''
                      }`}
                      onClick={() => setSelectedFinish(finish)}
                    >
                      {finish}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className={styles.stock}>
              {product.stock > 0 ? (
                <span className={styles.inStock}>
                  ✓ In Stock ({product.stock} available)
                </span>
              ) : (
                <span className={styles.outOfStock}>✗ Out of Stock</span>
              )}
            </div>

            <div className={styles.actions}>
              <button
                className={styles.addToCartBtn}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                Add to Cart
              </button>
              <button
                className={styles.buyNowBtn}
                onClick={handleQuickBuy}
                disabled={product.stock === 0}
              >
                Buy Now
              </button>
              <button
                className={`${styles.wishlistBtn} ${
                  isInWishlist(product.id) ? styles.active : ''
                }`}
                onClick={() => toggleItem(product.id)}
                aria-label="Add to wishlist"
              >
                {isInWishlist(product.id) ? '❤️' : '♡'}
              </button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              className={styles.viewFullBtn}
              onClick={onClose}
            >
              View Full Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

