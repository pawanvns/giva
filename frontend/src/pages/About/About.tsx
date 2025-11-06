import styles from './About.module.css';

export function About() {
  return (
    <main className={styles.about}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>About Aurora Jewel Co.</h1>
          <p className={styles.subtitle}>
            Crafting timeless elegance, one piece at a time.
          </p>
        </div>

        <div className={styles.content}>
          {/* Hero Section */}
          <section className={styles.hero}>
            <div className={styles.heroContent}>
              <h2 className={styles.heroTitle}>Our Story</h2>
              <p className={styles.heroText}>
                Founded with a passion for exquisite craftsmanship and timeless design, 
                Aurora Jewel Co. has been creating beautiful jewelry pieces that celebrate 
                life's most precious moments. We believe that every piece of jewelry tells 
                a story, and we're honored to be part of yours.
              </p>
              <p className={styles.heroText}>
                From our humble beginnings to becoming a trusted name in fine jewelry, 
                we've remained committed to quality, authenticity, and exceptional customer 
                service. Each piece in our collection is carefully curated and crafted 
                with attention to detail that reflects our dedication to excellence.
              </p>
            </div>
          </section>

          {/* Values */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Our Values</h2>
            <div className={styles.valuesGrid}>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>✨</div>
                <h3>Quality First</h3>
                <p>
                  We use only the finest materials and work with skilled artisans to ensure 
                  every piece meets our high standards of excellence.
                </p>
              </div>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>💎</div>
                <h3>Authenticity</h3>
                <p>
                  Every piece is genuine, certified, and sourced ethically. We believe in 
                  transparency and honesty in everything we do.
                </p>
              </div>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>❤️</div>
                <h3>Customer Care</h3>
                <p>
                  Your satisfaction is our priority. We're here to help you find the perfect 
                  piece and ensure you're happy with your purchase.
                </p>
              </div>
              <div className={styles.valueCard}>
                <div className={styles.valueIcon}>🌱</div>
                <h3>Sustainability</h3>
                <p>
                  We're committed to sustainable practices and ethical sourcing, ensuring 
                  our jewelry is beautiful for you and the planet.
                </p>
              </div>
            </div>
          </section>

          {/* Craftsmanship */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Our Craftsmanship</h2>
            <div className={styles.card}>
              <div className={styles.craftsmanshipContent}>
                <div className={styles.craftsmanshipText}>
                  <h3>Master Artisans</h3>
                  <p>
                    Our jewelry is crafted by master artisans with decades of experience. 
                    Each piece undergoes meticulous quality control to ensure it meets our 
                    exacting standards.
                  </p>
                  <h3>Traditional Techniques</h3>
                  <p>
                    We combine traditional jewelry-making techniques with modern technology 
                    to create pieces that are both timeless and contemporary.
                  </p>
                  <h3>Attention to Detail</h3>
                  <p>
                    From the initial design to the final polish, every step is carefully 
                    executed to create jewelry that you'll treasure for a lifetime.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Collections */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Our Collections</h2>
            <div className={styles.collectionsGrid}>
              <div className={styles.collectionCard}>
                <div className={styles.collectionIcon}>💍</div>
                <h3>Rings</h3>
                <p>
                  From elegant solitaires to intricate designs, our ring collection offers 
                  something for every occasion and style.
                </p>
              </div>
              <div className={styles.collectionCard}>
                <div className={styles.collectionIcon}>👂</div>
                <h3>Earrings</h3>
                <p>
                  Discover our stunning range of earrings, from classic studs to statement 
                  drops that add elegance to any outfit.
                </p>
              </div>
              <div className={styles.collectionCard}>
                <div className={styles.collectionIcon}>📿</div>
                <h3>Necklaces</h3>
                <p>
                  Our necklace collection features everything from delicate pendants to 
                  bold statement pieces that make a lasting impression.
                </p>
              </div>
              <div className={styles.collectionCard}>
                <div className={styles.collectionIcon}>💫</div>
                <h3>Bracelets</h3>
                <p>
                  Complete your look with our beautiful bracelets, available in various 
                  styles and materials to suit your personal taste.
                </p>
              </div>
            </div>
          </section>

          {/* Commitment */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Our Commitment to You</h2>
            <div className={styles.card}>
              <ul className={styles.commitmentList}>
                <li>
                  <strong>Lifetime Warranty:</strong> All our jewelry comes with a comprehensive 
                  warranty against manufacturing defects.
                </li>
                <li>
                  <strong>Certified Quality:</strong> Every piece is certified and comes with 
                  authenticity documentation.
                </li>
                <li>
                  <strong>Easy Returns:</strong> We offer a 30-day return policy for your peace 
                  of mind.
                </li>
                <li>
                  <strong>Expert Support:</strong> Our team of jewelry experts is always available 
                  to help you make the right choice.
                </li>
                <li>
                  <strong>Secure Shopping:</strong> Your personal and payment information is 
                  protected with industry-standard security.
                </li>
              </ul>
            </div>
          </section>

          {/* CTA */}
          <section className={styles.cta}>
            <h2>Join Our Journey</h2>
            <p>
              We're grateful for your trust and look forward to being part of your special moments. 
              Explore our collections and discover the perfect piece that speaks to you.
            </p>
            <div className={styles.ctaButtons}>
              <a href="/" className={styles.ctaButton}>
                Shop Now
              </a>
              <a href="/contact" className={styles.ctaButtonSecondary}>
                Contact Us
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

