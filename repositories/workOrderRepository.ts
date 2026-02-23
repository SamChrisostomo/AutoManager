import { db } from './base';
import { WorkOrder } from '../types';

// REPOSITORY LAYER
// Purpose: Direct interaction with the database for Work Orders.

export const workOrderRepository = {
  // prisma.workOrder.findMany()
  findAll: async (): Promise<WorkOrder[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...db.workOrders];
  },

  // prisma.workOrder.findUnique()
  findById: async (id: string): Promise<WorkOrder | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return db.workOrders.find(o => o.id === id) || null;
  },

  // prisma.workOrder.create()
  create: async (data: Omit<WorkOrder, 'id' | 'createdAt' | 'updatedAt'>): Promise<WorkOrder> => {
    const newOrder: WorkOrder = {
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      ...data
    };
    db.workOrders.push(newOrder);
    return newOrder;
  },

  // prisma.workOrder.update()
  update: async (id: string, data: Partial<Omit<WorkOrder, 'id' | 'createdAt'>>): Promise<WorkOrder | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = db.workOrders.findIndex(o => o.id === id);
    if (index !== -1) {
      db.workOrders[index] = { 
        ...db.workOrders[index], 
        ...data, 
        updatedAt: new Date() 
      };
      return db.workOrders[index];
    }
    return null;
  }
};