import { useSearchParams, Link } from 'react-router-dom';
import styles from './OrderSuccess.module.css';

export function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <main className={styles.success}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.icon}>✓</div>
          <h1 className={styles.title}>Order Placed Successfully!</h1>
          {orderId && (
            <p className={styles.orderId}>Order ID: {orderId}</p>
          )}
          <p className={styles.message}>
            Thank you for your purchase. We've sent a confirmation email with
            your order details.
          </p>
          <div className={styles.actions}>
            {orderId && (
              <Link
                to={`/order-tracking?id=${orderId}`}
                className={styles.buttonSecondary}
              >
                Track Order
              </Link>
            )}
            <Link to="/" className={styles.button}>
              Continue Shopping
            </Link>
            <Link to="/account" className={styles.buttonSecondary}>
              View Orders
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

