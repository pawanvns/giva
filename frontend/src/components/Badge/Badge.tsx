import { BadgeType } from '@/types';
import styles from './Badge.module.css';
import clsx from 'clsx';

interface BadgeProps {
  type: BadgeType;
  className?: string;
}

const badgeLabels: Record<BadgeType, string> = {
  new: 'New',
  bestseller: 'Bestseller',
  trending: 'Trending',
  limited: 'Limited',
};

export function Badge({ type, className }: BadgeProps) {
  return (
    <span className={clsx(styles.badge, styles[type], className)}>
      {badgeLabels[type]}
    </span>
  );
}

