import { db } from './base';
import { InventoryItem } from '../types';

export const inventoryRepository = {
  findAll: async (): Promise<InventoryItem[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...db.inventoryItems];
  },

  findById: async (id: string): Promise<InventoryItem | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return db.inventoryItems.find(i => i.id === id) || null;
  },

  create: async (data: Omit<InventoryItem, 'id' | 'createdAt'>): Promise<InventoryItem> => {
    const newItem: InventoryItem = {
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      ...data
    };
    db.inventoryItems.push(newItem);
    return newItem;
  },

  update: async (id: string, data: Partial<Omit<InventoryItem, 'id' | 'createdAt'>>): Promise<InventoryItem | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = db.inventoryItems.findIndex(i => i.id === id);
    if (index !== -1) {
      db.inventoryItems[index] = { ...db.inventoryItems[index], ...data };
      return db.inventoryItems[index];
    }
    return null;
  },

  delete: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = db.inventoryItems.findIndex(i => i.id === id);
    if (index !== -1) {
      db.inventoryItems.splice(index, 1);
    }
  }
};