import React, { useState, useEffect } from 'react';
import { useVehicles } from '../hooks/useVehicles';
import { useClients } from '../hooks/useClients';
import { Vehicle } from '../types';
import { VehicleSchema } from '../lib/schemas';
import { Icons } from '../constants';
import { Modal } from '../components/Modal';
import { Button } from '../components/ui/button';

// Atoms & Molecules
import { SearchInput } from '../components/ui/search-input';

// Templates
import { PageTemplate } from '../components/templates/PageTemplate';

// Feature Components
import { VehicleTable } from '../components/features/vehicles/VehicleTable';
import { VehicleForm } from '../components/features/vehicles/VehicleForm';

interface VehiclesViewProps {
  onNavigate: (page: string, params?: any) => void;
}

export const VehiclesView: React.FC<VehiclesViewProps> = ({ onNavigate }) => {
  // Logic
  const { vehicles, loading: vehiclesLoading, fetchVehicles, createVehicle, updateVehicle, deleteVehicle } = useVehicles();
  const { clients, fetchClients } = useClients();

  // Local UI State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [vehicleToDelete, setVehicleToDelete] = useState<Vehicle | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const load = async () => {
      await Promise.all([fetchVehicles(), fetchClients()]);
    };
    load();
  }, [fetchVehicles, fetchClients]);

  const getClientName = (customerId: string) => {
    return clients.find(c => c.id === customerId)?.name || 'Unknown Owner';
  };

  const filteredVehicles = vehicles.filter(v => {
    const searchLower = searchQuery.toLowerCase();
    const clientName = getClientName(v.customerId).toLowerCase();
    return (
      v.make.toLowerCase().includes(searchLower) ||
      v.model.toLowerCase().includes(searchLower) ||
      v.licensePlate.toLowerCase().includes(searchLower) ||
      clientName.includes(searchLower)
    );
  });

  const handleCreateOrUpdate = async (data: VehicleSchema) => {
    try {
      if (editingVehicle) {
        await updateVehicle(editingVehicle.id, data);
      } else {
        await createVehicle(data);
      }
      handleCloseModal();
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleDelete = async () => {
    if (!vehicleToDelete) return;
    try {
      await deleteVehicle(vehicleToDelete.id);
      setVehicleToDelete(null);
    } catch (e: any) {
      alert("Failed to delete vehicle");
    }
  };

  const handleEditClick = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingVehicle(null);
  };

  return (
    <>
      <PageTemplate
        title="Vehicle List"
        description="Manage fleet and customer cars"
        filters={
          <SearchInput 
            placeholder="Search vehicles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        }
        actions={
          <Button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto">
            <Icons.Plus />
            <span className="ml-2">New Vehicle</span>
          </Button>
        }
      >
        <VehicleTable 
          vehicles={filteredVehicles}
          clients={clients}
          onEdit={handleEditClick}
          onDelete={setVehicleToDelete}
          onViewDetails={(id) => onNavigate('vehicle-detail', { vehicleId: id })}
          searchQuery={searchQuery}
        />
      </PageTemplate>

      {/* Feature Form Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
        title={editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
        description={editingVehicle ? 'Update vehicle details below' : 'Enter vehicle details below'}
        maxWidth="2xl"
      >
        <VehicleForm 
          initialData={editingVehicle ? {
            customerId: editingVehicle.customerId,
            make: editingVehicle.make,
            model: editingVehicle.model,
            licensePlate: editingVehicle.licensePlate,
            year: editingVehicle.year
          } : undefined}
          clients={clients}
          onSubmit={handleCreateOrUpdate}
          onCancel={handleCloseModal}
          isSubmitting={vehiclesLoading}
        />
      </Modal>
      
       {/* Delete Modal */}
      {vehicleToDelete && (
        <Modal
          isOpen={!!vehicleToDelete}
          onClose={() => setVehicleToDelete(null)}
          title="Delete Vehicle"
          maxWidth="sm"
        >
          <div className="space-y-4">
             <div className="flex justify-center">
                <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full text-red-600">
                  <Icons.Trash />
                </div>
             </div>
             <p className="text-center text-slate-600 dark:text-slate-300">
                Are you sure you want to delete this vehicle? <strong>{vehicleToDelete.make} {vehicleToDelete.model}</strong> will be permanently removed.
             </p>
             <div className="flex gap-3 pt-2">
               <Button variant="outline" className="flex-1" onClick={() => setVehicleToDelete(null)}>Cancel</Button>
               <Button variant="destructive" className="flex-1" onClick={handleDelete}>Delete</Button>
             </div>
          </div>
        </Modal>
      )}
    </>
  );
};