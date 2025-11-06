import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { orderAPI, Order, ApiError } from '@/lib/api';
import { useAuth } from '@/features/auth';
import { useToast } from '@/features/toast';
import { formatCurrency } from '@/lib/currency';
import styles from './OrderTracking.module.css';

export function OrderTracking() {
  const [searchParams, setSearchParams] = useSearchParams();
  const orderIdFromUrl = searchParams.get('id') || '';
  
  const [orderId, setOrderId] = useState(orderIdFromUrl);
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const handleTrack = async (trackId?: string) => {
    const idToTrack = trackId || orderId.trim();
    
    if (!idToTrack) {
      setError('Please enter an order ID');
      return;
    }

    if (!isAuthenticated) {
      setError('Please sign in to track your order');
      showToast('Please sign in to track your order', 'error');
      return;
    }

    setIsLoading(true);
    setError('');
    setOrder(null);

    try {
      const trackedOrder = await orderAPI.getOrderById(idToTrack);
      setOrder(trackedOrder);
      setSearchParams({ id: idToTrack });
      showToast('Order found!', 'success');
    } catch (err) {
      const apiError = err as ApiError;
      const errorMessage = apiError.message || 'Order not found';
      setError(errorMessage);
      setOrder(null);
      
      if (apiError.status === 401 || apiError.status === 403) {
        showToast('You are not authorized to view this order', 'error');
      } else if (apiError.status === 404) {
        showToast('Order not found. Please check your order ID.', 'error');
      } else {
        showToast(errorMessage, 'error');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleTrack();
  };

  // Auto-track if order ID is in URL and user is authenticated
  useEffect(() => {
    if (orderIdFromUrl && isAuthenticated && !order && !isLoading) {
      setOrderId(orderIdFromUrl);
      handleTrack(orderIdFromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderIdFromUrl, isAuthenticated]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return styles.statusPending;
      case 'processing':
        return styles.statusProcessing;
      case 'shipped':
        return styles.statusShipped;
      case 'delivered':
        return styles.statusDelivered;
      case 'cancelled':
        return styles.statusCancelled;
      default:
        return styles.statusPending;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'processing':
        return '🔄';
      case 'shipped':
        return '📦';
      case 'delivered':
        return '✅';
      case 'cancelled':
        return '❌';
      default:
        return '⏳';
    }
  };

  const getTimelineSteps = (order: Order) => {
    const steps = [
      { key: 'pending', label: 'Order Placed', date: order.createdAt },
      { key: 'processing', label: 'Processing', date: order.status === 'processing' || order.status === 'shipped' || order.status === 'delivered' ? order.updatedAt : null },
      { key: 'shipped', label: 'Shipped', date: order.status === 'shipped' || order.status === 'delivered' ? order.updatedAt : null },
      { key: 'delivered', label: 'Delivered', date: order.isDelivered && order.deliveredAt ? order.deliveredAt : null },
    ];

    const currentStatusIndex = steps.findIndex(step => step.key === order.status);
    
    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentStatusIndex,
      isCurrent: index === currentStatusIndex,
    }));
  };

  return (
    <main className={styles.orderTracking}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Track Your Order</h1>
          <p className={styles.subtitle}>
            Enter your order ID to check the status of your order
          </p>
        </div>

        {/* Search Form */}
        <div className={styles.searchSection}>
          <form onSubmit={handleSubmit} className={styles.searchForm}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Enter Order ID (e.g., 65a1b2c3d4e5f6g7h8i9j0k1)"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                className={styles.input}
                disabled={isLoading}
              />
              <button
                type="submit"
                className={styles.trackBtn}
                disabled={isLoading || !orderId.trim()}
              >
                {isLoading ? 'Tracking...' : 'Track Order'}
              </button>
            </div>
            {error && <p className={styles.error}>{error}</p>}
            {!isAuthenticated && (
              <p className={styles.authPrompt}>
                <Link to="/account">Sign in</Link> to track your orders
              </p>
            )}
          </form>
        </div>

        {/* Order Details */}
        {order && (
          <div className={styles.orderDetails}>
            {/* Order Header */}
            <div className={styles.orderHeader}>
              <div>
                <h2 className={styles.orderTitle}>Order #{order._id.substring(order._id.length - 8).toUpperCase()}</h2>
                <p className={styles.orderDate}>
                  Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
              <div className={styles.orderStatus}>
                <span className={`${styles.statusBadge} ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)} {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
            </div>

            {/* Timeline */}
            <div className={styles.timelineSection}>
              <h3 className={styles.sectionTitle}>Order Status Timeline</h3>
              <div className={styles.timeline}>
                {getTimelineSteps(order).map((step, index) => (
                  <div
                    key={step.key}
                    className={`${styles.timelineStep} ${
                      step.completed ? styles.completed : ''
                    } ${step.isCurrent ? styles.current : ''}`}
                  >
                    <div className={styles.timelineIcon}>
                      {step.completed ? '✓' : index + 1}
                    </div>
                    <div className={styles.timelineContent}>
                      <h4 className={styles.timelineLabel}>{step.label}</h4>
                      {step.date && (
                        <p className={styles.timelineDate}>
                          {new Date(step.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Items */}
            <div className={styles.itemsSection}>
              <h3 className={styles.sectionTitle}>Order Items</h3>
              <div className={styles.itemsList}>
                {order.orderItems.map((item, index) => (
                  <div key={index} className={styles.orderItem}>
                    <div className={styles.itemImage}>
                      {item.product?.images && item.product.images.length > 0 ? (
                        <img
                          src={item.product.images[0]}
                          alt={item.product.title}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/images/placeholder.svg';
                          }}
                        />
                      ) : (
                        <div className={styles.placeholderImage}>No Image</div>
                      )}
                    </div>
                    <div className={styles.itemDetails}>
                      <Link
                        to={`/product/${item.product?.slug}`}
                        className={styles.itemTitle}
                      >
                        {item.product?.title || 'Product'}
                      </Link>
                      <p className={styles.itemMeta}>
                        Quantity: {item.quantity} × {formatCurrency(item.price)}
                      </p>
                      {item.selectedOptions && (
                        <p className={styles.itemOptions}>
                          {Object.entries(item.selectedOptions)
                            .filter(([_, value]) => value)
                            .map(([key, value]) => `${key}: ${value}`)
                            .join(', ')}
                        </p>
                      )}
                    </div>
                    <div className={styles.itemPrice}>
                      {formatCurrency(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className={styles.summarySection}>
              <h3 className={styles.sectionTitle}>Order Summary</h3>
              <div className={styles.summary}>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>{formatCurrency(order.subtotal)}</span>
                </div>
                {order.discount > 0 && (
                  <div className={`${styles.summaryRow} ${styles.discount}`}>
                    <span>Discount</span>
                    <span>-{formatCurrency(order.discount)}</span>
                  </div>
                )}
                <div className={styles.summaryRow}>
                  <span>Shipping</span>
                  <span>
                    {order.shippingPrice === 0
                      ? 'Free'
                      : formatCurrency(order.shippingPrice)}
                  </span>
                </div>
                <div className={styles.summaryRowTotal}>
                  <span>Total</span>
                  <span>{formatCurrency(order.totalPrice)}</span>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className={styles.addressSection}>
              <h3 className={styles.sectionTitle}>Shipping Address</h3>
              <div className={styles.address}>
                <p className={styles.addressName}>{order.shippingAddress.name}</p>
                <p className={styles.addressLine}>{order.shippingAddress.address}</p>
                <p className={styles.addressCity}>
                  {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                  {order.shippingAddress.pincode}
                </p>
                <p className={styles.addressPhone}>
                  Phone: {order.shippingAddress.phone}
                </p>
              </div>
            </div>

            {/* Payment Info */}
            <div className={styles.paymentSection}>
              <h3 className={styles.sectionTitle}>Payment Information</h3>
              <div className={styles.paymentInfo}>
                <p>
                  <strong>Payment Method:</strong> {order.paymentMethod.toUpperCase()}
                </p>
                <p>
                  <strong>Payment Status:</strong>{' '}
                  <span
                    className={
                      order.isPaid ? styles.paid : styles.unpaid
                    }
                  >
                    {order.isPaid ? 'Paid' : 'Pending'}
                  </span>
                </p>
                {order.isPaid && order.paidAt && (
                  <p>
                    <strong>Paid On:</strong>{' '}
                    {new Date(order.paidAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className={styles.actions}>
              <Link to="/account" className={styles.viewAllBtn}>
                View All Orders
              </Link>
              <Link to="/" className={styles.continueBtn}>
                Continue Shopping
              </Link>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!order && !isLoading && !error && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>📦</div>
            <h3>Track Your Order</h3>
            <p>Enter your order ID above to see the status and details of your order.</p>
            {isAuthenticated && (
              <Link to="/account" className={styles.viewOrdersLink}>
                View All My Orders
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

