import React from 'react';
import { WorkOrder, Vehicle } from '../../../types';
import { Icons } from '../../../constants';
import { useSortableData } from '../../../hooks/useSortableData';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Card } from '../../ui/card';

interface WorkOrderTableProps {
  orders: WorkOrder[];
  vehicles: Vehicle[];
  onEdit: (order: WorkOrder) => void;
  onDelete: (order: WorkOrder) => void;
  onViewDetails: (orderId: string) => void;
  searchQuery?: string;
}

export const WorkOrderTable: React.FC<WorkOrderTableProps> = ({ 
  orders, 
  vehicles, 
  onEdit, 
  onDelete, 
  onViewDetails, 
  searchQuery 
}) => {
  const getVehicleString = (vehicleId: string) => {
    const v = vehicles.find(v => v.id === vehicleId);
    if (!v) return 'Unknown Vehicle';
    return `${v.year} ${v.make} ${v.model} (${v.licensePlate})`;
  };

  // Pre-process for sorting
  const sortableData = orders.map(o => ({
    ...o,
    vehicleString: getVehicleString(o.vehicleId)
  }));

  const { items: sortedOrders, requestSort, getSortIcon } = useSortableData(sortableData, { key: 'createdAt', direction: 'descending' });

  if (orders.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 text-center text-slate-500 dark:text-slate-400">
        {searchQuery ? "No orders match your search." : "No work orders found."}
      </div>
    );
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'default';
      case 'CANCELED': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="px-6 py-3 cursor-pointer" onClick={() => requestSort('id')}>
                 <div className="flex items-center gap-1">ID {getSortIcon('id')}</div>
              </th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => requestSort('vehicleString')}>
                 <div className="flex items-center gap-1">Vehicle {getSortIcon('vehicleString')}</div>
              </th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => requestSort('description')}>
                 <div className="flex items-center gap-1">Description {getSortIcon('description')}</div>
              </th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => requestSort('status')}>
                 <div className="flex items-center gap-1">Status {getSortIcon('status')}</div>
              </th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => requestSort('createdAt')}>
                 <div className="flex items-center gap-1">Created {getSortIcon('createdAt')}</div>
              </th>
              <th className="px-6 py-3 text-right cursor-pointer" onClick={() => requestSort('totalAmount')}>
                 <div className="flex items-center justify-end gap-1">Amount {getSortIcon('totalAmount')}</div>
              </th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedOrders.map((order: any) => (
              <tr 
                key={order.id} 
                onClick={() => onViewDetails(order.id)}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4 font-mono text-slate-500 text-xs">#{order.id.substring(0, 6)}</td>
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{order.vehicleString}</td>
                <td className="px-6 py-4 text-slate-600 dark:text-slate-300 max-w-xs truncate">{order.description}</td>
                <td className="px-6 py-4">
                  <Badge variant={getStatusVariant(order.status) as any}>{order.status.replace('_', ' ')}</Badge>
                </td>
                <td className="px-6 py-4 text-slate-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-right font-medium text-slate-900 dark:text-white">${Number(order.totalAmount).toFixed(2)}</td>
                <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex justify-end gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="icon" onClick={() => onEdit(order)}>
                      <Icons.Edit />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600" onClick={() => onDelete(order)}>
                      <Icons.Trash />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};