import styles from './Rating.module.css';
import clsx from 'clsx';

interface RatingProps {
  rating: number;
  reviewsCount?: number;
  showCount?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export function Rating({
  rating,
  reviewsCount,
  showCount = true,
  size = 'md',
  className,
}: RatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className={clsx(styles.rating, styles[size], className)}>
      <div className={styles.stars} role="img" aria-label={`Rating: ${rating} out of 5`}>
        {Array.from({ length: fullStars }).map((_, i) => (
          <span key={i} className={styles.star} aria-hidden="true">
            ★
          </span>
        ))}
        {hasHalfStar && (
          <span className={clsx(styles.star, styles.half)} aria-hidden="true">
            ★
          </span>
        )}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <span key={i} className={clsx(styles.star, styles.empty)} aria-hidden="true">
            ★
          </span>
        ))}
      </div>
      {showCount && reviewsCount !== undefined && (
        <span className={styles.count}>({reviewsCount})</span>
      )}
    </div>
  );
}

