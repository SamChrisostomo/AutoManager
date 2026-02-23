import { workOrderRepository } from '../repositories/workOrderRepository';
import { WorkOrder, ServiceStatus } from '../types';

// SERVICE LAYER
// Handles complex workshop logic.

export const workshopService = {
  getRecentOrders: async () => {
    const orders = await workOrderRepository.findAll();
    // Logic: Sort by date descending
    return orders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  },

  calculateRevenue: async () => {
    const orders = await workOrderRepository.findAll();
    return orders.reduce((acc, order) => acc + (order.totalAmount || 0), 0);
  }
};
