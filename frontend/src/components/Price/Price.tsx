import { formatCurrency, calculateDiscount } from '@/lib/currency';
import styles from './Price.module.css';
import clsx from 'clsx';

interface PriceProps {
  price: number;
  mrp?: number;
  showDiscount?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Price({
  price,
  mrp,
  showDiscount = true,
  size = 'md',
  className,
}: PriceProps) {
  const discount = mrp ? calculateDiscount(mrp, price) : 0;

  return (
    <div className={clsx(styles.price, styles[size], className)}>
      <span className={styles.current}>{formatCurrency(price)}</span>
      {mrp && mrp > price && (
        <>
          <span className={styles.mrp}>{formatCurrency(mrp)}</span>
          {showDiscount && discount > 0 && (
            <span className={styles.discount}>{discount}% off</span>
          )}
        </>
      )}
    </div>
  );
}

