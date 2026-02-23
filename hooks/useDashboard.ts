import { useState, useCallback } from 'react';
import { workshopService } from '../services/workshopService';
import { WorkOrder } from '../types';

export const useDashboard = () => {
  const [recentOrders, setRecentOrders] = useState<WorkOrder[]>([]);
  const [revenue, setRevenue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [ordersData, revenueData] = await Promise.all([
        workshopService.getRecentOrders(),
        workshopService.calculateRevenue()
      ]);
      setRecentOrders(ordersData);
      setRevenue(revenueData);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    recentOrders,
    revenue,
    loading,
    error,
    fetchDashboardData
  };
};