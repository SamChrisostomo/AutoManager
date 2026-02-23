import { workOrderRepository } from '../repositories/workOrderRepository';
import { vehicleRepository } from '../repositories/vehicleRepository';
import { WorkOrder, ServiceStatus, WorkOrderItem } from '../types';

export const workOrderService = {
  getAllWorkOrders: async () => {
    return await workOrderRepository.findAll();
  },

  getWorkOrderById: async (id: string) => {
    const order = await workOrderRepository.findById(id);
    if (!order) throw new Error("Work Order not found");
    return order;
  },

  createWorkOrder: async (data: { vehicleId: string; description: string; totalAmount: number; status?: ServiceStatus }) => {
    if (!data.vehicleId) throw new Error("Vehicle is required");
    if (!data.description) throw new Error("Description is required");

    const vehicle = await vehicleRepository.findById(data.vehicleId);
    if (!vehicle) throw new Error("Vehicle not found");

    return await workOrderRepository.create({
      vehicleId: data.vehicleId,
      customerId: vehicle.customerId,
      description: data.description,
      items: [], // Initialize empty items
      totalAmount: Number(data.totalAmount) || 0,
      status: data.status || ServiceStatus.PENDING
    });
  },

  updateWorkOrder: async (id: string, data: Partial<WorkOrder>) => {
    return await workOrderRepository.update(id, data);
  },

  calculateTotal: (items: WorkOrderItem[]) => {
    return items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  }
};