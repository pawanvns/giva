import { useState } from 'react';
import styles from './PincodeChecker.module.css';

export function PincodeChecker() {
  const [pincode, setPincode] = useState('');
  const [result, setResult] = useState<{
    deliveryDays: number;
    message: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6) {
      setResult({
        deliveryDays: 0,
        message: 'Please enter a valid 6-digit pincode',
      });
      return;
    }

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      const pincodeNum = parseInt(pincode, 10);
      // Mock logic: 1100xx -> 2-3 days, else 3-5 days
      const deliveryDays = pincodeNum >= 110000 && pincodeNum < 111000 ? 2 : 3;
      const maxDays = deliveryDays === 2 ? 3 : 5;
      setResult({
        deliveryDays,
        message: `Delivery in ${deliveryDays}-${maxDays} business days`,
      });
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className={styles.checker}>
      <form onSubmit={handleCheck} className={styles.form}>
        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]{6}"
          maxLength={6}
          value={pincode}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '');
            setPincode(value);
            setResult(null);
          }}
          placeholder="Enter pincode"
          className={styles.input}
          aria-label="Pincode"
        />
        <button
          type="submit"
          className={styles.button}
          disabled={isLoading}
        >
          {isLoading ? 'Checking...' : 'Check'}
        </button>
      </form>
      {result && (
        <div
          className={styles.result}
          role="status"
          aria-live="polite"
        >
          {result.message}
        </div>
      )}
    </div>
  );
}

