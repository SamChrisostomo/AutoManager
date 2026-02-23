import { db } from './base';
import { Client } from '../types';

// REPOSITORY LAYER
// Purpose: Direct interaction with the database (Prisma).
// Responsibilities: CRUD operations, raw data retrieval.

export const clientRepository = {
  // prisma.client.findMany()
  findAll: async (): Promise<Client[]> => {
    // Simulate DB delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...db.clients];
  },

  // prisma.client.findUnique()
  findById: async (id: string): Promise<Client | null> => {
    return db.clients.find(c => c.id === id) || null;
  },

  // prisma.client.create()
  create: async (data: Omit<Client, 'id' | 'createdAt'>): Promise<Client> => {
    const newClient: Client = {
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      ...data
    };
    db.clients.push(newClient);
    return newClient;
  },

  // prisma.client.update()
  update: async (id: string, data: Partial<Omit<Client, 'id' | 'createdAt'>>): Promise<Client | null> => {
    // Simulate DB delay
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = db.clients.findIndex(c => c.id === id);
    if (index !== -1) {
      db.clients[index] = { ...db.clients[index], ...data };
      return db.clients[index];
    }
    return null;
  },

  // prisma.client.delete()
  delete: async (id: string): Promise<void> => {
    // Simulate DB delay
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = db.clients.findIndex(c => c.id === id);
    if (index !== -1) {
      db.clients.splice(index, 1);
    }
  }
};