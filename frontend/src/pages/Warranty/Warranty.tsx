import styles from './Warranty.module.css';

export function Warranty() {
  return (
    <main className={styles.warranty}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Warranty Policy</h1>
          <p className={styles.subtitle}>
            Your peace of mind is our priority. Learn about our comprehensive warranty coverage.
          </p>
        </div>

        <div className={styles.content}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>What's Covered</h2>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Manufacturing Defects</h3>
              <p>
                All our jewelry comes with a lifetime warranty against manufacturing defects. 
                This includes issues such as:
              </p>
              <ul className={styles.list}>
                <li>Loose or missing stones</li>
                <li>Structural defects in the metal</li>
                <li>Faulty clasps, chains, or settings</li>
                <li>Plating defects (for plated items)</li>
                <li>Premature tarnishing or discoloration</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Warranty Duration</h2>
            <div className={styles.card}>
              <div className={styles.durationGrid}>
                <div className={styles.durationItem}>
                  <div className={styles.durationIcon}>💍</div>
                  <h3>Rings</h3>
                  <p>Lifetime warranty on manufacturing defects</p>
                </div>
                <div className={styles.durationItem}>
                  <div className={styles.durationIcon}>👂</div>
                  <h3>Earrings</h3>
                  <p>Lifetime warranty on manufacturing defects</p>
                </div>
                <div className={styles.durationItem}>
                  <div className={styles.durationIcon}>📿</div>
                  <h3>Necklaces & Chains</h3>
                  <p>Lifetime warranty on manufacturing defects</p>
                </div>
                <div className={styles.durationItem}>
                  <div className={styles.durationIcon}>💎</div>
                  <h3>Gemstones</h3>
                  <p>2 years warranty on stone quality and setting</p>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>What's Not Covered</h2>
            <div className={styles.card}>
              <p>The warranty does not cover:</p>
              <ul className={styles.list}>
                <li>Normal wear and tear</li>
                <li>Damage from accidents, misuse, or abuse</li>
                <li>Loss of jewelry items</li>
                <li>Damage from exposure to harsh chemicals</li>
                <li>Modifications or repairs done by unauthorized jewelers</li>
                <li>Cosmetic damage from everyday use</li>
                <li>Damage from improper storage</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>How to Claim Warranty</h2>
            <div className={styles.card}>
              <div className={styles.steps}>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>1</div>
                  <div className={styles.stepContent}>
                    <h3>Contact Us</h3>
                    <p>
                      Reach out to our customer service team via email at{' '}
                      <a href="mailto:support@aurorajewel.com">support@aurorajewel.com</a> or 
                      call us at <a href="tel:+911234567890">+91 123 456 7890</a>
                    </p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>2</div>
                  <div className={styles.stepContent}>
                    <h3>Provide Details</h3>
                    <p>
                      Share your order number, photos of the issue, and a brief description 
                      of the problem you're experiencing.
                    </p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>3</div>
                  <div className={styles.stepContent}>
                    <h3>Evaluation</h3>
                    <p>
                      Our team will review your claim and determine if it's covered under warranty. 
                      This typically takes 2-3 business days.
                    </p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>4</div>
                  <div className={styles.stepContent}>
                    <h3>Resolution</h3>
                    <p>
                      If approved, we'll either repair, replace, or refund your item. 
                      We'll cover all shipping costs for warranty claims.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Free Maintenance Services</h2>
            <div className={styles.card}>
              <p>
                As part of our commitment to your satisfaction, we offer free maintenance services:
              </p>
              <ul className={styles.list}>
                <li>Free cleaning and polishing (once per year)</li>
                <li>Free resizing (within 30 days of purchase)</li>
                <li>Free chain length adjustment (within 30 days)</li>
                <li>Free inspection and tightening of stones</li>
              </ul>
              <p className={styles.note}>
                <strong>Note:</strong> Shipping costs for maintenance services are the customer's responsibility, 
                unless the item is being sent for a warranty claim.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Important Notes</h2>
            <div className={styles.card}>
              <ul className={styles.list}>
                <li>
                  Keep your original purchase receipt and warranty card in a safe place. 
                  You'll need these for warranty claims.
                </li>
                <li>
                  Warranty is non-transferable and applies only to the original purchaser.
                </li>
                <li>
                  For items purchased as gifts, the warranty transfers to the recipient.
                </li>
                <li>
                  We reserve the right to inspect items before approving warranty claims.
                </li>
                <li>
                  This warranty is in addition to your statutory rights and does not affect them.
                </li>
              </ul>
            </div>
          </section>

          <section className={styles.cta}>
            <h2>Need Help?</h2>
            <p>Our customer service team is here to assist you with any warranty questions.</p>
            <div className={styles.ctaButtons}>
              <a href="/contact" className={styles.ctaButton}>
                Contact Us
              </a>
              <a href="mailto:support@aurorajewel.com" className={styles.ctaButtonSecondary}>
                Email Support
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

