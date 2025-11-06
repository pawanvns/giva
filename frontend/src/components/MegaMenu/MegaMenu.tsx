import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Category } from '@/types';
import styles from './MegaMenu.module.css';
import clsx from 'clsx';

interface MegaMenuProps {
  categories: Category[];
}

export function MegaMenu({ categories }: MegaMenuProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const mainCategories = categories.filter((cat) => !cat.parentId);

  return (
    <nav
      className={styles.megaMenu}
      onMouseLeave={() => setHoveredCategory(null)}
      aria-label="Category menu"
    >
      <div className="container">
        <ul className={styles.menuList}>
          {mainCategories.map((category) => {
            const subcategories = categories.filter(
              (cat) => cat.parentId === category.id
            );
            const isHovered = hoveredCategory === category.id;

            return (
              <li
                key={category.id}
                className={styles.menuItem}
                onMouseEnter={() => setHoveredCategory(category.id)}
              >
                <Link
                  to={`/category/${category.slug}`}
                  className={styles.menuLink}
                >
                  {category.name}
                </Link>
                {subcategories.length > 0 && isHovered && (
                  <div className={styles.submenu}>
                    <div className={styles.submenuContent}>
                      {subcategories.map((subcat) => (
                        <Link
                          key={subcat.id}
                          to={`/category/${subcat.slug}`}
                          className={styles.submenuLink}
                        >
                          {subcat.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

