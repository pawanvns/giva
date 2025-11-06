import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/features/cart';
import { formatCurrency } from '@/lib/currency';
import { productsData } from '@/data/products';
import styles from './Checkout.module.css';

export function Checkout() {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = Math.random().toString(36).substring(7);
    clearCart();
    navigate(`/order-success?orderId=${orderId}`);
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
              <button type="submit" className={styles.placeOrderBtn}>
                Place Order
              </button>
            </aside>
          </div>
        </form>
      </div>
    </main>
  );
}

