import React, { useEffect, useState } from 'react';
import { vehicleService } from '../services/vehicleService';
import { clientService } from '../services/clientService';
import { workOrderService } from '../services/workOrderService';
import { Vehicle, Client, WorkOrder } from '../types';
import { Icons } from '../constants';
import { useSortableData } from '../hooks/useSortableData';

interface VehicleDetailViewProps {
  vehicleId: string;
  onBack: () => void;
}

export const VehicleDetailView: React.FC<VehicleDetailViewProps> = ({ vehicleId, onBack }) => {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [client, setClient] = useState<Client | null>(null);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Delete state
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch vehicle details
        const vehicleData = await vehicleService.getVehicleById(vehicleId);
        setVehicle(vehicleData);

        // Fetch associated client
        const clients = await clientService.getAllClients();
        const clientData = clients.find(c => c.id === vehicleData.customerId);
        setClient(clientData || null);

        // Fetch associated work orders
        const allOrders = await workOrderService.getAllWorkOrders();
        const vehicleOrders = allOrders
          .filter(order => order.vehicleId === vehicleId)
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setWorkOrders(vehicleOrders);
        
      } catch (e: any) {
        setError(e.message || "Failed to load vehicle details");
      } finally {
        setLoading(false);
      }
    };

    if (vehicleId) {
      fetchData();
    }
  }, [vehicleId]);

  const { items: sortedOrders, requestSort, getSortIcon } = useSortableData(workOrders);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await vehicleService.deleteVehicle(vehicleId);
      onBack(); // Navigate back after deletion
    } catch (e: any) {
      setError(e.message || "Failed to delete vehicle");
      setShowDeleteModal(false);
      setIsDeleting(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-slate-500 dark:text-slate-400">Loading details...</div>;
  }

  if (error || !vehicle) {
    return (
      <div className="p-8">
        <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-lg mb-4 border border-red-200 dark:border-red-900">
          {error || "Vehicle not found"}
        </div>
        <button onClick={onBack} className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-2">
          <Icons.ArrowLeft /> Back to List
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack} 
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors"
            title="Back to Vehicles"
          >
            <Icons.ArrowLeft />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{vehicle.make} {vehicle.model}</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-mono">{vehicle.licensePlate}</p>
          </div>
        </div>
        
        <button
          onClick={() => setShowDeleteModal(true)}
          className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-lg transition-colors font-medium text-sm border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
        >
          <Icons.Trash />
          <span>Delete Vehicle</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Vehicle Info Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
          <div className="bg-slate-50 dark:bg-slate-800 px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2">
            <div className="text-slate-400"><Icons.Car /></div>
            <h3 className="font-semibold text-slate-800 dark:text-white">Vehicle Information</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Make</p>
                <p className="text-slate-900 dark:text-white">{vehicle.make}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Model</p>
                <p className="text-slate-900 dark:text-white">{vehicle.model}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Year</p>
                <p className="text-slate-900 dark:text-white">{vehicle.year}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">License Plate</p>
                <p className="font-mono bg-slate-100 dark:bg-slate-800 inline-block px-2 py-0.5 rounded text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                  {vehicle.licensePlate}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Client Info Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
          <div className="bg-slate-50 dark:bg-slate-800 px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2">
            <div className="text-slate-400"><Icons.Users /></div>
            <h3 className="font-semibold text-slate-800 dark:text-white">Owner Information</h3>
          </div>
          <div className="p-6">
            {client ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Name</p>
                  <p className="text-slate-900 dark:text-white font-medium">{client.name}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Email</p>
                    <p className="text-slate-600 dark:text-slate-300 truncate" title={client.email}>{client.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Phone</p>
                    <p className="text-slate-600 dark:text-slate-300">{client.phone}</p>
                  </div>
                </div>
                <div>
                   <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">Address</p>
                   <p className="text-slate-600 dark:text-slate-300">{client.address}</p>
                </div>
              </div>
            ) : (
              <p className="text-slate-400 italic">No owner information available</p>
            )}
          </div>
        </div>
      </div>
      
      {/* Service History */}
       <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
          <div className="bg-slate-50 dark:bg-slate-800 px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2">
            <div className="text-slate-400"><Icons.Wrench /></div>
            <h3 className="font-semibold text-slate-800 dark:text-white">Service History</h3>
          </div>
          
          {workOrders.length === 0 ? (
            <div className="p-8 text-center text-slate-500 dark:text-slate-400">
              No service history found for this vehicle.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th 
                      className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                      onClick={() => requestSort('createdAt')}
                    >
                      <div className="flex items-center gap-1">Date {getSortIcon('createdAt')}</div>
                    </th>
                    <th 
                      className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                      onClick={() => requestSort('description')}
                    >
                      <div className="flex items-center gap-1">Description {getSortIcon('description')}</div>
                    </th>
                    <th 
                      className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                      onClick={() => requestSort('status')}
                    >
                      <div className="flex items-center gap-1">Status {getSortIcon('status')}</div>
                    </th>
                    <th 
                      className="px-6 py-3 text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                      onClick={() => requestSort('totalAmount')}
                    >
                      <div className="flex items-center justify-end gap-1">Amount {getSortIcon('totalAmount')}</div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {sortedOrders.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                        {order.description}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                          ${order.status === 'COMPLETED' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' : 
                            order.status === 'IN_PROGRESS' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300' : 
                            order.status === 'CANCELED' ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300' :
                            'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300'}`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right font-medium text-slate-900 dark:text-white">
                        ${Number(order.totalAmount).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
       </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-sm overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="p-6">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 dark:bg-red-900/30 rounded-full text-red-600 dark:text-red-400 mb-4">
                <Icons.Trash />
              </div>
              <h3 className="text-lg font-bold text-center text-slate-900 dark:text-white mb-2">Delete Vehicle</h3>
              <p className="text-center text-slate-500 dark:text-slate-400 text-sm">
                 Are you sure you want to delete this vehicle? <strong>{vehicle.make} {vehicle.model}</strong> will be permanently removed.
              </p>
            </div>
            <div className="flex border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border-r border-slate-100 dark:border-slate-800"
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                disabled={isDeleting}
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};