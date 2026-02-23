import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { VehicleSchema, vehicleSchema } from '../../../lib/schemas';
import { Client } from '../../../types';

interface VehicleFormProps {
  initialData?: VehicleSchema;
  clients: Client[];
  onSubmit: (data: VehicleSchema) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export const VehicleForm: React.FC<VehicleFormProps> = ({
  initialData,
  clients,
  onSubmit,
  onCancel,
  isSubmitting = false
}) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors }
  } = useForm<VehicleSchema>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: initialData || {
      customerId: '',
      make: '',
      model: '',
      licensePlate: '',
      year: new Date().getFullYear()
    }
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    } else {
      reset({ customerId: '', make: '', model: '', licensePlate: '', year: new Date().getFullYear() });
    }
  }, [initialData, reset]);

  // Handle License Plate formatting
  const licensePlate = watch('licensePlate');
  useEffect(() => {
    if (licensePlate) {
      const formatted = licensePlate.toUpperCase().replace(/[^A-Z0-9-]/g, '');
      if (formatted !== licensePlate) {
        setValue('licensePlate', formatted);
      }
    }
  }, [licensePlate, setValue]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Owner (Client)</label>
          <select
            {...register('customerId')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 bg-white dark:bg-slate-950 text-slate-900 dark:text-white ${
              errors.customerId 
                ? 'border-red-300 dark:border-red-800 focus:ring-red-200 focus:border-red-400' 
                : 'border-slate-200 dark:border-slate-700 focus:ring-blue-500 focus:border-blue-500'
            }`}
          >
            <option value="">Select a client...</option>
            {clients.map(c => (
              <option key={c.id} value={c.id}>{c.name} ({c.email})</option>
            ))}
          </select>
          {errors.customerId && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.customerId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Make</label>
          <input
            type="text"
            placeholder="e.g. Toyota"
            {...register('make')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 bg-white dark:bg-slate-950 text-slate-900 dark:text-white ${
              errors.make 
                ? 'border-red-300 dark:border-red-800 focus:ring-red-200 focus:border-red-400' 
                : 'border-slate-200 dark:border-slate-700 focus:ring-blue-500 focus:border-blue-500'
            }`}
          />
          {errors.make && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.make.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Model</label>
          <input
            type="text"
            placeholder="e.g. Corolla"
            {...register('model')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 bg-white dark:bg-slate-950 text-slate-900 dark:text-white ${
              errors.model 
                ? 'border-red-300 dark:border-red-800 focus:ring-red-200 focus:border-red-400' 
                : 'border-slate-200 dark:border-slate-700 focus:ring-blue-500 focus:border-blue-500'
            }`}
          />
          {errors.model && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.model.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Year</label>
          <input
            type="number"
            placeholder="e.g. 2020"
            {...register('year')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 bg-white dark:bg-slate-950 text-slate-900 dark:text-white ${
              errors.year 
                ? 'border-red-300 dark:border-red-800 focus:ring-red-200 focus:border-red-400' 
                : 'border-slate-200 dark:border-slate-700 focus:ring-blue-500 focus:border-blue-500'
            }`}
          />
          {errors.year && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.year.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">License Plate</label>
          <input
            type="text"
            placeholder="e.g. ABC-123"
            {...register('licensePlate')}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 font-mono bg-white dark:bg-slate-950 text-slate-900 dark:text-white ${
              errors.licensePlate 
                ? 'border-red-300 dark:border-red-800 focus:ring-red-200 focus:border-red-400' 
                : 'border-slate-200 dark:border-slate-700 focus:ring-blue-500 focus:border-blue-500'
            }`}
          />
          {errors.licensePlate && <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.licensePlate.message}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium rounded-lg transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Saving...' : (initialData ? 'Update Vehicle' : 'Save Vehicle')}
        </button>
      </div>
    </form>
  );
};