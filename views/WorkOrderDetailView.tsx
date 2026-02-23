import React, { useEffect, useState } from 'react';
import { workOrderService } from '../services/workOrderService';
import { vehicleService } from '../services/vehicleService';
import { clientService } from '../services/clientService';
import { inventoryService } from '../services/inventoryService';
import { WorkOrder, Vehicle, Client, ServiceStatus, WorkOrderItem, InventoryItem } from '../types';
import { Icons } from '../constants';
import { Modal } from '../components/Modal';
import { useSortableData } from '../hooks/useSortableData';

interface WorkOrderDetailViewProps {
  workOrderId: string;
  onBack: () => void;
}

export const WorkOrderDetailView: React.FC<WorkOrderDetailViewProps> = ({ workOrderId, onBack }) => {
  const [order, setOrder] = useState<WorkOrder | null>(null);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [client, setClient] = useState<Client | null>(null);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Editing state
  const [isAddItemModalOpen, setIsAddItemModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Delete state
  const [itemToDelete, setItemToDelete] = useState<WorkOrderItem | null>(null);

  // New Item Form
  const [itemForm, setItemForm] = useState<Omit<WorkOrderItem, 'id' | 'workOrderId'>>({
    type: 'SERVICE',
    name: '',
    quantity: 1,
    unitPrice: 0
  });

  const loadData = async () => {
    setLoading(true);
    try {
      // Load order, then dependencies
      const orderData = await workOrderService.getWorkOrderById(workOrderId);
      setOrder(orderData);

      const promises: Promise<any>[] = [
        inventoryService.getAllItems()
      ];

      if (orderData.vehicleId) {
        promises.push(vehicleService.getVehicleById(orderData.vehicleId));
        // We can't fetch the client until we have the vehicle, so we chain or wait
      }

      const [inventoryData, vehicleData] = await Promise.all(promises);
      setInventory(inventoryData);

      if (vehicleData) {
        setVehicle(vehicleData);
        const allClients = await clientService.getAllClients();
        const clientData = allClients.find(c => c.id === vehicleData.customerId);
        setClient(clientData || null);
      }

    } catch (e: any) {
      setError(e.message || "Failed to load order details");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (workOrderId) {
      loadData();
    }
  }, [workOrderId]);

  // Sortable Logic
  // We need to pass the array to useSortableData. If order or items is null, pass empty array.
  const { items: sortedItems, requestSort, getSortIcon } = useSortableData(order?.items || []);

  const handleStatusChange = async (newStatus: ServiceStatus) => {
    if (!order) return;
    try {
      const updated = await workOrderService.updateWorkOrder(order.id, { status: newStatus });
      setOrder(updated);
    } catch (e) {
      alert("Failed to update status");
    }
  };

  const handleInventorySelect = (itemId: string) => {
    const selected = inventory.find(i => i.id === itemId);
    if (selected) {
      setItemForm({
        inventoryId: selected.id,
        type: selected.type,
        name: selected.name,
        quantity: 1,
        unitPrice: selected.unitPrice
      });
    } else if (itemId === "") {
        // Reset if they select "Select from inventory..."
         setItemForm({ type: 'SERVICE', name: '', quantity: 1, unitPrice: 0 });
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order) return;
    
    setIsSaving(true);
    try {
      const newItem: WorkOrderItem = {
        id: Math.random().toString(36).substr(2, 9),
        workOrderId: order.id,
        ...itemForm
      };

      const updatedItems = [...(order.items || []), newItem];
      const newTotal = workOrderService.calculateTotal(updatedItems);

      const updatedOrder = await workOrderService.updateWorkOrder(order.id, {
        items: updatedItems,
        totalAmount: newTotal
      });

      setOrder(updatedOrder);
      setIsAddItemModalOpen(false);
      setItemForm({ type: 'SERVICE', name: '', quantity: 1, unitPrice: 0 });
    } catch (e) {
      alert("Failed to add item");
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!order || !itemToDelete) return;

    try {
      const updatedItems = order.items.filter(i => i.id !== itemToDelete.id);
      const newTotal = workOrderService.calculateTotal(updatedItems);
      
      const updatedOrder = await workOrderService.updateWorkOrder(order.id, {
        items: updatedItems,
        totalAmount: newTotal
      });
      setOrder(updatedOrder);
      setItemToDelete(null);
    } catch (e) {
      alert("Failed to remove item");
    }
  };

  if (loading) return <div className="p-8 text-slate-500 dark:text-slate-400">Loading order details...</div>;
  if (error || !order) return <div className="p-8 text-red-500">{error || "Order not found"}</div>;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack} 
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 dark:text-slate-400 transition-colors"
          >
            <Icons.ArrowLeft />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              Order #{order.id.substring(0, 6)}
              <span className={`text-sm px-2.5 py-0.5 rounded-full font-medium
                  ${order.status === 'COMPLETED' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' : 
                    order.status === 'IN_PROGRESS' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300' : 
                    order.status === 'CANCELED' ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300' :
                    'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300'}`}>
                  {order.status.replace('_', ' ')}
              </span>
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Created on {new Date(order.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <select 
            value={order.status}
            onChange={(e) => handleStatusChange(e.target.value as ServiceStatus)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.values(ServiceStatus).map(s => (
              <option key={s} value={s}>{s.replace('_', ' ')}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Details & Items */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main Info */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Description</h3>
            <p className="text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
              {order.description}
            </p>
          </div>

          {/* Parts & Services Table */}
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h3 className="font-semibold text-slate-900 dark:text-white">Parts & Services</h3>
                <button 
                  onClick={() => setIsAddItemModalOpen(true)}
                  className="text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-2"
                >
                  <Icons.Plus /> Add Item
                </button>
             </div>
             
             <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                 <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-200 dark:border-slate-700">
                   <tr>
                     <th 
                       className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                       onClick={() => requestSort('type')}
                     >
                        <div className="flex items-center gap-1">Type {getSortIcon('type')}</div>
                     </th>
                     <th 
                       className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                       onClick={() => requestSort('name')}
                     >
                        <div className="flex items-center gap-1">Item / Service {getSortIcon('name')}</div>
                     </th>
                     <th 
                       className="px-6 py-3 text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                       onClick={() => requestSort('quantity')}
                     >
                        <div className="flex items-center justify-end gap-1">Qty {getSortIcon('quantity')}</div>
                     </th>
                     <th 
                       className="px-6 py-3 text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                       onClick={() => requestSort('unitPrice')}
                     >
                        <div className="flex items-center justify-end gap-1">Price {getSortIcon('unitPrice')}</div>
                     </th>
                     <th className="px-6 py-3 text-right">Total</th>
                     <th className="px-6 py-3 w-10"></th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                   {(!sortedItems || sortedItems.length === 0) ? (
                     <tr>
                       <td colSpan={6} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400 italic">
                         No parts or services registered yet.
                       </td>
                     </tr>
                   ) : (
                     sortedItems.map(item => (
                       <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                         <td className="px-6 py-4">
                           <span className={`text-xs font-bold px-2 py-1 rounded ${
                             item.type === 'SERVICE' 
                              ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
                              : 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300'
                           }`}>
                             {item.type}
                           </span>
                         </td>
                         <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{item.name}</td>
                         <td className="px-6 py-4 text-right text-slate-600 dark:text-slate-400">{item.quantity}</td>
                         <td className="px-6 py-4 text-right text-slate-600 dark:text-slate-400">${item.unitPrice.toFixed(2)}</td>
                         <td className="px-6 py-4 text-right font-medium text-slate-900 dark:text-white">
                           ${(item.quantity * item.unitPrice).toFixed(2)}
                         </td>
                         <td className="px-6 py-4 text-right">
                           <button 
                             onClick={() => setItemToDelete(item)}
                             className="text-slate-400 hover:text-red-500 transition-colors"
                             title="Remove item"
                           >
                             <Icons.Trash />
                           </button>
                         </td>
                       </tr>
                     ))
                   )}
                 </tbody>
                 <tfoot className="bg-slate-50 dark:bg-slate-800/50 font-bold text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-700">
                   <tr>
                     <td colSpan={4} className="px-6 py-4 text-right">Grand Total</td>
                     <td className="px-6 py-4 text-right text-lg">${order.totalAmount.toFixed(2)}</td>
                     <td></td>
                   </tr>
                 </tfoot>
               </table>
             </div>
          </div>
        </div>

        {/* Right Column: Context */}
        <div className="space-y-6">
          {/* Vehicle Info */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-4 text-slate-800 dark:text-white font-semibold">
              <Icons.Car /> Vehicle
            </div>
            {vehicle ? (
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-slate-500 dark:text-slate-400">Make/Model</span>
                  <span className="font-medium text-slate-900 dark:text-white">{vehicle.year} {vehicle.make} {vehicle.model}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-slate-500 dark:text-slate-400">License Plate</span>
                  <span className="font-mono bg-slate-100 dark:bg-slate-800 px-2 rounded text-slate-800 dark:text-slate-200">{vehicle.licensePlate}</span>
                </div>
              </div>
            ) : (
              <p className="text-slate-500">Vehicle info unavailable</p>
            )}
          </div>

          {/* Client Info */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-4 text-slate-800 dark:text-white font-semibold">
              <Icons.Users /> Customer
            </div>
            {client ? (
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                   <span className="text-slate-500 dark:text-slate-400">Name</span>
                   <span className="font-medium text-slate-900 dark:text-white text-right">{client.name}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                   <span className="text-slate-500 dark:text-slate-400">Email</span>
                   <span className="text-slate-900 dark:text-white text-right truncate max-w-[150px]" title={client.email}>{client.email}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                   <span className="text-slate-500 dark:text-slate-400">Phone</span>
                   <span className="text-slate-900 dark:text-white text-right">{client.phone}</span>
                </div>
              </div>
            ) : (
              <p className="text-slate-500">Customer info unavailable</p>
            )}
          </div>
        </div>
      </div>

      {/* Add Item Modal */}
      <Modal
        isOpen={isAddItemModalOpen}
        onClose={() => setIsAddItemModalOpen(false)}
        title="Add Part or Service"
        description="Register a new line item for this order"
        maxWidth="md"
      >
        <form onSubmit={handleAddItem}>
          <div className="space-y-4 mb-6">
            
            {/* Inventory Selector */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
               <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wider">Load from Inventory</label>
               <select
                 className="w-full px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm"
                 onChange={(e) => handleInventorySelect(e.target.value)}
                 defaultValue=""
               >
                 <option value="">-- Select item from inventory --</option>
                 {inventory.map(item => (
                   <option key={item.id} value={item.id}>
                     {item.sku} - {item.name} (${item.unitPrice})
                   </option>
                 ))}
               </select>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-2"></div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Type</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="type" 
                    checked={itemForm.type === 'SERVICE'} 
                    onChange={() => setItemForm({...itemForm, type: 'SERVICE'})}
                    className="text-blue-600"
                  />
                  <span className="text-slate-700 dark:text-slate-300">Service (Labor)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="type" 
                    checked={itemForm.type === 'PART'} 
                    onChange={() => setItemForm({...itemForm, type: 'PART'})}
                    className="text-blue-600"
                  />
                  <span className="text-slate-700 dark:text-slate-300">Part / Material</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Item Name / Description</label>
              <input 
                type="text"
                required
                value={itemForm.name}
                onChange={(e) => setItemForm({...itemForm, name: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                placeholder={itemForm.type === 'SERVICE' ? "e.g. Brake Caliper Installation" : "e.g. Brake Pads (Front)"}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Quantity</label>
                <input 
                  type="number"
                  min="0.5"
                  step="0.5"
                  required
                  value={itemForm.quantity}
                  onChange={(e) => setItemForm({...itemForm, quantity: parseFloat(e.target.value)})}
                  className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Unit Price ($)</label>
                <input 
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={itemForm.unitPrice}
                  onChange={(e) => setItemForm({...itemForm, unitPrice: parseFloat(e.target.value)})}
                  className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
                />
              </div>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-lg flex justify-between items-center text-sm">
               <span className="text-slate-500 dark:text-slate-400">Total Item Cost:</span>
               <span className="font-bold text-slate-900 dark:text-white text-lg">
                 ${(itemForm.quantity * itemForm.unitPrice).toFixed(2)}
               </span>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setIsAddItemModalOpen(false)}
              className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              {isSaving ? 'Adding...' : 'Add Item'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      {itemToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-sm overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="p-6">
              <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 dark:bg-red-900/30 rounded-full text-red-600 dark:text-red-400 mb-4">
                <Icons.Trash />
              </div>
              <h3 className="text-lg font-bold text-center text-slate-900 dark:text-white mb-2">Remove Item</h3>
              <p className="text-center text-slate-500 dark:text-slate-400 text-sm">
                Are you sure you want to remove <strong>{itemToDelete.name}</strong> from this order?
              </p>
            </div>
            <div className="flex border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              <button
                onClick={() => setItemToDelete(null)}
                className="flex-1 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border-r border-slate-100 dark:border-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};