import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { orderAPI, Order, ApiError } from '@/lib/api';
import { useAuth } from '@/features/auth';
import { useToast } from '@/features/toast';
import { formatCurrency } from '@/lib/currency';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import styles from './OrderDetail.module.css';

export function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    if (!id) {
      setError('Order ID is required');
      setIsLoading(false);
      return;
    }

    if (!isAuthenticated) {
      setError('Please sign in to view order details');
      setIsLoading(false);
      showToast('Please sign in to view order details', 'error');
      navigate('/account');
      return;
    }

    const loadOrder = async () => {
      setIsLoading(true);
      setError('');
      try {
        const orderData = await orderAPI.getOrderById(id);
        setOrder(orderData);
      } catch (err) {
        const apiError = err as ApiError;
        const errorMessage = apiError.message || 'Failed to load order';
        setError(errorMessage);
        setOrder(null);

        if (apiError.status === 401 || apiError.status === 403) {
          showToast('You are not authorized to view this order', 'error');
          navigate('/account');
        } else if (apiError.status === 404) {
          showToast('Order not found', 'error');
        } else {
          showToast(errorMessage, 'error');
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadOrder();
  }, [id, isAuthenticated, navigate, showToast]);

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
      {
        key: 'processing',
        label: 'Processing',
        date:
          order.status === 'processing' ||
          order.status === 'shipped' ||
          order.status === 'delivered'
            ? order.updatedAt
            : null,
      },
      {
        key: 'shipped',
        label: 'Shipped',
        date:
          order.status === 'shipped' || order.status === 'delivered'
            ? order.updatedAt
            : null,
      },
      {
        key: 'delivered',
        label: 'Delivered',
        date:
          order.isDelivered && order.deliveredAt ? order.deliveredAt : null,
      },
    ];

    const currentStatusIndex = steps.findIndex(
      (step) => step.key === order.status
    );

    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentStatusIndex,
      isCurrent: index === currentStatusIndex,
    }));
  };

  if (isLoading) {
    return (
      <main className={styles.orderDetail}>
        <div className="container">
          <div className={styles.loading}>
            <p>Loading order details...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error && !order) {
    return (
      <main className={styles.orderDetail}>
        <div className="container">
          <div className={styles.error}>
            <h2>Error</h2>
            <p>{error}</p>
            <Link to="/account" className={styles.backBtn}>
              Back to Orders
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!order) {
    return null;
  }

  return (
    <main className={styles.orderDetail}>
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Account', to: '/account' },
            { label: 'Order Details' },
          ]}
        />

        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>
              Order #{order._id.substring(order._id.length - 8).toUpperCase()}
            </h1>
            <p className={styles.date}>
              Placed on{' '}
              {new Date(order.createdAt).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          <div className={styles.statusBadge}>
            <span className={getStatusColor(order.status)}>
              {getStatusIcon(order.status)}{' '}
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>
        </div>

        <div className={styles.content}>
          {/* Timeline */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Order Status</h2>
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
                        {new Date(step.date).toLocaleDateString('en-IN', {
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
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Order Items</h2>
            <div className={styles.itemsList}>
              {order.orderItems.map((item, index) => (
                <div key={index} className={styles.orderItem}>
                  <div className={styles.itemImage}>
                    {item.product?.images && item.product.images.length > 0 ? (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title || 'Product'}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            '/images/placeholder.svg';
                        }}
                      />
                    ) : (
                      <div className={styles.placeholderImage}>
                        No Image
                      </div>
                    )}
                  </div>
                  <div className={styles.itemDetails}>
                    {item.product?.slug ? (
                      <Link
                        to={`/product/${item.product.slug}`}
                        className={styles.itemTitle}
                      >
                        {item.product.title || 'Product'}
                      </Link>
                    ) : (
                      <span className={styles.itemTitle}>
                        {item.product?.title || 'Product'}
                      </span>
                    )}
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

          {/* Order Summary & Shipping */}
          <div className={styles.grid}>
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Order Summary</h2>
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

            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Shipping Address</h2>
              <div className={styles.address}>
                <p className={styles.addressName}>
                  {order.shippingAddress.name}
                </p>
                <p className={styles.addressLine}>
                  {order.shippingAddress.address}
                </p>
                <p className={styles.addressCity}>
                  {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                  {order.shippingAddress.pincode}
                </p>
                <p className={styles.addressPhone}>
                  Phone: {order.shippingAddress.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Payment Information</h2>
            <div className={styles.paymentInfo}>
              <p>
                <strong>Payment Method:</strong>{' '}
                {order.paymentMethod.toUpperCase()}
              </p>
              <p>
                <strong>Payment Status:</strong>{' '}
                <span className={order.isPaid ? styles.paid : styles.unpaid}>
                  {order.isPaid ? 'Paid' : 'Pending'}
                </span>
              </p>
              {order.isPaid && order.paidAt && (
                <p>
                  <strong>Paid On:</strong>{' '}
                  {new Date(order.paidAt).toLocaleDateString('en-IN', {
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
      </div>
    </main>
  );
}

