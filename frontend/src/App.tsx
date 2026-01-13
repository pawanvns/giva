import { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ToastContainer } from '@/components/Toast';
import { CartProvider } from '@/features/cart';
import { WishlistProvider } from '@/features/wishlist';
import { ToastProvider } from '@/features/toast';
import { AuthProvider } from '@/features/auth';
import { RecentlyViewedProvider } from '@/features/recentlyViewed';
import {
  Home,
  Product,
  Category,
  Collection,
  Search,
  Cart,
  Checkout,
  Wishlist,
  OrderSuccess,
  FAQ,
  About,
  Contact,
  ShippingReturns,
  Terms,
  Privacy,
  Warranty,
  SizeGuide,
  CareInstructions,
  RefundPolicy,
  Account,
} from './routes';
import { OrderTracking } from './pages/OrderTracking';
import { OrderDetail } from './pages/OrderDetail';
import {
  AdminLogin,
  AdminLayout,
  AdminDashboard,
  AdminOrders,
  AdminUsers,
  AdminProducts,
} from './pages/Admin';
import { ProductCardSkeleton } from '@/components/Skeletons';
import styles from './App.module.css';

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <RecentlyViewedProvider>
                <div className={styles.app}>
              <Header />
              <main className={styles.main}>
                <Suspense
                  fallback={
                    <div className="container">
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(4, 1fr)',
                          gap: '1.5rem',
                          padding: '2rem 0',
                        }}
                      >
                        {Array.from({ length: 8 }).map((_, i) => (
                          <ProductCardSkeleton key={i} />
                        ))}
                      </div>
                    </div>
                  }
                >
                  <Routes>
                    {/* Admin Routes */}
                    <Route path="/admin/login" element={<AdminLogin />} />
                    <Route path="/admin" element={<AdminLayout />}>
                      <Route path="dashboard" element={<AdminDashboard />} />
                      <Route path="orders" element={<AdminOrders />} />
                      <Route path="products" element={<AdminProducts />} />
                      <Route path="users" element={<AdminUsers />} />
                    </Route>

                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/product/:slug" element={<Product />} />
                    <Route path="/category/:slug" element={<Category />} />
                    <Route path="/collection/:slug" element={<Collection />} />
                    <Route path="/search" element={<Search />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/order-success" element={<OrderSuccess />} />
                    <Route path="/order-tracking" element={<OrderTracking />} />
                    <Route path="/order/:id" element={<OrderDetail />} />
                    <Route path="/faq" element={<FAQ />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route
                      path="/shipping-returns"
                      element={<ShippingReturns />}
                    />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="/privacy" element={<Privacy />} />
                    <Route path="/warranty" element={<Warranty />} />
                    <Route path="/size-guide" element={<SizeGuide />} />
                    <Route path="/care-instructions" element={<CareInstructions />} />
                    <Route path="/refund-policy" element={<RefundPolicy />} />
                    <Route path="/account" element={<Account />} />
                  </Routes>
                </Suspense>
              </main>
              <Footer />
              <ToastContainer />
              </div>
              </RecentlyViewedProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;

