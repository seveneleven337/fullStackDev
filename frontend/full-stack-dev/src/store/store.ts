import { create } from "zustand";

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  description: string;
  quantity: number;
  price: number;
  category_id: number;
  location_id: number;
  supplier_id: number;
  category?: {
    id: number;
    name: string;
  };
  warehouse?: {
    id: number;
    name: string;
    location: string;
  };
  supplier?: {
    id: number;
    name: string;
  };
}

interface InventoryState {
  items: InventoryItem[];
  setItems: (items: InventoryItem[]) => void;
  addItem: (item: InventoryItem) => void;
}

export const useInventoryStore = create<InventoryState>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
}));
