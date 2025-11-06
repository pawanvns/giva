import { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Product } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_CART'; payload: CartItem[] };

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getItemQuantity: (productId: string) => number;
  getTotalItems: () => number;
  getTotalPrice: (products: Product[]) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(
        (item) =>
          item.productId === action.payload.productId &&
          JSON.stringify(item.selectedOptions) ===
            JSON.stringify(action.payload.selectedOptions)
      );

      if (existingItem) {
        return {
          items: state.items.map((item) =>
            item === existingItem
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }

      return {
        items: [...state.items, action.payload],
      };
    }

    case 'REMOVE_ITEM':
      return {
        items: state.items.filter((item) => item.productId !== action.payload),
      };

    case 'UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        return {
          items: state.items.filter(
            (item) => item.productId !== action.payload.productId
          ),
        };
      }

      return {
        items: state.items.map((item) =>
          item.productId === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };

    case 'CLEAR_CART':
      return { items: [] };

    case 'SET_CART':
      return { items: action.payload };

    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [storedItems, setStoredItems] = useLocalStorage<CartItem[]>(
    'aurora-cart',
    []
  );

  const [state, dispatch] = useReducer(cartReducer, { items: storedItems });

  // Sync with localStorage
  const syncWithStorage = (items: CartItem[]) => {
    setStoredItems(items);
  };

  const addItem = (item: CartItem) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
    const newItems = cartReducer(state, { type: 'ADD_ITEM', payload: item }).items;
    syncWithStorage(newItems);
  };

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId });
    const newItems = cartReducer(state, {
      type: 'REMOVE_ITEM',
      payload: productId,
    }).items;
    syncWithStorage(newItems);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
    const newItems = cartReducer(state, {
      type: 'UPDATE_QUANTITY',
      payload: { productId, quantity },
    }).items;
    syncWithStorage(newItems);
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    syncWithStorage([]);
  };

  const getItemQuantity = (productId: string): number => {
    return (
      state.items
        .filter((item) => item.productId === productId)
        .reduce((sum, item) => sum + item.quantity, 0) || 0
    );
  };

  const getTotalItems = (): number => {
    return state.items.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getTotalPrice = (products: Product[]): number => {
    return state.items.reduce((total, item) => {
      const product = products.find((p) => p.id === item.productId);
      return total + (product?.price || 0) * item.quantity;
    }, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getItemQuantity,
        getTotalItems,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

