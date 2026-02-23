import { useState, useCallback } from 'react';
import { workOrderService } from '../services/workOrderService';
import { WorkOrder } from '../types';

export const useWorkOrders = () => {
  const [orders, setOrders] = useState<WorkOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const data = await workOrderService.getAllWorkOrders();
      setOrders(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }, []);

  const createOrder = async (data: any) => {
    setLoading(true);
    try {
      await workOrderService.createWorkOrder(data);
      await fetchOrders();
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateOrder = async (id: string, data: Partial<WorkOrder>) => {
    setLoading(true);
    try {
      await workOrderService.updateWorkOrder(id, data);
      await fetchOrders();
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Mock delete since it's not in service yet, but pattern is consistent
  const deleteOrder = async (id: string) => {
     setLoading(true);
     // Simulate API
     await new Promise(r => setTimeout(r, 500));
     setOrders(prev => prev.filter(o => o.id !== id));
     setLoading(false);
  };

  return {
    orders,
    loading,
    error,
    fetchOrders,
    createOrder,
    updateOrder,
    deleteOrder
  };
};