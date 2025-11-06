import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/features/auth';
import { authAPI, orderAPI, ApiError, Order } from '@/lib/api';
import { useToast } from '@/features/toast';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { formatCurrency } from '@/lib/currency';
import styles from './Account.module.css';

type TabType = 'profile' | 'addresses' | 'orders' | 'settings';

interface Address {
  _id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export function Account() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, refreshUser, updateUser } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [isLoading, setIsLoading] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [addressForm, setAddressForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false,
  });
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
      showToast('Please sign in to access your account', 'error');
      return;
    }

    if (user) {
      setProfileForm({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      });
      setAddresses(user.addresses || []);
    }
  }, [user, isAuthenticated, navigate, showToast]);

  // Load orders when orders tab is active
  useEffect(() => {
    if (activeTab === 'orders' && isAuthenticated) {
      loadOrders();
    }
  }, [activeTab, isAuthenticated]);

  const loadOrders = async () => {
    setOrdersLoading(true);
    try {
      const userOrders = await orderAPI.getMyOrders();
      console.log('Orders loaded:', userOrders);
      setOrders(userOrders);
    } catch (error) {
      console.error('Error loading orders:', error);
      const apiError = error as ApiError;
      if (apiError.status === 401 || apiError.message.includes('Unauthorized')) {
        showToast('Please sign in again', 'error');
        logout();
        navigate('/');
      } else if (apiError.status === 500) {
        showToast('Server error. Please try again later.', 'error');
      } else {
        showToast(apiError.message || 'Failed to load orders', 'error');
      }
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const updated = await authAPI.updateProfile(profileForm);
      updateUser(updated);
      setIsEditingProfile(false);
      showToast('Profile updated successfully!', 'success');
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to update profile', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!addressForm.name || !addressForm.phone || !addressForm.address || 
        !addressForm.city || !addressForm.state || !addressForm.pincode) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    setIsLoading(true);

    try {
      console.log('Adding address:', addressForm);
      const newAddresses = await authAPI.addAddress(addressForm);
      console.log('Address added successfully:', newAddresses);
      setAddresses(newAddresses);
      setAddressForm({
        name: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        isDefault: false,
      });
      showToast('Address added successfully!', 'success');
      await refreshUser();
    } catch (error) {
      console.error('Error adding address:', error);
      const apiError = error as ApiError;
      const errorMessage = apiError.message || 'Failed to add address';
      showToast(errorMessage, 'error');
      
      // Log more details for debugging
      if (errorMessage.includes('Unauthorized') || errorMessage.includes('token')) {
        showToast('Please sign in again', 'error');
        logout();
        navigate('/');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAddressId) return;

    setIsLoading(true);

    try {
      const updatedAddresses = await authAPI.updateAddress(editingAddressId, addressForm);
      setAddresses(updatedAddresses);
      setEditingAddressId(null);
      setAddressForm({
        name: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        isDefault: false,
      });
      showToast('Address updated successfully!', 'success');
      await refreshUser();
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to update address', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    if (!confirm('Are you sure you want to delete this address?')) return;

    setIsLoading(true);

    try {
      const updatedAddresses = await authAPI.deleteAddress(addressId);
      setAddresses(updatedAddresses);
      showToast('Address deleted successfully!', 'success');
      await refreshUser();
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message || 'Failed to delete address', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const startEditAddress = (address: Address) => {
    setEditingAddressId(address._id);
    setAddressForm({
      name: address.name,
      phone: address.phone,
      address: address.address,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      isDefault: address.isDefault,
    });
  };

  const cancelEditAddress = () => {
    setEditingAddressId(null);
    setAddressForm({
      name: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      isDefault: false,
    });
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'My Account' },
  ];

  return (
    <main className={styles.account}>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} className={styles.breadcrumbs} />

        <div className={styles.header}>
          <h1 className={styles.title}>My Account</h1>
          <p className={styles.welcome}>Welcome back, {user.name}!</p>
        </div>

        <div className={styles.content}>
          {/* Sidebar Navigation */}
          <aside className={styles.sidebar}>
            <nav className={styles.nav}>
              <button
                className={`${styles.navItem} ${activeTab === 'profile' ? styles.active : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <span className={styles.navIcon}>👤</span>
                Profile
              </button>
              <button
                className={`${styles.navItem} ${activeTab === 'addresses' ? styles.active : ''}`}
                onClick={() => setActiveTab('addresses')}
              >
                <span className={styles.navIcon}>📍</span>
                Addresses
              </button>
              <button
                className={`${styles.navItem} ${activeTab === 'orders' ? styles.active : ''}`}
                onClick={() => setActiveTab('orders')}
              >
                <span className={styles.navIcon}>📦</span>
                Orders
              </button>
              <button
                className={`${styles.navItem} ${activeTab === 'settings' ? styles.active : ''}`}
                onClick={() => setActiveTab('settings')}
              >
                <span className={styles.navIcon}>⚙️</span>
                Settings
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <div className={styles.main}>
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className={styles.tabContent}>
                <h2 className={styles.tabTitle}>Profile Information</h2>
                
                {!isEditingProfile ? (
                  <div className={styles.profileView}>
                    <div className={styles.profileInfo}>
                      <div className={styles.infoRow}>
                        <span className={styles.label}>Name:</span>
                        <span className={styles.value}>{user.name}</span>
                      </div>
                      <div className={styles.infoRow}>
                        <span className={styles.label}>Email:</span>
                        <span className={styles.value}>{user.email}</span>
                      </div>
                      {user.phone && (
                        <div className={styles.infoRow}>
                          <span className={styles.label}>Phone:</span>
                          <span className={styles.value}>{user.phone}</span>
                        </div>
                      )}
                      <div className={styles.infoRow}>
                        <span className={styles.label}>Role:</span>
                        <span className={styles.value}>{user.role}</span>
                      </div>
                    </div>
                    <button
                      className={styles.editBtn}
                      onClick={() => setIsEditingProfile(true)}
                    >
                      Edit Profile
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleProfileUpdate} className={styles.form}>
                    <div className={styles.field}>
                      <label htmlFor="name">Full Name</label>
                      <input
                        id="name"
                        type="text"
                        value={profileForm.name}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, name: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="email">Email</label>
                      <input
                        id="email"
                        type="email"
                        value={profileForm.email}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, email: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="phone">Phone</label>
                      <input
                        id="phone"
                        type="tel"
                        value={profileForm.phone}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, phone: e.target.value })
                        }
                      />
                    </div>

                    <div className={styles.formActions}>
                      <button
                        type="button"
                        className={styles.cancelBtn}
                        onClick={() => {
                          setIsEditingProfile(false);
                          setProfileForm({
                            name: user.name || '',
                            email: user.email || '',
                            phone: user.phone || '',
                          });
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className={styles.saveBtn}
                        disabled={isLoading}
                      >
                        {isLoading ? 'Saving...' : 'Save Changes'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className={styles.tabContent}>
                <h2 className={styles.tabTitle}>Saved Addresses</h2>

                {/* Address List */}
                {addresses.length > 0 && (
                  <div className={styles.addressList}>
                    {addresses.map((address) => (
                      <div key={address._id} className={styles.addressCard}>
                        {address.isDefault && (
                          <span className={styles.defaultBadge}>Default</span>
                        )}
                        <div className={styles.addressInfo}>
                          <p className={styles.addressName}>{address.name}</p>
                          <p className={styles.addressText}>{address.address}</p>
                          <p className={styles.addressText}>
                            {address.city}, {address.state} - {address.pincode}
                          </p>
                          <p className={styles.addressText}>Phone: {address.phone}</p>
                        </div>
                        <div className={styles.addressActions}>
                          <button
                            className={styles.actionBtn}
                            onClick={() => startEditAddress(address)}
                          >
                            Edit
                          </button>
                          <button
                            className={`${styles.actionBtn} ${styles.deleteBtn}`}
                            onClick={() => handleDeleteAddress(address._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add/Edit Address Form */}
                <div className={styles.addressForm}>
                  <h3 className={styles.formTitle}>
                    {editingAddressId ? 'Edit Address' : 'Add New Address'}
                  </h3>
                  <form
                    onSubmit={editingAddressId ? handleUpdateAddress : handleAddAddress}
                    className={styles.form}
                  >
                    <div className={styles.formGrid}>
                      <div className={styles.field}>
                        <label htmlFor="addr-name">Full Name</label>
                        <input
                          id="addr-name"
                          type="text"
                          value={addressForm.name}
                          onChange={(e) =>
                            setAddressForm({ ...addressForm, name: e.target.value })
                          }
                          required
                        />
                      </div>

                      <div className={styles.field}>
                        <label htmlFor="addr-phone">Phone</label>
                        <input
                          id="addr-phone"
                          type="tel"
                          value={addressForm.phone}
                          onChange={(e) =>
                            setAddressForm({ ...addressForm, phone: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="addr-address">Address</label>
                      <textarea
                        id="addr-address"
                        value={addressForm.address}
                        onChange={(e) =>
                          setAddressForm({ ...addressForm, address: e.target.value })
                        }
                        rows={3}
                        required
                      />
                    </div>

                    <div className={styles.formGrid}>
                      <div className={styles.field}>
                        <label htmlFor="addr-city">City</label>
                        <input
                          id="addr-city"
                          type="text"
                          value={addressForm.city}
                          onChange={(e) =>
                            setAddressForm({ ...addressForm, city: e.target.value })
                          }
                          required
                        />
                      </div>

                      <div className={styles.field}>
                        <label htmlFor="addr-state">State</label>
                        <input
                          id="addr-state"
                          type="text"
                          value={addressForm.state}
                          onChange={(e) =>
                            setAddressForm({ ...addressForm, state: e.target.value })
                          }
                          required
                        />
                      </div>

                      <div className={styles.field}>
                        <label htmlFor="addr-pincode">Pincode</label>
                        <input
                          id="addr-pincode"
                          type="text"
                          value={addressForm.pincode}
                          onChange={(e) =>
                            setAddressForm({ ...addressForm, pincode: e.target.value })
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className={styles.field}>
                      <label className={styles.checkboxLabel}>
                        <input
                          type="checkbox"
                          checked={addressForm.isDefault}
                          onChange={(e) =>
                            setAddressForm({ ...addressForm, isDefault: e.target.checked })
                          }
                        />
                        Set as default address
                      </label>
                    </div>

                    <div className={styles.formActions}>
                      {editingAddressId && (
                        <button
                          type="button"
                          className={styles.cancelBtn}
                          onClick={cancelEditAddress}
                          disabled={isLoading}
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="submit"
                        className={styles.saveBtn}
                        disabled={isLoading}
                      >
                        {isLoading
                          ? 'Saving...'
                          : editingAddressId
                          ? 'Update Address'
                          : 'Add Address'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className={styles.tabContent}>
                <h2 className={styles.tabTitle}>Order History</h2>
                
                {ordersLoading ? (
                  <div className={styles.loadingState}>
                    <p>Loading orders...</p>
                  </div>
                ) : orders.length === 0 ? (
                  <div className={styles.emptyState}>
                    <span className={styles.emptyIcon}>📦</span>
                    <p>No orders yet</p>
                    <p className={styles.emptyText}>
                      When you place an order, it will appear here.
                    </p>
                    <Link to="/" className={styles.shopBtn}>
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className={styles.ordersList}>
                    {orders.map((order) => (
                      <div key={order._id} className={styles.orderCard}>
                        <div className={styles.orderHeader}>
                          <div className={styles.orderInfo}>
                            <h3 className={styles.orderId}>
                              Order #{order._id.substring(order._id.length - 8).toUpperCase()}
                            </h3>
                            <p className={styles.orderDate}>
                              Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              })}
                            </p>
                          </div>
                          <div className={styles.orderStatus}>
                            <span className={`${styles.statusBadge} ${styles[order.status]}`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </div>
                        </div>

                        <div className={styles.orderItems}>
                          {order.orderItems.map((item, index) => (
                            <div key={index} className={styles.orderItem}>
                              <div className={styles.itemImage}>
                                {item.product.images && item.product.images.length > 0 ? (
                                  <img
                                    src={item.product.images[0]}
                                    alt={item.product.title}
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).src = '/images/placeholder.svg';
                                    }}
                                  />
                                ) : (
                                  <img src="/images/placeholder.svg" alt="Product" />
                                )}
                              </div>
                              <div className={styles.itemDetails}>
                                <Link
                                  to={`/product/${item.product.slug}`}
                                  className={styles.itemTitle}
                                >
                                  {item.product.title}
                                </Link>
                                <p className={styles.itemMeta}>
                                  Quantity: {item.quantity} × {formatCurrency(item.price)}
                                </p>
                                {item.selectedOptions && (
                                  <p className={styles.itemOptions}>
                                    {item.selectedOptions.size && `Size: ${item.selectedOptions.size}`}
                                    {item.selectedOptions.size && item.selectedOptions.finish && ' • '}
                                    {item.selectedOptions.finish && `Finish: ${item.selectedOptions.finish}`}
                                  </p>
                                )}
                              </div>
                              <div className={styles.itemPrice}>
                                {formatCurrency(item.price * item.quantity)}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className={styles.orderSummary}>
                          <div className={styles.summaryRow}>
                            <span>Subtotal:</span>
                            <span>{formatCurrency(order.subtotal)}</span>
                          </div>
                          {order.discount > 0 && (
                            <div className={styles.summaryRow}>
                              <span>Discount:</span>
                              <span className={styles.discount}>-{formatCurrency(order.discount)}</span>
                            </div>
                          )}
                          <div className={styles.summaryRow}>
                            <span>Shipping:</span>
                            <span>
                              {order.shippingPrice === 0 ? 'Free' : formatCurrency(order.shippingPrice)}
                            </span>
                          </div>
                          <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                            <span>Total:</span>
                            <span>{formatCurrency(order.totalPrice)}</span>
                          </div>
                        </div>

                        <div className={styles.orderFooter}>
                          <div className={styles.shippingAddress}>
                            <strong>Shipping to:</strong>
                            <p>
                              {order.shippingAddress.name}<br />
                              {order.shippingAddress.address}<br />
                              {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                            </p>
                          </div>
                          <div className={styles.orderActions}>
                            <Link
                              to={`/order/${order._id}`}
                              className={styles.viewOrderBtn}
                            >
                              View Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className={styles.tabContent}>
                <h2 className={styles.tabTitle}>Account Settings</h2>
                <div className={styles.settings}>
                  <div className={styles.settingItem}>
                    <div className={styles.settingInfo}>
                      <h3>Change Password</h3>
                      <p>Update your account password</p>
                    </div>
                    <button className={styles.settingBtn}>Change Password</button>
                  </div>

                  <div className={styles.settingItem}>
                    <div className={styles.settingInfo}>
                      <h3>Notifications</h3>
                      <p>Manage your notification preferences</p>
                    </div>
                    <button className={styles.settingBtn}>Manage</button>
                  </div>

                  <div className={styles.settingItem}>
                    <div className={styles.settingInfo}>
                      <h3>Privacy</h3>
                      <p>Control your privacy settings</p>
                    </div>
                    <button className={styles.settingBtn}>Manage</button>
                  </div>

                  <div className={`${styles.settingItem} ${styles.dangerZone}`}>
                    <div className={styles.settingInfo}>
                      <h3>Sign Out</h3>
                      <p>Sign out of your account</p>
                    </div>
                    <button
                      className={`${styles.settingBtn} ${styles.logoutBtn}`}
                      onClick={() => {
                        logout();
                        navigate('/');
                        showToast('You have been signed out', 'success');
                      }}
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

