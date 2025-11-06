import styles from './ShippingReturns.module.css';

export function ShippingReturns() {
  return (
    <main className={styles.shippingReturns}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Shipping & Returns</h1>
          <p className={styles.subtitle}>
            Everything you need to know about shipping and returning your orders.
          </p>
        </div>

        <div className={styles.content}>
          {/* Shipping */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Shipping Information</h2>
            
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Shipping Methods</h3>
              <div className={styles.shippingMethods}>
                <div className={styles.methodItem}>
                  <div className={styles.methodIcon}>🚚</div>
                  <div className={styles.methodContent}>
                    <h4>Standard Shipping</h4>
                    <p><strong>Delivery Time:</strong> 5-7 business days</p>
                    <p><strong>Cost:</strong> ₹100 (Free on orders above ₹1999)</p>
                    <p>Tracked shipping with delivery confirmation</p>
                  </div>
                </div>
                <div className={styles.methodItem}>
                  <div className={styles.methodIcon}>⚡</div>
                  <div className={styles.methodContent}>
                    <h4>Express Shipping</h4>
                    <p><strong>Delivery Time:</strong> 2-3 business days</p>
                    <p><strong>Cost:</strong> ₹200</p>
                    <p>Priority handling and faster delivery</p>
                  </div>
                </div>
                <div className={styles.methodItem}>
                  <div className={styles.methodIcon}>📦</div>
                  <div className={styles.methodContent}>
                    <h4>Same-Day Delivery</h4>
                    <p><strong>Delivery Time:</strong> Same day (select cities)</p>
                    <p><strong>Cost:</strong> ₹300</p>
                    <p>Available in major metro cities only</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Shipping Destinations</h3>
              <p>We currently ship to all major cities and towns across India. International shipping is available on request.</p>
              <ul className={styles.list}>
                <li>All major cities: 5-7 business days</li>
                <li>Tier 2 & 3 cities: 7-10 business days</li>
                <li>Remote areas: 10-14 business days</li>
              </ul>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Order Processing</h3>
              <div className={styles.timeline}>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineNumber}>1</div>
                  <div className={styles.timelineContent}>
                    <h4>Order Confirmation</h4>
                    <p>You'll receive an email confirmation immediately after placing your order.</p>
                  </div>
                </div>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineNumber}>2</div>
                  <div className={styles.timelineContent}>
                    <h4>Processing</h4>
                    <p>Orders are processed within 1-2 business days. Custom orders may take longer.</p>
                  </div>
                </div>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineNumber}>3</div>
                  <div className={styles.timelineContent}>
                    <h4>Shipping</h4>
                    <p>You'll receive a tracking number once your order ships.</p>
                  </div>
                </div>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineNumber}>4</div>
                  <div className={styles.timelineContent}>
                    <h4>Delivery</h4>
                    <p>Your order will be delivered to your specified address.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Returns */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Returns & Exchanges</h2>
            
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Return Policy</h3>
              <p>
                We offer a <strong>30-day return policy</strong> on all items, provided they are:
              </p>
              <ul className={styles.list}>
                <li>In original, unworn condition</li>
                <li>Included with all original tags, certificates, and packaging</li>
                <li>Not customized, engraved, or resized</li>
                <li>Accompanied by proof of purchase</li>
              </ul>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>How to Return</h3>
              <div className={styles.steps}>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>1</div>
                  <div className={styles.stepContent}>
                    <h4>Contact Us</h4>
                    <p>Email us at returns@aurorajewel.com or call +91 123 456 7890</p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>2</div>
                  <div className={styles.stepContent}>
                    <h4>Get Authorization</h4>
                    <p>We'll provide a Return Authorization (RA) number</p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>3</div>
                  <div className={styles.stepContent}>
                    <h4>Package & Ship</h4>
                    <p>Pack securely with original packaging and ship to our address</p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>4</div>
                  <div className={styles.stepContent}>
                    <h4>Receive Refund</h4>
                    <p>Refund processed within 5-7 business days after inspection</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Return Shipping</h3>
              <ul className={styles.list}>
                <li>Return shipping costs are the customer's responsibility</li>
                <li>We cover return shipping for defective or incorrect items</li>
                <li>Use a trackable shipping method for your protection</li>
                <li>We recommend insured shipping for valuable items</li>
              </ul>
            </div>

            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Exchanges</h3>
              <p>We offer exchanges for items of equal or greater value within 30 days of purchase.</p>
              <ul className={styles.list}>
                <li>Exchanges subject to item availability</li>
                <li>Customer covers return shipping costs</li>
                <li>Price difference must be paid for upgrades</li>
                <li>Faster processing than refunds</li>
              </ul>
            </div>
          </section>

          {/* Important Notes */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Important Notes</h2>
            <div className={styles.card}>
              <div className={styles.notesGrid}>
                <div className={styles.noteItem}>
                  <div className={styles.noteIcon}>📦</div>
                  <h4>Packaging</h4>
                  <p>Always keep original packaging for returns</p>
                </div>
                <div className={styles.noteItem}>
                  <div className={styles.noteIcon}>📋</div>
                  <h4>Documentation</h4>
                  <p>Include all certificates and tags</p>
                </div>
                <div className={styles.noteItem}>
                  <div className={styles.noteIcon}>⏰</div>
                  <h4>Time Limit</h4>
                  <p>Returns must be initiated within 30 days</p>
                </div>
                <div className={styles.noteItem}>
                  <div className={styles.noteIcon}>💳</div>
                  <h4>Refund Method</h4>
                  <p>Refunds issued to original payment method</p>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.cta}>
            <h2>Need Help?</h2>
            <p>Our customer service team is here to assist you with shipping and returns.</p>
            <div className={styles.ctaButtons}>
              <a href="/contact" className={styles.ctaButton}>
                Contact Us
              </a>
              <a href="/order-tracking" className={styles.ctaButtonSecondary}>
                Track Your Order
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

