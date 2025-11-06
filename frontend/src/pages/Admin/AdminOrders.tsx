import { useState, useEffect } from 'react';
import { adminAPI, Order, ApiError } from '@/lib/api';
import { useToast } from '@/features/toast';
import { formatCurrency } from '@/lib/currency';
import styles from './AdminOrders.module.css';

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const { showToast } = useToast();

  useEffect(() => {
    loadOrders();
  }, [page, statusFilter]);

  const loadOrders = async () => {
    setIsLoading(true);
    try {
      const data = await adminAPI.getAllOrders({
        page,
        limit: 20,
        status: statusFilter || undefined,
      });
      setOrders(data.orders);
      setTotalPages(data.pages);
    } catch (error) {
      console.error('Error loading orders:', error);
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to load orders', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    try {
      await adminAPI.updateOrderStatus(orderId, { status: newStatus });
      showToast('Order status updated', 'success');
      loadOrders();
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to update order status', 'error');
    }
  };

  if (isLoading && orders.length === 0) {
    return (
      <div className={styles.loading}>
        <p>Loading orders...</p>
      </div>
    );
  }

  return (
    <div className={styles.orders}>
      <div className={styles.filters}>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className={styles.filterSelect}
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className={styles.emptyCell}>
                  No orders found
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id}>
                  <td>
                    <span className={styles.orderId}>
                      #{order._id.substring(order._id.length - 8).toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {typeof order.user === 'object' && order.user
                      ? order.user.name || order.user.email
                      : 'N/A'}
                  </td>
                  <td>{order.orderItems.length} item(s)</td>
                  <td>{formatCurrency(order.totalPrice)}</td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                      className={styles.statusSelect}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={styles.pageBtn}
          >
            Previous
          </button>
          <span className={styles.pageInfo}>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className={styles.pageBtn}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

