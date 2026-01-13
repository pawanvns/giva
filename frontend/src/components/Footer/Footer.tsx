import { useState } from 'react';
import { Link } from 'react-router-dom';
import { newsletterAPI, ApiError } from '@/lib/api';
import { useToast } from '@/features/toast';
import styles from './Footer.module.css';

export function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.content}>
          {/* Company Info */}
          <div className={styles.section}>
            <h3 className={styles.title}>Aurora Jewel Co.</h3>
            <p className={styles.description}>
              Premium jewelry collection featuring elegant designs crafted with
              precision and care. Shop the finest selection of rings, earrings,
              necklaces, and more.
            </p>
            <div className={styles.social}>
              <a href="#" aria-label="Facebook" className={styles.socialLink}>
                Facebook
              </a>
              <a href="#" aria-label="Instagram" className={styles.socialLink}>
                Instagram
              </a>
              <a href="#" aria-label="Twitter" className={styles.socialLink}>
                Twitter
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.section}>
            <h3 className={styles.title}>Quick Links</h3>
            <ul className={styles.links}>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/faq">FAQs</Link>
              </li>
              <li>
                <Link to="/shipping-returns">Shipping & Returns</Link>
              </li>
              <li>
                <Link to="/warranty">Warranty</Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className={styles.section}>
            <h3 className={styles.title}>Customer Service</h3>
            <ul className={styles.links}>
              <li>
                <Link to="/account">My Account</Link>
              </li>
              <li>
                <Link to="/order-tracking">Track Order</Link>
              </li>
              <li>
                <Link to="/size-guide">Size Guide</Link>
              </li>
              <li>
                <Link to="/care-instructions">Care Instructions</Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className={styles.section}>
            <h3 className={styles.title}>Legal</h3>
            <ul className={styles.links}>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/refund-policy">Refund Policy</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className={styles.section}>
            <h3 className={styles.title}>Newsletter</h3>
            <p className={styles.newsletterText}>
              Subscribe to get updates on new collections and exclusive offers.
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
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Aurora Jewel Co. All rights reserved.
          </p>
          <div className={styles.paymentMethods}>
            <span>We accept:</span>
            <div className={styles.paymentIcons}>
              <span>💳</span>
              <span>🏦</span>
              <span>📱</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

