import React, { useState, useEffect } from 'react';
import { WorkOrder, ServiceStatus, Vehicle } from '../../../types';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';

interface WorkOrderFormProps {
  initialData?: Partial<WorkOrder>;
  vehicles: Vehicle[];
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  onAddNewVehicle: () => void; // Trigger for nested modal
  isSubmitting?: boolean;
}

export const WorkOrderForm: React.FC<WorkOrderFormProps> = ({ 
  initialData, 
  vehicles, 
  onSubmit, 
  onCancel, 
  onAddNewVehicle,
  isSubmitting 
}) => {
  const [formData, setFormData] = useState({
    vehicleId: '',
    description: '',
    status: ServiceStatus.PENDING,
    totalAmount: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        vehicleId: initialData.vehicleId || '',
        description: initialData.description || '',
        status: initialData.status || ServiceStatus.PENDING,
        totalAmount: initialData.totalAmount?.toString() || ''
      });
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      totalAmount: Number(formData.totalAmount)
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="md:col-span-2">
          <Label className="mb-1 block">Select Vehicle</Label>
          <select
            required
            value={formData.vehicleId}
            onChange={(e) => {
              if (e.target.value === '__NEW__') {
                onAddNewVehicle();
              } else {
                setFormData({...formData, vehicleId: e.target.value});
              }
            }}
            className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
          >
            <option value="">-- Choose a Vehicle --</option>
            <option value="__NEW__" className="text-blue-600 font-semibold bg-blue-50 dark:bg-slate-800">
              + Add New Vehicle
            </option>
            {vehicles.map(v => (
              <option key={v.id} value={v.id}>
                {v.year} {v.make} {v.model} - {v.licensePlate}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <Label htmlFor="description">Description</Label>
          <textarea
            required
            id="description"
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
            placeholder="Describe the issue or service needed..."
          />
        </div>

        <div>
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            value={formData.status}
            onChange={(e) => setFormData({...formData, status: e.target.value as ServiceStatus})}
            className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
          >
            {Object.values(ServiceStatus).map(status => (
              <option key={status} value={status}>{status.replace('_', ' ')}</option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="amount">Estimated Amount ($)</Label>
          <Input
            id="amount"
            type="number"
            min="0"
            step="0.01"
            value={formData.totalAmount}
            onChange={(e) => setFormData({...formData, totalAmount: e.target.value})}
            placeholder="0.00"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save Order'}
        </Button>
      </div>
    </form>
  );
};