import React from 'react';
import { InventoryItem } from '../../../types';
import { Icons } from '../../../constants';
import { useSortableData } from '../../../hooks/useSortableData';
import { Badge } from '../../ui/badge';
import { Button } from '../../ui/button';
import { Card } from '../../ui/card';

interface InventoryTableProps {
  items: InventoryItem[];
  onEdit: (item: InventoryItem) => void;
  onDelete: (item: InventoryItem) => void;
  searchQuery?: string;
}

export const InventoryTable: React.FC<InventoryTableProps> = ({ items, onEdit, onDelete, searchQuery }) => {
  const { items: sortedItems, requestSort, getSortIcon } = useSortableData(items);

  if (items.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-8 text-center text-slate-500 dark:text-slate-400">
        {searchQuery ? "No items match your search." : "No items found."}
      </div>
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" onClick={() => requestSort('type')}>
                <div className="flex items-center gap-1">Type {getSortIcon('type')}</div>
              </th>
              <th className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" onClick={() => requestSort('sku')}>
                <div className="flex items-center gap-1">SKU {getSortIcon('sku')}</div>
              </th>
              <th className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" onClick={() => requestSort('name')}>
                <div className="flex items-center gap-1">Name {getSortIcon('name')}</div>
              </th>
              <th className="px-6 py-3 text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" onClick={() => requestSort('stockQuantity')}>
                <div className="flex items-center justify-end gap-1">Stock {getSortIcon('stockQuantity')}</div>
              </th>
              <th className="px-6 py-3 text-right cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" onClick={() => requestSort('unitPrice')}>
                <div className="flex items-center justify-end gap-1">Price {getSortIcon('unitPrice')}</div>
              </th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedItems.map(item => (
              <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <td className="px-6 py-4">
                   <Badge variant={item.type === 'SERVICE' ? 'secondary' : 'warning'}>
                     {item.type}
                   </Badge>
                </td>
                <td className="px-6 py-4 font-mono text-xs text-slate-500 dark:text-slate-400">{item.sku}</td>
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                  <div>{item.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[200px]">{item.description}</div>
                </td>
                <td className="px-6 py-4 text-right text-slate-700 dark:text-slate-300">
                  {item.type === 'SERVICE' ? '-' : (
                    <div className="flex items-center justify-end gap-2">
                      {item.stockQuantity < 5 && (
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" title="Low Stock"></span>
                      )}
                      <span className={item.stockQuantity === 0 ? "text-red-600 dark:text-red-400 font-bold" : ""}>
                        {item.stockQuantity}
                      </span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-right text-slate-900 dark:text-white font-medium">
                  ${item.unitPrice.toFixed(2)}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon" onClick={() => onEdit(item)}>
                      <Icons.Edit />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => onDelete(item)}>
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