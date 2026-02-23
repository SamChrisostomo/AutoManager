import React from 'react';
import { WorkOrder } from '../../../types';
import { useSortableData } from '../../../hooks/useSortableData';
import { Card } from '../../ui/card';
import { Badge } from '../../ui/badge';

interface RecentOrdersTableProps {
  orders: WorkOrder[];
}

export const RecentOrdersTable: React.FC<RecentOrdersTableProps> = ({ orders }) => {
  const { items: sortedOrders, requestSort, getSortIcon } = useSortableData(orders);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'default'; // Blue-ish in our theme
      case 'CANCELED': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Work Orders</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium">
            <tr>
              <th className="px-6 py-3 cursor-pointer" onClick={() => requestSort('id')}>
                <div className="flex items-center gap-1">ID {getSortIcon('id')}</div>
              </th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => requestSort('description')}>
                <div className="flex items-center gap-1">Description {getSortIcon('description')}</div>
              </th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => requestSort('status')}>
                <div className="flex items-center gap-1">Status {getSortIcon('status')}</div>
              </th>
              <th className="px-6 py-3 text-right cursor-pointer" onClick={() => requestSort('totalAmount')}>
                <div className="flex items-center justify-end gap-1">Amount {getSortIcon('totalAmount')}</div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedOrders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="px-6 py-4 font-mono text-slate-500 dark:text-slate-400">#{order.id.substring(0, 6)}</td>
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{order.description}</td>
                <td className="px-6 py-4">
                  <Badge variant={getStatusVariant(order.status) as any}>
                    {order.status.replace('_', ' ')}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-right font-medium text-slate-700 dark:text-slate-300">
                  ${order.totalAmount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};