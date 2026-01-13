import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/features/cart';
import { useAuth } from '@/features/auth';
import { useToast } from '@/features/toast';
import { formatCurrency } from '@/lib/currency';
import { productsData } from '@/data/products';
import { orderAPI, productAPI, ApiError, authAPI } from '@/lib/api';
import styles from './Checkout.module.css';

export function Checkout() {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    shippingMethod: 'standard',
    paymentMethod: 'card',
  });

  const subtotal = getTotalPrice(productsData);
  const shipping = formData.shippingMethod === 'express' ? 200 : subtotal >= 1999 ? 0 : 100;
  const discount = subtotal >= 1500 ? subtotal * 0.1 : 0;
  const total = subtotal - discount + shipping;

  // Load user's default address if authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      const loadUserAddress = async () => {
        try {
          const profile = await authAPI.getProfile();
          if (profile.addresses && profile.addresses.length > 0) {
            const defaultAddress = profile.addresses.find((addr) => addr.isDefault) || profile.addresses[0];
            if (defaultAddress) {
              setFormData((prev) => ({
                ...prev,
                name: defaultAddress.name,
                phone: defaultAddress.phone,
                address: defaultAddress.address,
                city: defaultAddress.city,
                state: defaultAddress.state,
                pincode: defaultAddress.pincode,
              }));
            }
          }
        } catch (error) {
          console.error('Error loading user address:', error);
        }
      };
      loadUserAddress();
    }
  }, [isAuthenticated, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // If user is authenticated, use their info, otherwise use form data
      const shippingAddress = {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      };

      // Fetch products from backend to get MongoDB _id for each cart item
      const orderItems = await Promise.all(
        items.map(async (item) => {
          // Find product in local data to get slug
          const localProduct = productsData.find((p) => p.id === item.productId);
          if (!localProduct) {
            throw new Error(`Product not found: ${item.productId}`);
          }

          // Fetch product from backend to get MongoDB _id
          const backendProduct = await productAPI.getProductBySlug(localProduct.slug);
          
          if (!backendProduct || !backendProduct._id) {
            throw new Error(`Product not found in database: ${localProduct.slug}`);
          }

          return {
            product: backendProduct._id, // MongoDB _id
            quantity: item.quantity,
            price: localProduct.price, // Use price from local data
            selectedOptions: item.selectedOptions || {},
          };
        })
      );

      // Create order in database
      const order = await orderAPI.createOrder({
        orderItems,
        shippingAddress,
        paymentMethod: formData.paymentMethod,
        subtotal,
        discount,
        shippingPrice: shipping,
        totalPrice: total,
      });

      if (!order || !order._id) {
        throw new Error('Order creation failed - no order ID returned');
      }

      clearCart();
      showToast('Order placed successfully!', 'success');
      navigate(`/order-success?orderId=${order._id}`);
    } catch (error) {
      console.error('Error placing order:', error);
      const apiError = error as ApiError;
      let errorMessage = 'Failed to place order. Please try again.';

      if (apiError.message) {
        errorMessage = apiError.message;
      } else if (apiError.status === 401) {
        errorMessage = 'Please sign in to place an order.';
        navigate('/');
      } else if (apiError.status === 0) {
        errorMessage = 'Cannot connect to server. Please check if the backend is running.';
      }

      showToast(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className={styles.checkout}>
        <div className="container">
          <p>Your cart is empty</p>
          <button onClick={() => navigate('/')}>Continue Shopping</button>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.checkout}>
      <div className="container">
        <h1 className={styles.title}>Checkout</h1>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.content}>
            <div className={styles.sections}>
              <section className={styles.section}>
                <h2>Shipping Address</h2>
                <div className={styles.formGrid}>
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                  <textarea
                    placeholder="Address"
                    required
                    rows={3}
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="City"
                    required
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="State"
                    required
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    required
                    pattern="[0-9]{6}"
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        pincode: e.target.value.replace(/\D/g, ''),
                      })
                    }
                  />
                </div>
              </section>

              <section className={styles.section}>
                <h2>Shipping Method</h2>
                <div className={styles.radioGroup}>
                  <label>
                    <input
                      type="radio"
                      name="shipping"
                      value="standard"
                      checked={formData.shippingMethod === 'standard'}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          shippingMethod: e.target.value,
                        })
                      }
                    />
                    <span>Standard (3-5 days) - {shipping === 0 ? 'Free' : formatCurrency(100)}</span>
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="shipping"
                      value="express"
                      checked={formData.shippingMethod === 'express'}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          shippingMethod: e.target.value,
                        })
                      }
                    />
                    <span>Express (2-3 days) - {formatCurrency(200)}</span>
                  </label>
                </div>
              </section>

              <section className={styles.section}>
                <h2>Payment Method</h2>
                <div className={styles.radioGroup}>
                  <label>
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          paymentMethod: e.target.value,
                        })
                      }
                    />
                    <span>Credit/Debit Card</span>
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          paymentMethod: e.target.value,
                        })
                      }
                    />
                    <span>UPI</span>
                  </label>
                  <label>
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          paymentMethod: e.target.value,
                        })
                      }
                    />
                    <span>Cash on Delivery</span>
                  </label>
                </div>
              </section>
            </div>

            <aside className={styles.summary}>
              <h2>Order Summary</h2>
              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className={styles.summaryRow}>
                  <span>Discount</span>
                  <span className={styles.discount}>
                    -{formatCurrency(discount)}
                  </span>
                </div>
              )}
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? 'Free' : formatCurrency(shipping)}
                </span>
              </div>
              <div className={styles.summaryRowTotal}>
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <button
                type="submit"
                className={styles.placeOrderBtn}
                disabled={isLoading}
              >
                {isLoading ? 'Placing Order...' : 'Place Order'}
              </button>
            </aside>
          </div>
        </form>
      </div>
    </main>
  );
}

