import styles from './RefundPolicy.module.css';

export function RefundPolicy() {
  return (
    <main className={styles.refundPolicy}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Refund Policy</h1>
          <p className={styles.subtitle}>
            We want you to be completely satisfied with your purchase. Learn about our refund process.
          </p>
        </div>

        <div className={styles.content}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Refund Eligibility</h2>
            <div className={styles.card}>
              <p>
                You may request a refund within <strong>30 days</strong> of receiving your order, 
                provided the item meets the following conditions:
              </p>
              <ul className={styles.list}>
                <li>Item is in its original condition (unworn, unaltered, undamaged)</li>
                <li>All original tags, certificates, and packaging are included</li>
                <li>Item has not been customized, engraved, or resized</li>
                <li>Item is not a final sale item (clearly marked at time of purchase)</li>
                <li>Proof of purchase (order number or receipt) is provided</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>How to Request a Refund</h2>
            <div className={styles.card}>
              <div className={styles.steps}>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>1</div>
                  <div className={styles.stepContent}>
                    <h3>Contact Us</h3>
                    <p>
                      Email us at <a href="mailto:returns@aurorajewel.com">returns@aurorajewel.com</a> or 
                      call us at <a href="tel:+911234567890">+91 123 456 7890</a> with your order number 
                      and reason for return.
                    </p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>2</div>
                  <div className={styles.stepContent}>
                    <h3>Get Return Authorization</h3>
                    <p>
                      We'll provide you with a Return Authorization (RA) number and return shipping address. 
                      Please include the RA number with your return.
                    </p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>3</div>
                  <div className={styles.stepContent}>
                    <h3>Package Securely</h3>
                    <p>
                      Pack the item in its original packaging with all tags and certificates. 
                      Include the RA number and original invoice.
                    </p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>4</div>
                  <div className={styles.stepContent}>
                    <h3>Ship the Item</h3>
                    <p>
                      Ship using a trackable method. We recommend insured shipping for valuable items. 
                      You are responsible for return shipping costs unless the item is defective or incorrect.
                    </p>
                  </div>
                </div>
                <div className={styles.step}>
                  <div className={styles.stepNumber}>5</div>
                  <div className={styles.stepContent}>
                    <h3>Receive Refund</h3>
                    <p>
                      Once we receive and inspect the item, we'll process your refund within 5-7 business days. 
                      Refunds will be issued to the original payment method.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Refund Processing Time</h2>
            <div className={styles.card}>
              <div className={styles.timeline}>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineIcon}>📦</div>
                  <div className={styles.timelineContent}>
                    <h3>Item Received</h3>
                    <p>We inspect returned items within 2-3 business days of receipt</p>
                  </div>
                </div>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineIcon}>✅</div>
                  <div className={styles.timelineContent}>
                    <h3>Approval</h3>
                    <p>If approved, refund is processed immediately</p>
                  </div>
                </div>
                <div className={styles.timelineItem}>
                  <div className={styles.timelineIcon}>💳</div>
                  <div className={styles.timelineContent}>
                    <h3>Refund Issued</h3>
                    <p>Refund appears in your account within 5-7 business days</p>
                  </div>
                </div>
              </div>
              <p className={styles.note}>
                <strong>Note:</strong> Processing times may vary depending on your bank or payment provider. 
                Credit card refunds typically appear within 1-2 billing cycles.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Refund Methods</h2>
            <div className={styles.card}>
              <div className={styles.methodsGrid}>
                <div className={styles.methodItem}>
                  <div className={styles.methodIcon}>💳</div>
                  <h3>Credit/Debit Card</h3>
                  <p>Refunded to the original card used for purchase. Takes 5-7 business days.</p>
                </div>
                <div className={styles.methodItem}>
                  <div className={styles.methodIcon}>📱</div>
                  <h3>UPI</h3>
                  <p>Refunded to the original UPI account. Takes 3-5 business days.</p>
                </div>
                <div className={styles.methodItem}>
                  <div className={styles.methodIcon}>🏦</div>
                  <h3>Bank Transfer</h3>
                  <p>Refunded via NEFT/IMPS. Takes 3-5 business days after processing.</p>
                </div>
                <div className={styles.methodItem}>
                  <div className={styles.methodIcon}>💰</div>
                  <h3>Store Credit</h3>
                  <p>Option to receive store credit for faster processing (instant).</p>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Non-Refundable Items</h2>
            <div className={styles.card}>
              <p>The following items are not eligible for refund:</p>
              <ul className={styles.list}>
                <li>Customized or personalized items (engraved, resized, etc.)</li>
                <li>Items marked as "Final Sale" or "Non-Refundable"</li>
                <li>Items damaged due to misuse, accidents, or normal wear and tear</li>
                <li>Items returned after 30 days from delivery</li>
                <li>Items without original packaging, tags, or certificates</li>
                <li>Gift cards (unless required by law)</li>
                <li>Items purchased during special promotions with specific terms</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Defective or Incorrect Items</h2>
            <div className={styles.card}>
              <div className={styles.highlightBox}>
                <h3>We're Sorry for the Inconvenience</h3>
                <p>
                  If you receive a defective item or incorrect product, we'll cover all return shipping costs 
                  and process a full refund or replacement immediately.
                </p>
              </div>
              <ul className={styles.list}>
                <li>Contact us within 7 days of delivery for fastest resolution</li>
                <li>We'll provide a prepaid return shipping label</li>
                <li>Full refund or replacement at no additional cost</li>
                <li>Priority processing for defective/incorrect items</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Exchange Policy</h2>
            <div className={styles.card}>
              <p>
                We offer exchanges for items of equal or greater value within 30 days of purchase. 
                Exchanges are subject to:
              </p>
              <ul className={styles.list}>
                <li>Item availability in desired size/style</li>
                <li>Original item must be in new, unworn condition</li>
                <li>All original packaging and certificates included</li>
                <li>Customer covers return shipping costs</li>
                <li>Price difference (if any) must be paid for upgrades</li>
              </ul>
              <p className={styles.note}>
                <strong>Note:</strong> Exchanges are processed faster than refunds. 
                Contact us to initiate an exchange.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cancellation Policy</h2>
            <div className={styles.card}>
              <p>
                You may cancel your order before it ships. Once an order is shipped, 
                it cannot be cancelled and must follow the return/refund process.
              </p>
              <div className={styles.cancellationInfo}>
                <div className={styles.infoItem}>
                  <strong>Before Shipping:</strong> Full refund within 24 hours
                </div>
                <div className={styles.infoItem}>
                  <strong>After Shipping:</strong> Follow standard return process
                </div>
                <div className={styles.infoItem}>
                  <strong>Custom Orders:</strong> Cannot be cancelled once production begins
                </div>
              </div>
            </div>
          </section>

          <section className={styles.cta}>
            <h2>Need Help with a Return?</h2>
            <p>Our customer service team is ready to assist you with any questions about returns or refunds.</p>
            <div className={styles.ctaButtons}>
              <a href="/contact" className={styles.ctaButton}>
                Contact Us
              </a>
              <a href="mailto:returns@aurorajewel.com" className={styles.ctaButtonSecondary}>
                Email Returns Team
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

