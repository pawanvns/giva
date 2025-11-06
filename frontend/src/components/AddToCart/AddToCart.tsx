import { useState } from 'react';
import { Product } from '@/types';
import { QuantityStepper } from '@/components/QuantityStepper';
import { useCart } from '@/features/cart';
import { useToast } from '@/features/toast';
import styles from './AddToCart.module.css';
import clsx from 'clsx';

interface AddToCartProps {
  product: Product;
  selectedOptions?: {
    size?: string;
    finish?: string;
  };
  className?: string;
}

export function AddToCart({
  product,
  selectedOptions,
  className,
}: AddToCartProps) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { showToast } = useToast();

  const isOutOfStock = product.stock === 0;
  const maxQuantity = Math.min(product.stock, 99);

  const handleAddToCart = () => {
    if (isOutOfStock) {
      showToast('This product is out of stock', 'error');
      return;
    }

    addItem({
      productId: product.id,
      quantity,
      selectedOptions,
    });

    showToast(`Added ${quantity} item(s) to cart`, 'success');
    setQuantity(1);
  };

  return (
    <div className={clsx(styles.addToCart, className)}>
      <div className={styles.quantityWrapper}>
        <label htmlFor="quantity" className={styles.label}>
          Quantity
        </label>
        <QuantityStepper
          value={quantity}
          onChange={setQuantity}
          min={1}
          max={maxQuantity}
          disabled={isOutOfStock}
        />
      </div>
      <button
        className={clsx(styles.button, isOutOfStock && styles.disabled)}
        onClick={handleAddToCart}
        disabled={isOutOfStock}
      >
        {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
      </button>
    </div>
  );
}

