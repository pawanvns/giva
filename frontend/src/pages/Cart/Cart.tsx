import { Link } from 'react-router-dom';
import { useCart } from '@/features/cart';
import { QuantityStepper } from '@/components/QuantityStepper';
import { Price } from '@/components/Price';
import { formatCurrency } from '@/lib/currency';
import { productsData } from '@/data/products';
import styles from './Cart.module.css';

export function Cart() {
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } =
    useCart();

  const cartProducts = items.map((item) => {
    const product = productsData.find((p) => p.id === item.productId);
    return { ...item, product };
  });

  const subtotal = getTotalPrice(productsData);
  const shipping = subtotal >= 1999 ? 0 : 100;
  const discount = subtotal >= 1500 ? subtotal * 0.1 : 0; // Mock coupon: AURORA10
  const total = subtotal - discount + shipping;

  if (items.length === 0) {
    return (
      <main className={styles.cart}>
        <div className="container">
          <h1 className={styles.title}>Shopping Cart</h1>
          <div className={styles.empty}>
            <p>Your cart is empty</p>
            <Link to="/" className={styles.continueShopping}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.cart}>
      <div className="container">
        <h1 className={styles.title}>Shopping Cart</h1>

        <div className={styles.content}>
          <div className={styles.items}>
            {cartProducts.map((item) => {
              if (!item.product) return null;

              return (
                <div key={`${item.productId}-${JSON.stringify(item.selectedOptions)}`} className={styles.item}>
                  <Link
                    to={`/product/${item.product.slug}`}
                    className={styles.image}
                  >
                    <img
                      src={item.product.images[0] || '/images/placeholder.jpg'}
                      alt={item.product.title}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          '/images/placeholder.jpg';
                      }}
                    />
                  </Link>

                  <div className={styles.details}>
                    <Link to={`/product/${item.product.slug}`}>
                      <h3 className={styles.productTitle}>
                        {item.product.title}
                      </h3>
                    </Link>
                    {item.selectedOptions && (
                      <div className={styles.options}>
                        {item.selectedOptions.size && (
                          <span>Size: {item.selectedOptions.size}</span>
                        )}
                        {item.selectedOptions.finish && (
                          <span>Finish: {item.selectedOptions.finish}</span>
                        )}
                      </div>
                    )}
                    <Price
                      price={item.product.price}
                      mrp={item.product.mrp}
                      size="sm"
                    />
                  </div>

                  <div className={styles.quantity}>
                    <QuantityStepper
                      value={item.quantity}
                      onChange={(qty) =>
                        updateQuantity(item.productId, qty)
                      }
                      max={item.product.stock}
                    />
                  </div>

                  <div className={styles.price}>
                    <Price
                      price={item.product.price * item.quantity}
                      size="md"
                    />
                  </div>

                  <button
                    className={styles.remove}
                    onClick={() => removeItem(item.productId)}
                    aria-label="Remove item"
                  >
                    ×
                  </button>
                </div>
              );
            })}

            <button
              className={styles.clearCart}
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>

          <aside className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className={styles.summaryRow}>
                <span>Discount (AURORA10)</span>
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
            <Link to="/checkout" className={styles.checkoutBtn}>
              Proceed to Checkout
            </Link>
            <Link to="/" className={styles.continueShopping}>
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

