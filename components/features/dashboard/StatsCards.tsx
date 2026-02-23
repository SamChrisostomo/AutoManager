import React from 'react';
import { Icons } from '../../../constants';
import { Card } from '../../ui/card';

interface StatsCardsProps {
  revenue: number;
  activeOrdersCount: number;
  // Pode ser estendido com mais props reais futuramente
}

export const StatsCards: React.FC<StatsCardsProps> = ({ revenue, activeOrdersCount }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="p-6 transition-colors hover:border-blue-200 dark:hover:border-blue-800">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Revenue</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              ${revenue.toLocaleString()}
            </h3>
          </div>
          <div className="p-2 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg">
            <span className="text-xl font-bold">$</span>
          </div>
        </div>
      </Card>

      <Card className="p-6 transition-colors hover:border-blue-200 dark:hover:border-blue-800">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Active Orders</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {activeOrdersCount}
            </h3>
          </div>
          <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
            <Icons.Wrench />
          </div>
        </div>
      </Card>

      <Card className="p-6 transition-colors hover:border-blue-200 dark:hover:border-blue-800">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">New Clients (Mo)</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              3
            </h3>
          </div>
          <div className="p-2 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg">
            <Icons.Users />
          </div>
        </div>
      </Card>
    </div>
  );
};