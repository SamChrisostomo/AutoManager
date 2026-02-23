import { inventoryRepository } from '../repositories/inventoryRepository';
import { InventoryItem } from '../types';

export const inventoryService = {
  getAllItems: async () => {
    return await inventoryRepository.findAll();
  },

  getItemById: async (id: string) => {
    const item = await inventoryRepository.findById(id);
    if (!item) throw new Error("Item not found");
    return item;
  },

  createItem: async (data: Omit<InventoryItem, 'id' | 'createdAt'>) => {
    if (!data.name || !data.type || !data.sku) {
      throw new Error("Name, Type, and SKU are required");
    }
    if (data.unitPrice < 0) {
      throw new Error("Price cannot be negative");
    }
    return await inventoryRepository.create(data);
  },

  updateItem: async (id: string, data: Partial<InventoryItem>) => {
    if (data.unitPrice !== undefined && data.unitPrice < 0) {
      throw new Error("Price cannot be negative");
    }
    return await inventoryRepository.update(id, data);
  },

  deleteItem: async (id: string) => {
    return await inventoryRepository.delete(id);
  }
};