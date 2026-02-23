import { vehicleRepository } from '../repositories/vehicleRepository';
import { Vehicle } from '../types';

export const vehicleService = {
  getAllVehicles: async () => {
    return await vehicleRepository.findAll();
  },

  getVehicleById: async (id: string) => {
    const vehicle = await vehicleRepository.findById(id);
    if (!vehicle) {
      throw new Error(`Vehicle with ID ${id} not found`);
    }
    return vehicle;
  },

  createVehicle: async (data: Omit<Vehicle, 'id'>) => {
    // Validation
    if (!data.make || !data.model || !data.licensePlate) {
      throw new Error("Missing required vehicle information");
    }
    
    const currentYear = new Date().getFullYear();
    if (data.year < 1900 || data.year > currentYear + 1) {
      throw new Error("Invalid model year");
    }

    // Logic: Check if license plate already exists could go here
    
    return await vehicleRepository.create(data);
  },

  updateVehicle: async (id: string, data: Partial<Omit<Vehicle, 'id'>>) => {
    // Validation
    if (data.year) {
      const currentYear = new Date().getFullYear();
      if (data.year < 1900 || data.year > currentYear + 1) {
        throw new Error("Invalid model year");
      }
    }

    const updated = await vehicleRepository.update(id, data);
    if (!updated) {
      throw new Error(`Vehicle with ID ${id} not found`);
    }
    return updated;
  },

  deleteVehicle: async (id: string) => {
    return await vehicleRepository.delete(id);
  }
};