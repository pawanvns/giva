import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Product } from '@/types';

interface RecentlyViewedState {
  items: Product[];
}

type RecentlyViewedAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'CLEAR_ALL' }
  | { type: 'SET_ITEMS'; payload: Product[] };

interface RecentlyViewedContextType {
  items: Product[];
  addItem: (product: Product) => void;
  clearAll: () => void;
  getItems: (limit?: number) => Product[];
}

const RecentlyViewedContext = createContext<RecentlyViewedContextType | undefined>(undefined);

const MAX_ITEMS = 20;

function recentlyViewedReducer(
  state: RecentlyViewedState,
  action: RecentlyViewedAction
): RecentlyViewedState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const product = action.payload;
      // Remove if already exists
      const filtered = state.items.filter((item) => item.id !== product.id);
      // Add to beginning and limit to MAX_ITEMS
      return {
        items: [product, ...filtered].slice(0, MAX_ITEMS),
      };
    }
    case 'CLEAR_ALL':
      return { items: [] };
    case 'SET_ITEMS':
      return { items: action.payload };
    default:
      return state;
  }
}

export function RecentlyViewedProvider({ children }: { children: ReactNode }) {
  const [storedItems, setStoredItems] = useLocalStorage<Product[]>(
    'aurora-recently-viewed',
    []
  );

  const [state, dispatch] = useReducer(recentlyViewedReducer, {
    items: storedItems,
  });

  // Sync with localStorage
  useEffect(() => {
    setStoredItems(state.items);
  }, [state.items, setStoredItems]);

  const addItem = (product: Product) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  const clearAll = () => {
    dispatch({ type: 'CLEAR_ALL' });
  };

  const getItems = (limit?: number): Product[] => {
    if (limit) {
      return state.items.slice(0, limit);
    }
    return state.items;
  };

  return (
    <RecentlyViewedContext.Provider
      value={{
        items: state.items,
        addItem,
        clearAll,
        getItems,
      }}
    >
      {children}
    </RecentlyViewedContext.Provider>
  );
}

export function useRecentlyViewed() {
  const context = useContext(RecentlyViewedContext);
  if (context === undefined) {
    throw new Error('useRecentlyViewed must be used within a RecentlyViewedProvider');
  }
  return context;
}

