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

// Lazy load static pages
export const About = lazy(() => import('@/pages/About').then((m) => ({ default: m.About })));
export const Contact = lazy(() => import('@/pages/Contact').then((m) => ({ default: m.Contact })));
export const ShippingReturns = lazy(() => import('@/pages/ShippingReturns').then((m) => ({ default: m.ShippingReturns })));
export const Terms = lazy(() => import('@/pages/Terms').then((m) => ({ default: m.Terms })));
export const Privacy = lazy(() => import('@/pages/Privacy').then((m) => ({ default: m.Privacy })));
export const Warranty = lazy(() => import('@/pages/Warranty').then((m) => ({ default: m.Warranty })));
export const SizeGuide = lazy(() => import('@/pages/SizeGuide').then((m) => ({ default: m.SizeGuide })));
export const CareInstructions = lazy(() => import('@/pages/CareInstructions').then((m) => ({ default: m.CareInstructions })));
export const RefundPolicy = lazy(() => import('@/pages/RefundPolicy').then((m) => ({ default: m.RefundPolicy })));

// Lazy load Account page
export const Account = lazy(() => import('@/pages/Account').then((m) => ({ default: m.Account })));

