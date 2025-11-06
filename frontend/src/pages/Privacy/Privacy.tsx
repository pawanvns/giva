import styles from './Privacy.module.css';

export function Privacy() {
  return (
    <main className={styles.privacy}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.subtitle}>
            Your privacy is important to us. Learn how we collect, use, and protect your personal information.
          </p>
          <p className={styles.lastUpdated}>
            Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className={styles.content}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Introduction</h2>
            <div className={styles.card}>
              <p>
                At Aurora Jewel Co., we are committed to protecting your privacy and ensuring the security of your 
                personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard 
                your information when you visit our website, make a purchase, or interact with our services.
              </p>
              <p>
                By using our website and services, you consent to the collection and use of information in 
                accordance with this policy. If you do not agree with our policies and practices, please do not 
                use our services.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Information We Collect</h2>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Personal Information</h3>
              <p>We may collect the following types of personal information:</p>
              <ul className={styles.list}>
                <li><strong>Contact Information:</strong> Name, email address, phone number, mailing address</li>
                <li><strong>Account Information:</strong> Username, password, account preferences</li>
                <li><strong>Payment Information:</strong> Credit card details, billing address (processed securely through payment gateways)</li>
                <li><strong>Order Information:</strong> Purchase history, order details, shipping addresses</li>
                <li><strong>Communication Data:</strong> Messages, inquiries, feedback, and customer service interactions</li>
              </ul>

              <h3 className={styles.cardTitle}>Automatically Collected Information</h3>
              <p>When you visit our website, we automatically collect certain information:</p>
              <ul className={styles.list}>
                <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
                <li><strong>Usage Data:</strong> Pages visited, time spent, click patterns, search queries</li>
                <li><strong>Cookies and Tracking:</strong> Cookies, web beacons, and similar tracking technologies</li>
                <li><strong>Location Data:</strong> General geographic location based on IP address</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>How We Use Your Information</h2>
            <div className={styles.card}>
              <p>We use the collected information for the following purposes:</p>
              <div className={styles.usageGrid}>
                <div className={styles.usageItem}>
                  <div className={styles.usageIcon}>🛒</div>
                  <h3>Order Processing</h3>
                  <p>Process and fulfill your orders, manage payments, and handle shipping</p>
                </div>
                <div className={styles.usageItem}>
                  <div className={styles.usageIcon}>👤</div>
                  <h3>Account Management</h3>
                  <p>Create and manage your account, provide customer support, and respond to inquiries</p>
                </div>
                <div className={styles.usageItem}>
                  <div className={styles.usageIcon}>📧</div>
                  <h3>Communication</h3>
                  <p>Send order confirmations, shipping updates, and respond to your requests</p>
                </div>
                <div className={styles.usageItem}>
                  <div className={styles.usageIcon}>🎯</div>
                  <h3>Personalization</h3>
                  <p>Personalize your experience, recommend products, and show relevant content</p>
                </div>
                <div className={styles.usageItem}>
                  <div className={styles.usageIcon}>📊</div>
                  <h3>Analytics</h3>
                  <p>Analyze website usage, improve our services, and understand customer preferences</p>
                </div>
                <div className={styles.usageItem}>
                  <div className={styles.usageIcon}>🔒</div>
                  <h3>Security</h3>
                  <p>Protect against fraud, unauthorized access, and ensure website security</p>
                </div>
                <div className={styles.usageItem}>
                  <div className={styles.usageIcon}>📢</div>
                  <h3>Marketing</h3>
                  <p>Send promotional emails, newsletters, and special offers (with your consent)</p>
                </div>
                <div className={styles.usageItem}>
                  <div className={styles.usageIcon}>⚖️</div>
                  <h3>Legal Compliance</h3>
                  <p>Comply with legal obligations, enforce terms, and protect our rights</p>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Information Sharing and Disclosure</h2>
            <div className={styles.card}>
              <p>We do not sell your personal information. We may share your information only in the following circumstances:</p>
              <ul className={styles.list}>
                <li>
                  <strong>Service Providers:</strong> With trusted third-party service providers who assist in operating 
                  our website, processing payments, shipping orders, and providing customer support
                </li>
                <li>
                  <strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets, 
                  where your information may be transferred to the new entity
                </li>
                <li>
                  <strong>Legal Requirements:</strong> When required by law, court order, or government regulation, 
                  or to protect our rights, property, or safety
                </li>
                <li>
                  <strong>With Your Consent:</strong> When you explicitly consent to sharing your information
                </li>
                <li>
                  <strong>Aggregated Data:</strong> We may share aggregated, anonymized data that cannot identify you
                </li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Data Security</h2>
            <div className={styles.card}>
              <p>
                We implement industry-standard security measures to protect your personal information:
              </p>
              <div className={styles.securityGrid}>
                <div className={styles.securityItem}>
                  <div className={styles.securityIcon}>🔐</div>
                  <h3>Encryption</h3>
                  <p>SSL/TLS encryption for data transmission</p>
                </div>
                <div className={styles.securityItem}>
                  <div className={styles.securityIcon}>🛡️</div>
                  <h3>Secure Storage</h3>
                  <p>Encrypted storage of sensitive information</p>
                </div>
                <div className={styles.securityItem}>
                  <div className={styles.securityIcon}>🔑</div>
                  <h3>Access Controls</h3>
                  <p>Limited access to personal data on a need-to-know basis</p>
                </div>
                <div className={styles.securityItem}>
                  <div className={styles.securityIcon}>🔍</div>
                  <h3>Regular Audits</h3>
                  <p>Regular security assessments and updates</p>
                </div>
              </div>
              <p className={styles.note}>
                <strong>Note:</strong> While we strive to protect your information, no method of transmission over 
                the internet is 100% secure. We cannot guarantee absolute security.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cookies and Tracking Technologies</h2>
            <div className={styles.card}>
              <p>
                We use cookies and similar tracking technologies to enhance your browsing experience:
              </p>
              <div className={styles.cookieTypes}>
                <div className={styles.cookieItem}>
                  <h3>Essential Cookies</h3>
                  <p>Required for website functionality, cannot be disabled</p>
                </div>
                <div className={styles.cookieItem}>
                  <h3>Analytics Cookies</h3>
                  <p>Help us understand how visitors use our website</p>
                </div>
                <div className={styles.cookieItem}>
                  <h3>Marketing Cookies</h3>
                  <p>Used to deliver relevant advertisements and track campaign performance</p>
                </div>
                <div className={styles.cookieItem}>
                  <h3>Preference Cookies</h3>
                  <p>Remember your preferences and settings</p>
                </div>
              </div>
              <p>
                You can control cookies through your browser settings. However, disabling cookies may affect 
                website functionality.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Your Rights and Choices</h2>
            <div className={styles.card}>
              <p>You have the following rights regarding your personal information:</p>
              <ul className={styles.list}>
                <li>
                  <strong>Access:</strong> Request a copy of the personal information we hold about you
                </li>
                <li>
                  <strong>Correction:</strong> Request correction of inaccurate or incomplete information
                </li>
                <li>
                  <strong>Deletion:</strong> Request deletion of your personal information (subject to legal requirements)
                </li>
                <li>
                  <strong>Objection:</strong> Object to processing of your personal information for certain purposes
                </li>
                <li>
                  <strong>Portability:</strong> Request transfer of your data to another service provider
                </li>
                <li>
                  <strong>Withdraw Consent:</strong> Withdraw consent for marketing communications at any time
                </li>
                <li>
                  <strong>Opt-Out:</strong> Unsubscribe from marketing emails using the link in each email
                </li>
              </ul>
              <p>
                To exercise these rights, please contact us at{' '}
                <a href="mailto:privacy@aurorajewel.com">privacy@aurorajewel.com</a>
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Data Retention</h2>
            <div className={styles.card}>
              <p>
                We retain your personal information only for as long as necessary to fulfill the purposes 
                outlined in this policy, unless a longer retention period is required by law:
              </p>
              <ul className={styles.list}>
                <li><strong>Account Information:</strong> Retained while your account is active and for 3 years after closure</li>
                <li><strong>Order Information:</strong> Retained for 7 years for tax and legal compliance</li>
                <li><strong>Marketing Data:</strong> Retained until you unsubscribe or request deletion</li>
                <li><strong>Analytics Data:</strong> Retained in aggregated, anonymized form</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Children's Privacy</h2>
            <div className={styles.card}>
              <p>
                Our website is not intended for children under the age of 18. We do not knowingly collect 
                personal information from children. If you believe we have collected information from a child, 
                please contact us immediately, and we will delete such information.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Third-Party Links</h2>
            <div className={styles.card}>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the privacy 
                practices of these external sites. We encourage you to review their privacy policies before 
                providing any personal information.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>International Data Transfers</h2>
            <div className={styles.card}>
              <p>
                Your information may be transferred to and processed in countries other than your country of 
                residence. These countries may have different data protection laws. By using our services, 
                you consent to such transfers. We ensure appropriate safeguards are in place to protect your data.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Changes to This Policy</h2>
            <div className={styles.card}>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any material changes 
                by posting the new policy on this page and updating the "Last Updated" date. We encourage you to 
                review this policy periodically.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Contact Us</h2>
            <div className={styles.card}>
              <p>
                If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, 
                please contact us:
              </p>
              <div className={styles.contactInfo}>
                <p>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:privacy@aurorajewel.com">privacy@aurorajewel.com</a>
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

