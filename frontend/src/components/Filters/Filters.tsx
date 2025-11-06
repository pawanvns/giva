import { useState } from 'react';
import { Product } from '@/types';
import styles from './Filters.module.css';
import clsx from 'clsx';

export interface FilterState {
  priceRange: [number, number];
  metals: string[];
  colors: string[];
  occasions: string[];
  styles: string[];
  sizes: string[];
  inStock: boolean | null;
}

interface FiltersProps {
  products: Product[];
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  className?: string;
}

const metals = ['925 Silver', 'Gold Plated', 'Rose Plated'];
const colors = ['Pearl', 'Zircon', 'Emerald', 'Ruby'];
const occasions = ['Daily Wear', 'Office', 'Wedding', 'Party', 'Gift'];
const styleOptions = ['Minimal', 'Vintage', 'Modern', 'Classic', 'Boho'];
const sizes = ['Small', 'Medium', 'Large'];

export function Filters({
  products,
  filters,
  onFiltersChange,
  className,
}: FiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Calculate price range from products
  const minPrice = Math.min(...products.map((p) => p.price), 0);
  const maxPrice = Math.max(...products.map((p) => p.price), 10000);

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const toggleArrayFilter = (
    key: 'metals' | 'colors' | 'occasions' | 'styles' | 'sizes',
    value: string
  ) => {
    const current = filters[key];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updateFilter(key, updated);
  };

  const clearFilters = () => {
    onFiltersChange({
      priceRange: [minPrice, maxPrice],
      metals: [],
      colors: [],
      occasions: [],
      styles: [],
      sizes: [],
      inStock: null,
    });
  };

  const hasActiveFilters =
    filters.metals.length > 0 ||
    filters.colors.length > 0 ||
    filters.occasions.length > 0 ||
    filters.styles.length > 0 ||
    filters.sizes.length > 0 ||
    filters.inStock !== null ||
    filters.priceRange[0] !== minPrice ||
    filters.priceRange[1] !== maxPrice;

  return (
    <div className={clsx(styles.filters, className)}>
      <div className={styles.header}>
        <h2 className={styles.title}>Filters</h2>
        {hasActiveFilters && (
          <button
            className={styles.clearBtn}
            onClick={clearFilters}
            aria-label="Clear all filters"
          >
            Clear All
          </button>
        )}
        <button
          className={styles.toggleBtn}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle filters"
        >
          {isOpen ? '−' : '+'}
        </button>
      </div>

      <div className={clsx(styles.content, isOpen && styles.open)}>
        {/* Price Range */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Price Range</h3>
          <div className={styles.priceInputs}>
            <input
              type="number"
              value={filters.priceRange[0]}
              onChange={(e) =>
                updateFilter('priceRange', [
                  parseInt(e.target.value, 10) || minPrice,
                  filters.priceRange[1],
                ])
              }
              min={minPrice}
              max={maxPrice}
              className={styles.priceInput}
              aria-label="Minimum price"
            />
            <span>to</span>
            <input
              type="number"
              value={filters.priceRange[1]}
              onChange={(e) =>
                updateFilter('priceRange', [
                  filters.priceRange[0],
                  parseInt(e.target.value, 10) || maxPrice,
                ])
              }
              min={minPrice}
              max={maxPrice}
              className={styles.priceInput}
              aria-label="Maximum price"
            />
          </div>
        </div>

        {/* Metals */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Metal</h3>
          <ul className={styles.checkboxList}>
            {metals.map((metal) => (
              <li key={metal}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={filters.metals.includes(metal)}
                    onChange={() => toggleArrayFilter('metals', metal)}
                    className={styles.checkbox}
                  />
                  <span>{metal}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Colors */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Color Stones</h3>
          <ul className={styles.checkboxList}>
            {colors.map((color) => (
              <li key={color}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={filters.colors.includes(color)}
                    onChange={() => toggleArrayFilter('colors', color)}
                    className={styles.checkbox}
                  />
                  <span>{color}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Occasions */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Occasion</h3>
          <ul className={styles.checkboxList}>
            {occasions.map((occasion) => (
              <li key={occasion}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={filters.occasions.includes(occasion)}
                    onChange={() => toggleArrayFilter('occasions', occasion)}
                    className={styles.checkbox}
                  />
                  <span>{occasion}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Styles */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Style</h3>
          <ul className={styles.checkboxList}>
            {styleOptions.map((style) => (
              <li key={style}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={filters.styles.includes(style)}
                    onChange={() => toggleArrayFilter('styles', style)}
                    className={styles.checkbox}
                  />
                  <span>{style}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Sizes */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Size</h3>
          <ul className={styles.checkboxList}>
            {sizes.map((size) => (
              <li key={size}>
                <label className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={filters.sizes.includes(size)}
                    onChange={() => toggleArrayFilter('sizes', size)}
                    className={styles.checkbox}
                  />
                  <span>{size}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        {/* Availability */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Availability</h3>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={filters.inStock === true}
              onChange={(e) =>
                updateFilter('inStock', e.target.checked ? true : null)
              }
              className={styles.checkbox}
            />
            <span>In Stock Only</span>
          </label>
        </div>
      </div>
    </div>
  );
}

