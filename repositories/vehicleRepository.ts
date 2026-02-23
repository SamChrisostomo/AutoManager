import { db } from './base';
import { Vehicle } from '../types';

export const vehicleRepository = {
  // prisma.vehicle.findMany()
  findAll: async (): Promise<Vehicle[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...db.vehicles];
  },

  // prisma.vehicle.findUnique({ where: { id } })
  findById: async (id: string): Promise<Vehicle | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return db.vehicles.find(v => v.id === id) || null;
  },

  // prisma.vehicle.create()
  create: async (data: Omit<Vehicle, 'id'>): Promise<Vehicle> => {
    const newVehicle: Vehicle = {
      id: Math.random().toString(36).substr(2, 9),
      ...data
    };
    db.vehicles.push(newVehicle);
    return newVehicle;
  },

  // prisma.vehicle.update()
  update: async (id: string, data: Partial<Omit<Vehicle, 'id'>>): Promise<Vehicle | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = db.vehicles.findIndex(v => v.id === id);
    if (index !== -1) {
      db.vehicles[index] = { ...db.vehicles[index], ...data };
      return db.vehicles[index];
    }
    return null;
  },

  // prisma.vehicle.delete()
  delete: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = db.vehicles.findIndex(v => v.id === id);
    if (index !== -1) {
      db.vehicles.splice(index, 1);
    }
  }
};