import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth';
import { useToast } from '@/features/toast';
import { ApiError } from '@/lib/api';
import styles from './AdminLogin.module.css';

export function AdminLogin() {
  const navigate = useNavigate();
  const { login, user, logout } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect if already logged in as admin
  useEffect(() => {
    if (user && user.role === 'admin') {
      navigate('/admin/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      
      // Wait a bit for auth context to update
      setTimeout(() => {
        // Check user role from auth context
        const userData = localStorage.getItem('user');
        if (userData) {
          try {
            const user = JSON.parse(userData);
            if (user.role === 'admin') {
              showToast('Welcome, Admin!', 'success');
              navigate('/admin/dashboard');
            } else {
              showToast('Access denied. Admin privileges required.', 'error');
              logout();
              navigate('/');
            }
          } catch {
            showToast('Access denied. Admin privileges required.', 'error');
            logout();
            navigate('/');
          }
        } else {
          showToast('Access denied. Admin privileges required.', 'error');
          logout();
          navigate('/');
        }
      }, 100);
    } catch (err) {
      const apiError = err as ApiError;
      let errorMessage = 'Login failed';
      
      if (apiError.message) {
        errorMessage = apiError.message;
      } else if (apiError.status === 401) {
        errorMessage = 'Invalid email or password';
      } else if (apiError.status === 0) {
        errorMessage = 'Cannot connect to server. Please check if the backend is running.';
      }
      
      setError(errorMessage);
      showToast(errorMessage, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginCard}>
        <div className={styles.header}>
          <h1 className={styles.title}>Admin Login</h1>
          <p className={styles.subtitle}>Aurora Jewel Co. Admin Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {error && <div className={styles.error}>{error}</div>}

          <div className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              placeholder="admin@example.com"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className={styles.footer}>
          <a href="/" className={styles.backLink}>← Back to Store</a>
        </div>
      </div>
    </div>
  );
}

