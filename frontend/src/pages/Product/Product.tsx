import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ImageGallery } from '@/components/ImageGallery';
import { Price } from '@/components/Price';
import { Rating } from '@/components/Rating';
import { Badge } from '@/components/Badge';
import { AddToCart } from '@/components/AddToCart';
import { PincodeChecker } from '@/components/PincodeChecker';
import { ProductCard } from '@/components/ProductCard';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { getProductBySlug, productsData } from '@/data/products';
import { categoriesData } from '@/data/categories';
import { useWishlist } from '@/features/wishlist';
import { useToast } from '@/features/toast';
import styles from './Product.module.css';

export function Product() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isInWishlist, toggleItem } = useWishlist();
  const { showToast } = useToast();

  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <main className={styles.product}>
        <div className="container">
          <p>Product not found</p>
          <Link to="/">Go to Home</Link>
        </div>
      </main>
    );
  }

  const category = categoriesData.find((c) => c.slug === product.category);
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    ...(category
      ? [{ label: category.name, href: `/category/${category.slug}` }]
      : []),
    { label: product.title },
  ];

  const relatedProducts = productsData
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedFinish, setSelectedFinish] = useState<string>('');

  const handleWishlistToggle = () => {
    toggleItem(product.id);
    showToast(
      isInWishlist(product.id)
        ? 'Removed from wishlist'
        : 'Added to wishlist',
      'success'
    );
  };

  const handleBuyNow = () => {
    // Add to cart and navigate to checkout
    navigate('/checkout');
  };

  return (
    <main className={styles.product}>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} className={styles.breadcrumbs} />

        <div className={styles.content}>
          <div className={styles.gallery}>
            <ImageGallery images={product.images} alt={product.title} />
          </div>

          <div className={styles.details}>
            <div className={styles.header}>
              {product.badges && product.badges.length > 0 && (
                <div className={styles.badges}>
                  {product.badges.map((badge) => (
                    <Badge key={badge} type={badge} />
                  ))}
                </div>
              )}
              <h1 className={styles.title}>{product.title}</h1>
              {product.subtitle && (
                <p className={styles.subtitle}>{product.subtitle}</p>
              )}
            </div>

            <div className={styles.rating}>
              <Rating
                rating={product.rating}
                reviewsCount={product.reviewsCount}
              />
            </div>

            <div className={styles.price}>
              <Price price={product.price} mrp={product.mrp} size="lg" />
            </div>

            <div className={styles.sku}>
              <span>SKU: {product.id}</span>
            </div>

            {product.options && (
              <div className={styles.options}>
                {product.options.size && (
                  <div className={styles.option}>
                    <label className={styles.optionLabel}>
                      Size{' '}
                      {!selectedSize && (
                        <span className={styles.required}>*</span>
                      )}
                    </label>
                    <div className={styles.optionValues}>
                      {product.options.size.map((size) => (
                        <button
                          key={size}
                          className={`${styles.optionBtn} ${
                            selectedSize === size ? styles.active : ''
                          }`}
                          onClick={() => setSelectedSize(size)}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {product.options.finish && (
                  <div className={styles.option}>
                    <label className={styles.optionLabel}>Finish</label>
                    <div className={styles.optionValues}>
                      {product.options.finish.map((finish) => (
                        <button
                          key={finish}
                          className={`${styles.optionBtn} ${
                            selectedFinish === finish ? styles.active : ''
                          }`}
                          onClick={() => setSelectedFinish(finish)}
                        >
                          {finish}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className={styles.stock}>
              {product.stock > 0 ? (
                <span className={styles.inStock}>
                  ✓ In Stock ({product.stock} available)
                </span>
              ) : (
                <span className={styles.outOfStock}>Out of Stock</span>
              )}
            </div>

            <div className={styles.pincode}>
              <PincodeChecker />
            </div>

            <div className={styles.actions}>
              <AddToCart
                product={product}
                selectedOptions={{
                  size: selectedSize || undefined,
                  finish: selectedFinish || undefined,
                }}
              />
              <button
                className={styles.buyNowBtn}
                onClick={handleBuyNow}
                disabled={product.stock === 0}
              >
                Buy Now
              </button>
              <button
                className={`${styles.wishlistBtn} ${
                  isInWishlist(product.id) ? styles.active : ''
                }`}
                onClick={handleWishlistToggle}
                aria-label="Add to wishlist"
              >
                {isInWishlist(product.id) ? '♥' : '♡'}
              </button>
            </div>

            <div className={styles.accordions}>
              <details className={styles.accordion}>
                <summary className={styles.accordionSummary}>
                  Delivery Information
                </summary>
                <div className={styles.accordionContent}>
                  <p>
                    We offer standard shipping (3-5 business days) and express
                    shipping (2-3 business days) for select pincodes. Free
                    shipping on orders above ₹1999.
                  </p>
                </div>
              </details>

              <details className={styles.accordion}>
                <summary className={styles.accordionSummary}>
                  Returns & Exchanges
                </summary>
                <div className={styles.accordionContent}>
                  <p>
                    We offer a 30-day return policy. Items must be unused and
                    in original packaging. Please refer to our Returns page for
                    detailed information.
                  </p>
                </div>
              </details>

              <details className={styles.accordion}>
                <summary className={styles.accordionSummary}>Warranty</summary>
                <div className={styles.accordionContent}>
                  <p>
                    We offer a 6-month warranty against manufacturing defects.
                    This covers issues like stone falling out or metal defects.
                  </p>
                </div>
              </details>
            </div>

            <div className={styles.description}>
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className={styles.related}>
            <h2 className={styles.relatedTitle}>You May Also Like</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

