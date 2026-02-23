import React from 'react';
import { Client } from '../../../types';
import { Icons } from '../../../constants';
import { Button } from '../../ui/button';
import { Card } from '../../ui/card';
import { useSortableData } from '../../../hooks/useSortableData';

interface ClientTableProps {
  clients: Client[];
  isLoading: boolean;
  onEdit: (client: Client) => void;
  onDelete: (client: Client) => void;
}

export const ClientTable: React.FC<ClientTableProps> = ({ 
  clients, 
  isLoading, 
  onEdit, 
  onDelete 
}) => {
  const { items: sortedClients, requestSort, getSortIcon } = useSortableData(clients);

  if (isLoading && clients.length === 0) {
    return <div className="p-8 text-center text-slate-500">Loading clients...</div>;
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-medium border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th 
                className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                onClick={() => requestSort('name')}
              >
                <div className="flex items-center gap-1">Name {getSortIcon('name')}</div>
              </th>
              <th 
                className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                onClick={() => requestSort('email')}
              >
                <div className="flex items-center gap-1">Contact {getSortIcon('email')}</div>
              </th>
              <th 
                className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                onClick={() => requestSort('address')}
              >
                <div className="flex items-center gap-1">Address {getSortIcon('address')}</div>
              </th>
              <th 
                className="px-6 py-3 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                onClick={() => requestSort('createdAt')}
              >
                <div className="flex items-center gap-1">Joined {getSortIcon('createdAt')}</div>
              </th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedClients.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                  No clients found.
                </td>
              </tr>
            ) : (
              sortedClients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 font-bold text-xs">
                        {client.name.charAt(0)}
                      </div>
                      {client.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                    <div className="flex flex-col">
                      <span>{client.email}</span>
                      <span className="text-xs text-slate-400">{client.phone}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{client.address}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                    {new Date(client.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => onEdit(client)}
                      >
                        <Icons.Edit />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                        onClick={() => onDelete(client)}
                      >
                        <Icons.Trash />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};