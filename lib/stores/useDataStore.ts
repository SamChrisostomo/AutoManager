import { create } from 'zustand';
import { Client, Vehicle, WorkOrder, InventoryItem } from '../../types';
import { clientService } from '../../services/clientService';
import { vehicleService } from '../../services/vehicleService';
import { workOrderService } from '../../services/workOrderService';
import { inventoryService } from '../../services/inventoryService';

interface DataState {
  clients: Client[];
  vehicles: Vehicle[];
  workOrders: WorkOrder[];
  inventory: InventoryItem[];
  loading: boolean;
  
  // Actions
  fetchClients: () => Promise<void>;
  fetchVehicles: () => Promise<void>;
  fetchWorkOrders: () => Promise<void>;
  fetchInventory: () => Promise<void>;
  fetchAll: () => Promise<void>;
}

export const useDataStore = create<DataState>((set) => ({
  clients: [],
  vehicles: [],
  workOrders: [],
  inventory: [],
  loading: false,

  fetchClients: async () => {
    const data = await clientService.getAllClients();
    set({ clients: data });
  },
  fetchVehicles: async () => {
    const data = await vehicleService.getAllVehicles();
    set({ vehicles: data });
  },
  fetchWorkOrders: async () => {
    const data = await workOrderService.getAllWorkOrders();
    set({ workOrders: data });
  },
  fetchInventory: async () => {
    const data = await inventoryService.getAllItems();
    set({ inventory: data });
  },
  fetchAll: async () => {
    set({ loading: true });
    try {
      const [clients, vehicles, orders, inventory] = await Promise.all([
        clientService.getAllClients(),
        vehicleService.getAllVehicles(),
        workOrderService.getAllWorkOrders(),
        inventoryService.getAllItems()
      ]);
      set({ clients, vehicles, workOrders: orders, inventory, loading: false });
    } catch (error) {
      console.error("Failed to fetch data", error);
      set({ loading: false });
    }
  }
}));