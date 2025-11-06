import { createContext, useContext, useReducer, ReactNode } from 'react';
import { WishlistItem } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface WishlistState {
  items: WishlistItem[];
}

type WishlistAction =
  | { type: 'ADD_ITEM'; payload: string }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'SET_WISHLIST'; payload: WishlistItem[] };

interface WishlistContextType {
  items: WishlistItem[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleItem: (productId: string) => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

function wishlistReducer(
  state: WishlistState,
  action: WishlistAction
): WishlistState {
  switch (action.type) {
    case 'ADD_ITEM':
      if (state.items.some((item) => item.productId === action.payload)) {
        return state;
      }
      return {
        items: [
          ...state.items,
          { productId: action.payload, addedAt: new Date().toISOString() },
        ],
      };

    case 'REMOVE_ITEM':
      return {
        items: state.items.filter(
          (item) => item.productId !== action.payload
        ),
      };

    case 'SET_WISHLIST':
      return { items: action.payload };

    default:
      return state;
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [storedItems, setStoredItems] = useLocalStorage<WishlistItem[]>(
    'aurora-wishlist',
    []
  );

  const [state, dispatch] = useReducer(wishlistReducer, {
    items: storedItems,
  });

  const syncWithStorage = (items: WishlistItem[]) => {
    setStoredItems(items);
  };

  const addItem = (productId: string) => {
    const newState = wishlistReducer(state, {
      type: 'ADD_ITEM',
      payload: productId,
    });
    dispatch({ type: 'ADD_ITEM', payload: productId });
    syncWithStorage(newState.items);
  };

  const removeItem = (productId: string) => {
    const newState = wishlistReducer(state, {
      type: 'REMOVE_ITEM',
      payload: productId,
    });
    dispatch({ type: 'REMOVE_ITEM', payload: productId });
    syncWithStorage(newState.items);
  };

  const isInWishlist = (productId: string): boolean => {
    return state.items.some((item) => item.productId === productId);
  };

  const toggleItem = (productId: string) => {
    if (isInWishlist(productId)) {
      removeItem(productId);
    } else {
      addItem(productId);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        items: state.items,
        addItem,
        removeItem,
        isInWishlist,
        toggleItem,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
}

