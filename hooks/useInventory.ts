import { useState, useCallback } from 'react';
import { inventoryService } from '../services/inventoryService';
import { InventoryItem } from '../types';

export const useInventory = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInventory = useCallback(async () => {
    setLoading(true);
    try {
      const data = await inventoryService.getAllItems();
      setItems(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch inventory');
    } finally {
      setLoading(false);
    }
  }, []);

  const createItem = async (data: Omit<InventoryItem, 'id' | 'createdAt'>) => {
    setLoading(true);
    try {
      await inventoryService.createItem(data);
      await fetchInventory();
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateItem = async (id: string, data: Partial<InventoryItem>) => {
    setLoading(true);
    try {
      await inventoryService.updateItem(id, data);
      await fetchInventory();
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (id: string) => {
    try {
      await inventoryService.deleteItem(id);
      await fetchInventory();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  return {
    items,
    loading,
    error,
    fetchInventory,
    createItem,
    updateItem,
    deleteItem
  };
};