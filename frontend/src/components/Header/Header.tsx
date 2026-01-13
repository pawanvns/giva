import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@/features/cart';
import { useWishlist } from '@/features/wishlist';
import { useAuth } from '@/features/auth';
import { SearchAutocomplete } from '@/components/SearchAutocomplete';
import { Drawer } from '@/components/Drawer';
import { AuthModal } from '@/components/Auth';
import { Nav } from '../Nav';
import { MegaMenu } from '../MegaMenu';
import { productsData } from '@/data/products';
import { categoriesData } from '@/data/categories';
import styles from './Header.module.css';
import clsx from 'clsx';

export function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { getTotalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartCount = getTotalItems();
  const wishlistCount = wishlistItems.length;

  const handleSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <>
      <header
        className={clsx(styles.header, isSticky && styles.sticky)}
        role="banner"
      >
        {/* Announcement Bar */}
        <div className={styles.announcement}>
          <div className="container">
            <p className={styles.announcementText}>
              🎉 Free Shipping on Orders Above ₹1999 | Festival Sale: Up to 50% Off
            </p>
          </div>
        </div>

        {/* Main Header */}
        <div className={styles.main}>
          <div className="container">
            <div className={styles.content}>
              {/* Mobile Menu Toggle */}
              <button
                className={styles.mobileMenuBtn}
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                ☰
              </button>

              {/* Logo */}
              <Link to="/" className={styles.logo}>
                <img 
                  src="/images/logo.png" 
                  alt="Giva" 
                  className={styles.logoImage}
                />
              </Link>

              {/* Desktop Navigation */}
              <nav className={styles.nav} aria-label="Main navigation">
                <Nav />
              </nav>

              {/* Search */}
              <div className={styles.search}>
                <SearchAutocomplete
                  products={productsData}
                  onSearch={handleSearch}
                />
              </div>

              {/* Actions */}
              <div className={styles.actions}>
                {isAuthenticated ? (
                  <div className={styles.userMenu}>
                    <Link
                      to="/account"
                      className={styles.userBtn}
                      aria-label="Account"
                    >
                      <span className={styles.userIcon}>👤</span>
                      <span className={styles.userName}>{user?.name}</span>
                    </Link>
                    <button
                      className={styles.logoutBtn}
                      onClick={logout}
                      aria-label="Logout"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <button
                    className={styles.iconBtn}
                    onClick={() => setIsAuthOpen(true)}
                    aria-label="Sign In"
                  >
                    👤
                  </button>
                )}
                <Link
                  to="/wishlist"
                  className={styles.iconBtn}
                  aria-label="Wishlist"
                >
                  ♡
                  {wishlistCount > 0 && (
                    <span className={styles.badge}>{wishlistCount}</span>
                  )}
                </Link>
                <button
                  className={styles.iconBtn}
                  onClick={() => setIsCartOpen(true)}
                  aria-label="Cart"
                >
                  🛒
                  {cartCount > 0 && (
                    <span className={styles.badge}>{cartCount}</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mega Menu */}
        <MegaMenu categories={categoriesData} />
      </header>

      {/* Mobile Menu Drawer */}
      <Drawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        position="left"
        size="md"
        title="Menu"
      >
        <Nav isMobile />
      </Drawer>

      {/* Cart Drawer */}
      <Drawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        position="right"
        size="md"
        title="Shopping Cart"
      >
        <div className={styles.cartContent}>
          <p>Your cart items will appear here.</p>
          <Link
            to="/cart"
            className={styles.viewCartBtn}
            onClick={() => setIsCartOpen(false)}
          >
            View Full Cart
          </Link>
        </div>
      </Drawer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
    </>
  );
}

