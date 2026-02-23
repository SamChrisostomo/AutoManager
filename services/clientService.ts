import { clientRepository } from '../repositories/clientRepository';
import { Client } from '../types';

// SERVICE LAYER
// Purpose: Business Logic.
// Responsibilities: Validation, calculation, coordinating multiple repositories.
// Decoupled from the API/UI layer.

export const clientService = {
  getAllClients: async () => {
    // Logic: Maybe filter inactive clients?
    return await clientRepository.findAll();
  },

  createClient: async (data: { name: string; email: string; phone: string; address: string }) => {
    // Logic: Validate email format
    if (!data.email.includes('@')) {
      throw new Error("Invalid email format");
    }
    // Logic: Check if client already exists (business rule)
    
    return await clientRepository.create(data);
  },

  updateClient: async (id: string, data: { name: string; email: string; phone: string; address: string }) => {
    // Logic: Validate email format
    if (!data.email.includes('@')) {
      throw new Error("Invalid email format");
    }
    return await clientRepository.update(id, data);
  },

  deleteClient: async (id: string) => {
    // Logic: potentially check for active work orders before deleting
    return await clientRepository.delete(id);
  }
};