import { lazy } from 'react';

// Lazy load pages for code splitting
export const Home = lazy(() => import('@/pages/Home').then((m) => ({ default: m.Home })));
export const Product = lazy(() => import('@/pages/Product').then((m) => ({ default: m.Product })));
export const Category = lazy(() => import('@/pages/Category').then((m) => ({ default: m.Category })));
export const Collection = lazy(() => import('@/pages/Collection').then((m) => ({ default: m.Collection })));
export const Search = lazy(() => import('@/pages/Search').then((m) => ({ default: m.Search })));
export const Cart = lazy(() => import('@/pages/Cart').then((m) => ({ default: m.Cart })));
export const Checkout = lazy(() => import('@/pages/Checkout').then((m) => ({ default: m.Checkout })));
export const Wishlist = lazy(() => import('@/pages/Wishlist').then((m) => ({ default: m.Wishlist })));
export const OrderSuccess = lazy(() => import('@/pages/OrderSuccess').then((m) => ({ default: m.OrderSuccess })));
export const FAQ = lazy(() => import('@/pages/FAQ').then((m) => ({ default: m.FAQ })));

// Simple static pages
const About = () => (
  <main style={{ padding: '4rem 0', minHeight: '100vh' }}>
    <div className="container">
      <h1>About Us</h1>
      <p>About Aurora Jewel Co. content...</p>
    </div>
  </main>
);

const Contact = () => (
  <main style={{ padding: '4rem 0', minHeight: '100vh' }}>
    <div className="container">
      <h1>Contact Us</h1>
      <p>Contact information...</p>
    </div>
  </main>
);

const ShippingReturns = () => (
  <main style={{ padding: '4rem 0', minHeight: '100vh' }}>
    <div className="container">
      <h1>Shipping & Returns</h1>
      <p>Shipping and returns policy...</p>
    </div>
  </main>
);

const Terms = () => (
  <main style={{ padding: '4rem 0', minHeight: '100vh' }}>
    <div className="container">
      <h1>Terms & Conditions</h1>
      <p>Terms and conditions...</p>
    </div>
  </main>
);

const Privacy = () => (
  <main style={{ padding: '4rem 0', minHeight: '100vh' }}>
    <div className="container">
      <h1>Privacy Policy</h1>
      <p>Privacy policy...</p>
    </div>
  </main>
);

const Account = () => (
  <main style={{ padding: '4rem 0', minHeight: '100vh' }}>
    <div className="container">
      <h1>My Account</h1>
      <p>Account dashboard (mock)...</p>
    </div>
  </main>
);

export { About, Contact, ShippingReturns, Terms, Privacy, Account };

