import React, { useState, useEffect } from 'react';
import { useWorkOrders } from '../hooks/useWorkOrders';
import { useVehicles } from '../hooks/useVehicles';
import { useClients } from '../hooks/useClients';
import { WorkOrder, ServiceStatus } from '../types';
import { VehicleSchema } from '../lib/schemas';
import { Icons } from '../constants';
import { Modal } from '../components/Modal';
import { Button } from '../components/ui/button';
import { PageTemplate } from '../components/templates/PageTemplate';
import { SearchInput } from '../components/ui/search-input';

// Organisms
import { WorkOrderTable } from '../components/features/work-orders/WorkOrderTable';
import { WorkOrderForm } from '../components/features/work-orders/WorkOrderForm';
import { VehicleForm } from '../components/features/vehicles/VehicleForm';

interface WorkOrdersViewProps {
  onNavigate?: (page: string, params?: any) => void;
}

export const WorkOrdersView: React.FC<WorkOrdersViewProps> = ({ onNavigate }) => {
  // Hooks
  const { orders, loading: ordersLoading, fetchOrders, createOrder, updateOrder, deleteOrder } = useWorkOrders();
  const { vehicles, fetchVehicles, createVehicle } = useVehicles();
  const { clients, fetchClients } = useClients();

  // Local State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<WorkOrder | null>(null);
  const [orderToDelete, setOrderToDelete] = useState<WorkOrder | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Nested Vehicle Modal State
  const [isVehicleModalOpen, setIsVehicleModalOpen] = useState(false);

  useEffect(() => {
    fetchOrders();
    fetchVehicles();
    fetchClients();
  }, [fetchOrders, fetchVehicles, fetchClients]);

  const handleCreateOrUpdate = async (data: any) => {
    try {
      if (editingOrder) {
        await updateOrder(editingOrder.id, data);
      } else {
        await createOrder(data);
      }
      handleCloseModal();
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleCreateVehicle = async (data: VehicleSchema) => {
    try {
      await createVehicle(data);
      setIsVehicleModalOpen(false);
      // Re-fetch vehicles will happen automatically in the hook, 
      // but we might need to select the new vehicle in the form. 
      // For now, simpler implementation.
    } catch (e: any) {
      alert(e.message);
    }
  };

  const handleDelete = async () => {
    if (!orderToDelete) return;
    await deleteOrder(orderToDelete.id);
    setOrderToDelete(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingOrder(null);
  };

  const handleEditClick = (order: WorkOrder) => {
    setEditingOrder(order);
    setIsModalOpen(true);
  };

  // Filter logic
  const filteredOrders = orders.filter(order => {
    const searchLower = searchQuery.toLowerCase();
    const vehicle = vehicles.find(v => v.id === order.vehicleId);
    const vehicleStr = vehicle ? `${vehicle.make} ${vehicle.model} ${vehicle.licensePlate}`.toLowerCase() : '';
    
    return (
      vehicleStr.includes(searchLower) ||
      order.description.toLowerCase().includes(searchLower) ||
      order.id.toLowerCase().includes(searchLower)
    );
  });

  return (
    <>
      <PageTemplate
        title="Work Orders"
        description="Manage service tasks and maintenance"
        filters={
          <SearchInput 
            placeholder="Search orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        }
        actions={
          <Button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto">
            <Icons.Plus />
            <span className="ml-2">New Order</span>
          </Button>
        }
      >
        <WorkOrderTable 
          orders={filteredOrders}
          vehicles={vehicles}
          onEdit={handleEditClick}
          onDelete={setOrderToDelete}
          onViewDetails={(id) => onNavigate?.('work-order-detail', { workOrderId: id })}
          searchQuery={searchQuery}
        />
      </PageTemplate>

      {/* Main Order Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingOrder ? 'Edit Work Order' : 'New Work Order'}
        description={editingOrder ? 'Update service record' : 'Create a new service record'}
        maxWidth="2xl"
      >
        <WorkOrderForm 
          initialData={editingOrder || undefined}
          vehicles={vehicles}
          onSubmit={handleCreateOrUpdate}
          onCancel={handleCloseModal}
          onAddNewVehicle={() => setIsVehicleModalOpen(true)}
          isSubmitting={ordersLoading}
        />
      </Modal>

      {/* Nested Vehicle Modal */}
      <Modal
        isOpen={isVehicleModalOpen}
        onClose={() => setIsVehicleModalOpen(false)}
        title="Quick Add Vehicle"
        description="Add a vehicle to the fleet"
        maxWidth="lg"
      >
        <VehicleForm 
          clients={clients}
          onSubmit={async (data) => handleCreateVehicle(data)}
          onCancel={() => setIsVehicleModalOpen(false)}
        />
      </Modal>

      {/* Delete Confirmation */}
      {orderToDelete && (
        <Modal
          isOpen={!!orderToDelete}
          onClose={() => setOrderToDelete(null)}
          title="Delete Order"
          maxWidth="sm"
        >
          <div className="space-y-4">
             <div className="flex justify-center">
                <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full text-red-600">
                  <Icons.Trash />
                </div>
             </div>
             <p className="text-center text-slate-600 dark:text-slate-300">
               Are you sure you want to delete this order? This action cannot be undone.
             </p>
             <div className="flex gap-3 pt-2">
               <Button variant="outline" className="flex-1" onClick={() => setOrderToDelete(null)}>Cancel</Button>
               <Button variant="destructive" className="flex-1" onClick={handleDelete}>Delete</Button>
             </div>
          </div>
        </Modal>
      )}
    </>
  );
};