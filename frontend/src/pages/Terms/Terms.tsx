import styles from './Terms.module.css';

export function Terms() {
  return (
    <main className={styles.terms}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Terms & Conditions</h1>
          <p className={styles.subtitle}>
            Please read these terms carefully before using our website and services.
          </p>
          <p className={styles.lastUpdated}>
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className={styles.content}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>1. Acceptance of Terms</h2>
            <div className={styles.card}>
              <p>
                By accessing and using the Aurora Jewel Co. website, you accept and agree to be bound by these 
                Terms and Conditions. If you do not agree to these terms, please do not use our website or services.
              </p>
              <p>
                We reserve the right to modify these terms at any time. Your continued use of the website after 
                changes are posted constitutes acceptance of the modified terms.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>2. Use of Website</h2>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Permitted Use</h3>
              <p>You may use our website for lawful purposes only. You agree to:</p>
              <ul className={styles.list}>
                <li>Provide accurate and truthful information when creating an account or making a purchase</li>
                <li>Maintain the security of your account credentials</li>
                <li>Notify us immediately of any unauthorized use of your account</li>
                <li>Use the website in compliance with all applicable laws and regulations</li>
              </ul>

              <h3 className={styles.cardTitle}>Prohibited Activities</h3>
              <p>You agree not to:</p>
              <ul className={styles.list}>
                <li>Use the website for any illegal or unauthorized purpose</li>
                <li>Attempt to gain unauthorized access to any part of the website or systems</li>
                <li>Interfere with or disrupt the website's operation or security</li>
                <li>Use automated systems (bots, scrapers) to access the website without permission</li>
                <li>Copy, reproduce, or distribute website content without authorization</li>
                <li>Transmit viruses, malware, or any harmful code</li>
                <li>Impersonate any person or entity or misrepresent your affiliation</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>3. Account Registration</h2>
            <div className={styles.card}>
              <p>
                To make purchases or access certain features, you may need to create an account. You agree to:
              </p>
              <ul className={styles.list}>
                <li>Provide accurate, current, and complete information during registration</li>
                <li>Maintain and update your information to keep it accurate</li>
                <li>Maintain the confidentiality of your account password</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any security breach or unauthorized access</li>
              </ul>
              <p>
                We reserve the right to suspend or terminate accounts that violate these terms or engage in 
                fraudulent activity.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>4. Products and Pricing</h2>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Product Information</h3>
              <ul className={styles.list}>
                <li>We strive to provide accurate product descriptions, images, and pricing</li>
                <li>Product images are for illustrative purposes and may vary slightly from actual products</li>
                <li>We reserve the right to correct errors in pricing or product information</li>
                <li>Product availability is subject to change without notice</li>
              </ul>

              <h3 className={styles.cardTitle}>Pricing</h3>
              <ul className={styles.list}>
                <li>All prices are in Indian Rupees (₹) unless otherwise stated</li>
                <li>Prices are subject to change without notice</li>
                <li>We reserve the right to refuse or cancel orders with incorrect pricing</li>
                <li>Taxes and shipping charges are additional unless stated otherwise</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>5. Orders and Payment</h2>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Order Process</h3>
              <ul className={styles.list}>
                <li>Placing an order constitutes an offer to purchase, not a binding contract</li>
                <li>We reserve the right to accept or reject any order</li>
                <li>Order confirmation does not guarantee product availability</li>
                <li>We may cancel orders due to pricing errors, stock unavailability, or fraud concerns</li>
              </ul>

              <h3 className={styles.cardTitle}>Payment</h3>
              <ul className={styles.list}>
                <li>Payment must be made at the time of order placement</li>
                <li>We accept credit cards, debit cards, UPI, and cash on delivery (where available)</li>
                <li>All payments are processed through secure payment gateways</li>
                <li>You agree to provide valid payment information</li>
                <li>We are not responsible for payment processing errors by third-party providers</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>6. Shipping and Delivery</h2>
            <div className={styles.card}>
              <ul className={styles.list}>
                <li>Shipping times are estimates and not guarantees</li>
                <li>Delivery dates may vary due to factors beyond our control</li>
                <li>Risk of loss transfers to you upon delivery to the carrier</li>
                <li>You are responsible for providing accurate shipping addresses</li>
                <li>We are not liable for delays caused by carriers, customs, or force majeure events</li>
                <li>Additional shipping charges may apply for remote locations</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>7. Returns and Refunds</h2>
            <div className={styles.card}>
              <p>
                Our return and refund policy is detailed in our{' '}
                <a href="/refund-policy">Refund Policy</a> page. Key points:
              </p>
              <ul className={styles.list}>
                <li>Returns must be initiated within 30 days of delivery</li>
                <li>Items must be in original, unworn condition with all tags and packaging</li>
                <li>Customized or personalized items are generally non-refundable</li>
                <li>Refunds are processed to the original payment method</li>
                <li>Return shipping costs are the customer's responsibility unless item is defective</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>8. Intellectual Property</h2>
            <div className={styles.card}>
              <p>
                All content on this website, including text, graphics, logos, images, and software, is the 
                property of Aurora Jewel Co. or its licensors and is protected by copyright and trademark laws.
              </p>
              <ul className={styles.list}>
                <li>You may not reproduce, distribute, or create derivative works without permission</li>
                <li>You may not use our trademarks or logos without written consent</li>
                <li>User-generated content may be used by us for marketing and promotional purposes</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>9. Warranties and Disclaimers</h2>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Product Warranties</h3>
              <p>
                Our warranty policy is detailed in our{' '}
                <a href="/warranty">Warranty Policy</a> page. We provide warranties against manufacturing defects 
                as specified in that policy.
              </p>

              <h3 className={styles.cardTitle}>Website Disclaimers</h3>
              <p>
                THE WEBSITE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. WE DISCLAIM:
              </p>
              <ul className={styles.list}>
                <li>Warranties of merchantability, fitness for a particular purpose, or non-infringement</li>
                <li>Any guarantee that the website will be uninterrupted, secure, or error-free</li>
                <li>Responsibility for any damages resulting from website use or inability to use</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>10. Limitation of Liability</h2>
            <div className={styles.card}>
              <p>
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, AURORA JEWEL CO. SHALL NOT BE LIABLE FOR:
              </p>
              <ul className={styles.list}>
                <li>Indirect, incidental, special, consequential, or punitive damages</li>
                <li>Loss of profits, revenue, data, or use</li>
                <li>Damages exceeding the amount paid for the product in question</li>
                <li>Damages resulting from unauthorized access, use, or alteration of your data</li>
              </ul>
              <p>
                Some jurisdictions do not allow the exclusion of certain warranties or limitation of liability, 
                so some of the above limitations may not apply to you.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>11. Indemnification</h2>
            <div className={styles.card}>
              <p>
                You agree to indemnify, defend, and hold harmless Aurora Jewel Co., its officers, directors, 
                employees, and agents from any claims, damages, losses, liabilities, and expenses (including 
                legal fees) arising from:
              </p>
              <ul className={styles.list}>
                <li>Your use of the website or services</li>
                <li>Your violation of these Terms and Conditions</li>
                <li>Your violation of any rights of another party</li>
                <li>Any content you submit or transmit through the website</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>12. Privacy</h2>
            <div className={styles.card}>
              <p>
                Your use of our website is also governed by our{' '}
                <a href="/privacy">Privacy Policy</a>. Please review it to understand how we collect, use, 
                and protect your personal information.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>13. Termination</h2>
            <div className={styles.card}>
              <p>
                We reserve the right to terminate or suspend your account and access to the website at any time, 
                with or without cause or notice, for any reason including:
              </p>
              <ul className={styles.list}>
                <li>Violation of these Terms and Conditions</li>
                <li>Fraudulent or illegal activity</li>
                <li>Extended periods of account inactivity</li>
                <li>At our sole discretion</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>14. Governing Law and Dispute Resolution</h2>
            <div className={styles.card}>
              <p>
                These Terms and Conditions are governed by the laws of India. Any disputes arising from these 
                terms or your use of the website shall be subject to the exclusive jurisdiction of the courts 
                in Mumbai, Maharashtra, India.
              </p>
              <p>
                We encourage you to contact us first to resolve any disputes amicably. If a dispute cannot be 
                resolved, it will be subject to binding arbitration or court proceedings as applicable.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>15. Severability</h2>
            <div className={styles.card}>
              <p>
                If any provision of these Terms and Conditions is found to be invalid or unenforceable, the 
                remaining provisions shall continue in full force and effect. The invalid provision shall be 
                replaced with a valid provision that most closely reflects the intent of the original.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>16. Contact Information</h2>
            <div className={styles.card}>
              <p>
                If you have questions about these Terms and Conditions, please contact us:
              </p>
              <div className={styles.contactInfo}>
                <p>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:legal@aurorajewel.com">legal@aurorajewel.com</a>
                </p>
                <p>
                  <strong>Phone:</strong>{' '}
                  <a href="tel:+911234567890">+91 123 456 7890</a>
                </p>
                <p>
                  <strong>Address:</strong><br />
                  Aurora Jewel Co.<br />
                  123 Jewelry Street<br />
                  Mumbai, Maharashtra 400001<br />
                  India
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

