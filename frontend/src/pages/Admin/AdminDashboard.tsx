import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI, DashboardStats, ApiError } from '@/lib/api';
import { useToast } from '@/features/toast';
import { formatCurrency } from '@/lib/currency';
import styles from './AdminDashboard.module.css';

export function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await adminAPI.getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to load dashboard stats', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className={styles.loading}>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className={styles.error}>
        <p>Failed to load dashboard data</p>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>📦</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{stats.stats.totalOrders}</div>
            <div className={styles.statLabel}>Total Orders</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>💍</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{stats.stats.totalProducts}</div>
            <div className={styles.statLabel}>Products</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>👥</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{stats.stats.totalUsers}</div>
            <div className={styles.statLabel}>Users</div>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>💰</div>
          <div className={styles.statContent}>
            <div className={styles.statValue}>{formatCurrency(stats.stats.totalRevenue)}</div>
            <div className={styles.statLabel}>Total Revenue</div>
          </div>
        </div>
      </div>

      {/* Orders by Status */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Orders by Status</h2>
        <div className={styles.statusGrid}>
          {Object.entries(stats.ordersByStatus).map(([status, count]) => (
            <div key={status} className={styles.statusCard}>
              <div className={styles.statusName}>{status}</div>
              <div className={styles.statusCount}>{count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Products */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Top Selling Products</h2>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Product</th>
                <th>Units Sold</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {stats.topProducts.length === 0 ? (
                <tr>
                  <td colSpan={3} className={styles.emptyCell}>
                    No sales data yet
                  </td>
                </tr>
              ) : (
                stats.topProducts.map((product) => (
                  <tr key={product.productId}>
                    <td>
                      <Link
                        to={`/product/${product.productSlug}`}
                        className={styles.productLink}
                      >
                        {product.productTitle}
                      </Link>
                    </td>
                    <td>{product.totalSold}</td>
                    <td>{formatCurrency(product.totalRevenue)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Orders */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Recent Orders</h2>
          <Link to="/admin/orders" className={styles.viewAllLink}>
            View All →
          </Link>
        </div>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrdersList.length === 0 ? (
                <tr>
                  <td colSpan={5} className={styles.emptyCell}>
                    No orders yet
                  </td>
                </tr>
              ) : (
                stats.recentOrdersList.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <Link
                        to={`/admin/orders/${order._id}`}
                        className={styles.orderLink}
                      >
                        #{order._id.substring(order._id.length - 8).toUpperCase()}
                      </Link>
                    </td>
                    <td>
                      {typeof order.user === 'object' && order.user
                        ? order.user.name || order.user.email
                        : 'N/A'}
                    </td>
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
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

