import { Link, useLocation } from 'react-router-dom';
import { categoriesData } from '@/data/categories';
import styles from './Nav.module.css';
import clsx from 'clsx';

interface NavProps {
  isMobile?: boolean;
}

export function Nav({ isMobile = false }: NavProps) {
  const location = useLocation();

  const mainCategories = categoriesData.filter((cat) => !cat.parentId);

  return (
    <ul className={clsx(styles.nav, isMobile && styles.mobile)}>
      <li>
        <Link
          to="/"
          className={clsx(
            styles.link,
            location.pathname === '/' && styles.active
          )}
        >
          Home
        </Link>
      </li>
      {mainCategories.map((category) => (
        <li key={category.id}>
          <Link
            to={`/category/${category.slug}`}
            className={clsx(
              styles.link,
              location.pathname.startsWith(`/category/${category.slug}`) &&
                styles.active
            )}
          >
            {category.name}
          </Link>
        </li>
      ))}
      <li>
        <Link
          to="/collections"
          className={clsx(
            styles.link,
            location.pathname.startsWith('/collections') && styles.active
          )}
        >
          Collections
        </Link>
      </li>
    </ul>
  );
}

