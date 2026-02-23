import { useState, useCallback } from 'react';
import { clientService } from '../services/clientService';
import { Client } from '../types';
import { ClientSchema } from '../lib/schemas';

export const useClients = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchClients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await clientService.getAllClients();
      setClients(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch clients');
    } finally {
      setLoading(false);
    }
  }, []);

  const createClient = async (data: ClientSchema) => {
    setLoading(true);
    try {
      await clientService.createClient(data);
      await fetchClients();
    } catch (err: any) {
      setError(err.message || 'Failed to create client');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateClient = async (id: string, data: ClientSchema) => {
    setLoading(true);
    try {
      await clientService.updateClient(id, data);
      await fetchClients();
    } catch (err: any) {
      setError(err.message || 'Failed to update client');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteClient = async (id: string) => {
    try {
      await clientService.deleteClient(id);
      await fetchClients();
    } catch (err: any) {
      setError(err.message || 'Failed to delete client');
      throw err;
    }
  };

  return {
    clients,
    loading,
    error,
    fetchClients,
    createClient,
    updateClient,
    deleteClient
  };
};