import styles from './Skeletons.module.css';

export function ProductCardSkeleton() {
  return (
    <div className={styles.card}>
      <div className={styles.image} />
      <div className={styles.content}>
        <div className={styles.title} />
        <div className={styles.subtitle} />
        <div className={styles.price} />
      </div>
    </div>
  );
}

