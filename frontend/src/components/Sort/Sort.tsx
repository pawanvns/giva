import styles from './Sort.module.css';

export type SortOption =
  | 'relevance'
  | 'newest'
  | 'price-low'
  | 'price-high'
  | 'rating';

interface SortProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
  className?: string;
}

const options: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

export function Sort({ value, onChange, className }: SortProps) {
  return (
    <div className={className}>
      <label htmlFor="sort" className={styles.label}>
        Sort by:
      </label>
      <select
        id="sort"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className={styles.select}
        aria-label="Sort products"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

