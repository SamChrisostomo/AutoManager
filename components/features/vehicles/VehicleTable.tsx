import React from 'react';
import { Vehicle, Client } from '../../../types';
import { Icons } from '../../../constants';
import { useSortableData } from '../../../hooks/useSortableData';

interface VehicleTableProps {
  vehicles: Vehicle[];
  clients: Client[];
  onEdit: (vehicle: Vehicle) => void;
  onDelete: (vehicle: Vehicle) => void;
  onViewDetails: (vehicleId: string) => void;
  searchQuery?: string;
}

export const VehicleTable: React.FC<VehicleTableProps> = ({
  vehicles,
  clients,
  onEdit,
  onDelete,
  onViewDetails,
  searchQuery
}) => {
  const { items: sortedVehicles, requestSort, getSortIcon } = useSortableData(vehicles);

  const getClientName = (customerId: string) => {
    return clients.find(c => c.id === customerId)?.name || 'Unknown Owner';
  };

  if (vehicles.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 text-center text-slate-500 dark:text-slate-400">
        {searchQuery ? (
          <span>No vehicles found matching "<strong>{searchQuery}</strong>"</span>
        ) : (
          "No vehicles found. Add one to get started."
        )}
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden transition-colors">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th 
                className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                onClick={() => requestSort('make')}
              >
                <div className="flex items-center gap-1">Vehicle {getSortIcon('make')}</div>
              </th>
              <th 
                className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                onClick={() => requestSort('licensePlate')}
              >
                <div className="flex items-center gap-1">License Plate {getSortIcon('licensePlate')}</div>
              </th>
              <th 
                className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                onClick={() => requestSort('year')}
              >
                <div className="flex items-center gap-1">Year {getSortIcon('year')}</div>
              </th>
              <th 
                className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                onClick={() => requestSort('customerId')}
              >
                <div className="flex items-center gap-1">Owner {getSortIcon('customerId')}</div>
              </th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedVehicles.map(v => (
              <tr key={v.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{v.make} {v.model}</td>
                <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-300">{v.licensePlate}</td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{v.year}</td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">
                        {getClientName(v.customerId).charAt(0)}
                      </div>
                      {getClientName(v.customerId)}
                    </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onViewDetails(v.id)}
                      className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Icons.Eye />
                    </button>
                    <button
                      onClick={() => onEdit(v)}
                      className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                      title="Edit vehicle"
                    >
                      <Icons.Edit />
                    </button>
                    <button
                    onClick={() => onDelete(v)}
                    className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                    title="Delete vehicle"
                  >
                    <Icons.Trash />
                  </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};