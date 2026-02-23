import { useState, useCallback } from 'react';
import { vehicleService } from '../services/vehicleService';
import { Vehicle } from '../types';
import { VehicleSchema } from '../lib/schemas';

export const useVehicles = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await vehicleService.getAllVehicles();
      setVehicles(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch vehicles');
    } finally {
      setLoading(false);
    }
  }, []);

  const createVehicle = async (data: Omit<VehicleSchema, 'id'>) => {
    setLoading(true);
    try {
      await vehicleService.createVehicle(data);
      await fetchVehicles();
    } catch (err: any) {
      setError(err.message || 'Failed to create vehicle');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateVehicle = async (id: string, data: Partial<VehicleSchema>) => {
    setLoading(true);
    try {
      await vehicleService.updateVehicle(id, data);
      await fetchVehicles();
    } catch (err: any) {
      setError(err.message || 'Failed to update vehicle');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteVehicle = async (id: string) => {
    try {
      await vehicleService.deleteVehicle(id);
      await fetchVehicles();
    } catch (err: any) {
      setError(err.message || 'Failed to delete vehicle');
      throw err;
    }
  };

  return {
    vehicles,
    loading,
    error,
    fetchVehicles,
    createVehicle,
    updateVehicle,
    deleteVehicle
  };
};