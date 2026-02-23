// This file defines the shape of our data (Domain Layer)
// In a real Prisma setup, these would be generated from the schema.prisma file.

export enum ServiceStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELED = 'CANCELED'
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  createdAt: Date;
}

// Alias for backward compatibility if needed, but we should migrate to Customer
export type Client = Customer;

export interface Vehicle {
  id: string;
  customerId: string; // Was clientId
  make: string;
  model: string;
  licensePlate: string;
  year: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  type: 'PART' | 'SERVICE';
  sku: string; // Stock Keeping Unit or Code
  description: string;
  stockQuantity: number; // For parts only
  unitPrice: number;
  createdAt: Date;
}

export interface WorkOrderItem {
  id: string;
  workOrderId: string;
  inventoryId?: string; // Link to inventory
  type: 'PART' | 'SERVICE';
  name: string; // Snapshot name
  quantity: number;
  unitPrice: number; // Snapshot price
}

export interface WorkOrder {
  id: string;
  vehicleId: string;
  customerId: string; // Added for direct relation
  description: string;
  status: ServiceStatus;
  items: WorkOrderItem[];
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role?: 'ADMIN' | 'STAFF';
  createdAt?: Date;
}