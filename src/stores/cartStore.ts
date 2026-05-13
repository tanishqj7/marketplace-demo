import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { cartApi } from '@/lib/api/cart';
import { toast } from 'sonner';

export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  quantity: number;
  price: number;
  product: {
    title: string;
    slug: string;
    images: Array<{ url: string }>;
    vendor: { storeName: string; storeSlug: string };
  };
  variant?: { name: string; attributes: Record<string, string> };
}

interface Cart {
  id: string;
  items: CartItem[];
}

interface CartState {
  cart: Cart | null;
  isOpen: boolean;
  isLoading: boolean;
  itemCount: number;
  subtotal: number;
  setCart: (cart: Cart | null) => void;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string, variantId?: string, quantity?: number) => Promise<void>;
  updateItem: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  fetchCart: () => Promise<void>;
}

export const useCartStore = create<CartState>()((set, get) => ({
  cart: null,
  isOpen: false,
  isLoading: false,
  itemCount: 0,
  subtotal: 0,

  setCart: (cart) => {
    const itemCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) || 0;
    const subtotal = cart?.items.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;
    set({ cart, itemCount, subtotal });
  },

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  addItem: async (productId, variantId, quantity = 1) => {
    set({ isLoading: true });
    try {
      const response = await cartApi.addItem({ productId, variantId, quantity });
      get().setCart(response.data.data);
      set({ isOpen: true });
      toast.success('Added to cart');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to add item');
    } finally {
      set({ isLoading: false });
    }
  },

  updateItem: async (itemId, quantity) => {
    set({ isLoading: true });
    try {
      const response = await cartApi.updateItem(itemId, quantity);
      get().setCart(response.data.data);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update item');
    } finally {
      set({ isLoading: false });
    }
  },

  removeItem: async (itemId) => {
    set({ isLoading: true });
    try {
      const response = await cartApi.removeItem(itemId);
      get().setCart(response.data.data);
      toast.success('Item removed');
    } catch {
      toast.error('Failed to remove item');
    } finally {
      set({ isLoading: false });
    }
  },

  clearCart: async () => {
    try {
      await cartApi.clear();
      get().setCart(null);
    } catch {}
  },

  fetchCart: async () => {
    try {
      const response = await cartApi.get();
      get().setCart(response.data.data);
    } catch {}
  },
}));
