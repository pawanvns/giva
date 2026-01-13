import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Carousel } from '@/components/Carousel';
import { ProductCard } from '@/components/ProductCard';
import { CategoryCarousel } from '@/components/CategoryCarousel';
import { bannersData } from '@/data/banners';
import { categoriesData } from '@/data/categories';
import { collectionsData } from '@/data/collections';
import { productsData } from '@/data/products';
import { newsletterAPI, ApiError } from '@/lib/api';
import { useToast } from '@/features/toast';
import styles from './Home.module.css';

export function Home() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();
  const mainCategories = categoriesData?.filter((cat) => !cat.parentId) || [];
  const trendingProducts = productsData
    .filter((p) => p.badges?.includes('trending'))
    .slice(0, 8);
  const budgetProducts = productsData
    .filter((p) => p.price < 1999)
    .slice(0, 8);


  return (
    <main className={styles.home}>
      {/* Hero Carousel */}
      <section className={styles.hero}>
        <Carousel autoPlay interval={5000}>
          {bannersData.map((banner) => (
            <div key={banner.id} className={styles.bannerSlide}>
              <img
                src={banner.image}
                alt={banner.title}
                className={styles.bannerImage}
                loading="eager"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  console.error('Failed to load banner image:', banner.image);
                  if (!target.src.includes('placeholder.svg')) {
                    target.src = '/images/placeholder.svg';
                  }
                }}
                onLoad={() => {
                  console.log('Banner image loaded:', banner.image);
                }}
              />
              <div className={styles.bannerContent}>
                <h2 className={styles.bannerTitle}>{banner.title}</h2>
                {banner.subtitle && (
                  <p className={styles.bannerSubtitle}>{banner.subtitle}</p>
                )}
                {banner.link && (
                  <Link to={banner.link} className={styles.bannerCta}>
                    {banner.cta || 'Shop Now'}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </Carousel>
      </section>

      {/* Shop by Category */}
      <section className={styles.section}>
        <div className="container">
          <CategoryCarousel categories={mainCategories} />
        </div>
      </section>

      {/* Featured Collections */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Featured Collections</h2>
          <div className={styles.collectionGrid}>
            {collectionsData.slice(0, 4).map((collection) => (
              <Link
                key={collection.id}
                to={`/collection/${collection.slug}`}
                className={styles.collectionCard}
              >
                <img
                  src={collection.image}
                  alt={collection.name}
                  className={styles.collectionImage}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('placeholder.svg')) {
                      target.src = '/images/placeholder.svg';
                    }
                  }}
                />
                <div className={styles.collectionContent}>
                  <h3 className={styles.collectionName}>{collection.name}</h3>
                  <p className={styles.collectionDescription}>
                    {collection.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Now */}
      {trendingProducts.length > 0 && (
        <section className={styles.section}>
          <div className="container">
            <h2 className={styles.sectionTitle}>Trending Now</h2>
            <div className={styles.productGrid}>
              {trendingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Under ₹1999 */}
      {budgetProducts.length > 0 && (
        <section className={styles.section}>
          <div className="container">
            <h2 className={styles.sectionTitle}>Under ₹1999</h2>
            <div className={styles.productGrid}>
              {budgetProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* USPs */}
      <section className={styles.usps}>
        <div className="container">
          <div className={styles.uspsGrid}>
            <div className={styles.usp}>
              <span className={styles.uspIcon}>✓</span>
              <h3>Hypoallergenic</h3>
              <p>Safe for sensitive skin</p>
            </div>
            <div className={styles.usp}>
              <span className={styles.uspIcon}>★</span>
              <h3>925 Sterling Silver</h3>
              <p>Premium quality materials</p>
            </div>
            <div className={styles.usp}>
              <span className={styles.uspIcon}>🛡️</span>
              <h3>6-Month Warranty</h3>
              <p>Quality guaranteed</p>
            </div>
            <div className={styles.usp}>
              <span className={styles.uspIcon}>🚚</span>
              <h3>Fast Delivery</h3>
              <p>Quick and reliable shipping</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className={styles.newsletter}>
        <div className="container">
          <h2 className={styles.newsletterTitle}>Subscribe to Our Newsletter</h2>
          <p className={styles.newsletterText}>
            Get updates on new collections and exclusive offers
          </p>
          <form
            className={styles.newsletterForm}
            onSubmit={async (e) => {
              e.preventDefault();
              if (!email.trim()) {
                showToast('Please enter your email address', 'error');
                return;
              }

              setIsSubmitting(true);
              try {
                await newsletterAPI.subscribe(email);
                showToast('Successfully subscribed to newsletter!', 'success');
                setEmail('');
              } catch (error) {
                const apiError = error as ApiError;
                showToast(
                  apiError.message || 'Failed to subscribe. Please try again.',
                  'error'
                );
              } finally {
                setIsSubmitting(false);
              }
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className={styles.newsletterInput}
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isSubmitting}
            />
            <button
              type="submit"
              className={styles.newsletterButton}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

