import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MenuItem } from '@/constants/menu';

export interface CartItem extends MenuItem {
  quantity: number;
  customizations?: {
    topping?: MenuItem[];
    tambahan?: MenuItem[];
    note?: string;
  };
  totalPrice: number;
}

interface CartStore {
  items: CartItem[];
  isCartOpen: boolean;
  selectedItem: MenuItem | null;
  
  // UI Actions
  setCartOpen: (open: boolean) => void;
  setSelectedItem: (item: MenuItem | null) => void;
  
  // Cart Actions
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      selectedItem: null,

      setCartOpen: (open) => set({ isCartOpen: open }),
      setSelectedItem: (item) => set({ selectedItem: item }),

      addItem: (newItem) => {
        const currentItems = get().items;
        const existingItemIndex = currentItems.findIndex(
          (item) => item.id === newItem.id && JSON.stringify(item.customizations) === JSON.stringify(newItem.customizations)
        );

        if (existingItemIndex > -1) {
          const updatedItems = [...currentItems];
          updatedItems[existingItemIndex].quantity += newItem.quantity;
          updatedItems[existingItemIndex].totalPrice = updatedItems[existingItemIndex].quantity * (newItem.totalPrice / newItem.quantity);
          set({ items: updatedItems });
        } else {
          set({ items: [...currentItems, newItem] });
        }
      },

      removeItem: (itemId) => {
        set({ items: get().items.filter((item) => item.id !== itemId) });
      },

      updateQuantity: (itemId, delta) => {
        const updatedItems = get().items.map((item) => {
          if (item.id === itemId) {
            const newQty = Math.max(1, item.quantity + delta);
            const unitPrice = item.totalPrice / item.quantity;
            return { ...item, quantity: newQty, totalPrice: newQty * unitPrice };
          }
          return item;
        });
        set({ items: updatedItems });
      },

      clearCart: () => set({ items: [] }),

      getSubtotal: () => {
        return get().items.reduce((total, item) => total + item.totalPrice, 0);
      },
    }),
    {
      name: 'luma-cart-storage',
      partialize: (state) => ({ items: state.items }), // Only persist items
    }
  )
);
