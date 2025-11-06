import { faqsData } from '@/data/faqs';
import styles from './FAQ.module.css';

export function FAQ() {
  return (
    <main className={styles.faq}>
      <div className="container">
        <h1 className={styles.title}>Frequently Asked Questions</h1>
        <div className={styles.faqs}>
          {faqsData.map((faq) => (
            <details key={faq.id} className={styles.faqItem}>
              <summary className={styles.question}>{faq.question}</summary>
              <div className={styles.answer}>{faq.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </main>
  );
}

