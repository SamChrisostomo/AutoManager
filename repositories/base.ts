// FILE: src/lib/prisma.ts (Simulated)
// In a real Next.js app, this is where you instantiate the PrismaClient.
// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();
// export default prisma;

import { Client, Vehicle, WorkOrder, ServiceStatus, User, InventoryItem } from '../types';

// Mock Database for the frontend demonstration
class MockDatabase {
  users: User[] = [
    { 
      id: '1', 
      name: 'Admin User', 
      email: 'admin@workshop.com', 
      passwordHash: 'password123', // Simplified for demo
      role: 'ADMIN', 
      createdAt: new Date() 
    }
  ];

  clients: Client[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com', phone: '555-0123', address: '123 Main St, Springfield', createdAt: new Date() },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', phone: '555-0987', address: '456 Oak Ave, Metropolis', createdAt: new Date() }
  ];
  
  vehicles: Vehicle[] = [
    { id: '1', customerId: '1', make: 'Toyota', model: 'Corolla', year: 2020, licensePlate: 'ABC-1234' },
    { id: '2', customerId: '2', make: 'Honda', model: 'Civic', year: 2019, licensePlate: 'XYZ-9876' }
  ];

  inventoryItems: InventoryItem[] = [
    { id: '1', name: 'Synthetic Motor Oil (1L)', type: 'PART', sku: 'OIL-SYN-001', description: 'Premium synthetic oil 5W-30', stockQuantity: 50, unitPrice: 15.00, createdAt: new Date() },
    { id: '2', name: 'Oil Filter', type: 'PART', sku: 'FIL-OIL-GEN', description: 'Generic oil filter', stockQuantity: 20, unitPrice: 12.50, createdAt: new Date() },
    { id: '3', name: 'Standard Labor', type: 'SERVICE', sku: 'SVC-LABOR', description: 'Hourly labor rate', stockQuantity: 0, unitPrice: 65.00, createdAt: new Date() },
    { id: '4', name: 'Brake Pad Set', type: 'PART', sku: 'BRK-PAD-01', description: 'Ceramic brake pads (Front)', stockQuantity: 8, unitPrice: 45.00, createdAt: new Date() },
    { id: '5', name: 'Diagnostic Scan', type: 'SERVICE', sku: 'SVC-DIAG', description: 'OBDII System Scan', stockQuantity: 0, unitPrice: 40.00, createdAt: new Date() },
  ];

  workOrders: WorkOrder[] = [
    { 
      id: '1', 
      vehicleId: '1', 
      customerId: '1',
      description: 'Oil Change', 
      status: ServiceStatus.COMPLETED, 
      items: [
        { id: '101', workOrderId: '1', inventoryId: '3', type: 'SERVICE', name: 'Labor', quantity: 1, unitPrice: 50 },
        { id: '102', workOrderId: '1', inventoryId: '1', type: 'PART', name: 'Synthetic Oil', quantity: 1, unitPrice: 80 },
        { id: '103', workOrderId: '1', inventoryId: '2', type: 'PART', name: 'Oil Filter', quantity: 1, unitPrice: 20 }
      ],
      totalAmount: 150, 
      createdAt: new Date(), 
      updatedAt: new Date() 
    },
    { 
      id: '2', 
      vehicleId: '2', 
      customerId: '2',
      description: 'Brake Inspection', 
      status: ServiceStatus.IN_PROGRESS, 
      items: [],
      totalAmount: 0, 
      createdAt: new Date(), 
      updatedAt: new Date() 
    }
  ];
}

export const db = new MockDatabase();