import { useState } from 'react';
import { useToast } from '@/features/toast';
import styles from './Contact.module.css';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      showToast('Thank you for your message! We\'ll get back to you soon.', 'success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className={styles.contact}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Contact Us</h1>
          <p className={styles.subtitle}>
            We'd love to hear from you. Get in touch with our team.
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.grid}>
            {/* Contact Form */}
            <div className={styles.formSection}>
              <h2 className={styles.sectionTitle}>Send Us a Message</h2>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={styles.select}
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="order">Order Question</option>
                    <option value="return">Return/Refund</option>
                    <option value="warranty">Warranty Claim</option>
                    <option value="custom">Custom Order</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className={styles.textarea}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={styles.submitButton}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className={styles.infoSection}>
              <h2 className={styles.sectionTitle}>Get in Touch</h2>

              <div className={styles.contactInfo}>
                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>📧</div>
                  <div className={styles.infoContent}>
                    <h3>Email</h3>
                    <a href="mailto:info@aurorajewel.com">info@aurorajewel.com</a>
                    <a href="mailto:support@aurorajewel.com">support@aurorajewel.com</a>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>📞</div>
                  <div className={styles.infoContent}>
                    <h3>Phone</h3>
                    <a href="tel:+911234567890">+91 123 456 7890</a>
                    <p>Mon - Sat: 10:00 AM - 7:00 PM IST</p>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>📍</div>
                  <div className={styles.infoContent}>
                    <h3>Address</h3>
                    <p>
                      Aurora Jewel Co.<br />
                      123 Jewelry Street<br />
                      Mumbai, Maharashtra 400001<br />
                      India
                    </p>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon}>⏰</div>
                  <div className={styles.infoContent}>
                    <h3>Business Hours</h3>
                    <p>
                      Monday - Saturday: 10:00 AM - 7:00 PM<br />
                      Sunday: Closed<br />
                      Holidays: As per government calendar
                    </p>
                  </div>
                </div>
              </div>

              <div className={styles.socialSection}>
                <h3>Follow Us</h3>
                <div className={styles.socialLinks}>
                  <a href="#" className={styles.socialLink} aria-label="Facebook">
                    Facebook
                  </a>
                  <a href="#" className={styles.socialLink} aria-label="Instagram">
                    Instagram
                  </a>
                  <a href="#" className={styles.socialLink} aria-label="Twitter">
                    Twitter
                  </a>
                  <a href="#" className={styles.socialLink} aria-label="Pinterest">
                    Pinterest
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Link */}
          <div className={styles.faqSection}>
            <h3>Have a Quick Question?</h3>
            <p>Check out our FAQ page for answers to common questions.</p>
            <a href="/faq" className={styles.faqLink}>
              Visit FAQ Page →
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

