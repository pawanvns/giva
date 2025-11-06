import { useState, useEffect } from 'react';
import { SignIn } from './SignIn';
import { SignUp } from './SignUp';
import { useAuth } from '@/features/auth';
import { useToast } from '@/features/toast';
import styles from './AuthModal.module.css';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
}

export function AuthModal({ isOpen, onClose, initialMode = 'signin' }: AuthModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  // Close modal if user becomes authenticated
  useEffect(() => {
    if (isAuthenticated && isOpen) {
      onClose();
      showToast('Welcome! You are now signed in.', 'success');
    }
  }, [isAuthenticated, isOpen, onClose, showToast]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <div className={styles.header}>
          <h2>{mode === 'signin' ? 'Sign In' : 'Sign Up'}</h2>
          <p>
            {mode === 'signin'
              ? 'Welcome back! Please sign in to your account.'
              : 'Create a new account to get started.'}
          </p>
        </div>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${mode === 'signin' ? styles.active : ''}`}
            onClick={() => setMode('signin')}
          >
            Sign In
          </button>
          <button
            className={`${styles.tab} ${mode === 'signup' ? styles.active : ''}`}
            onClick={() => setMode('signup')}
          >
            Sign Up
          </button>
        </div>

        <div className={styles.content}>
          {mode === 'signin' ? (
            <SignIn onSwitchToSignUp={() => setMode('signup')} />
          ) : (
            <SignUp onSwitchToSignIn={() => setMode('signin')} />
          )}
        </div>
      </div>
    </div>
  );
}

