import React, { useEffect } from 'react';
import { useAuthStore } from '../lib/stores/useAuthStore';
import { useDashboard } from '../hooks/useDashboard';
import { Icons } from '../constants';

// Templates
// Dashboard uses a simplified layout, can wrap in PageTemplate if desired, but typically has no filters
import { PageTemplate } from '../components/templates/PageTemplate';

// Organisms
import { StatsCards } from '../components/features/dashboard/StatsCards';
import { RecentOrdersTable } from '../components/features/dashboard/RecentOrdersTable';

export const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const { recentOrders, revenue, loading, fetchDashboardData } = useDashboard();

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading) {
    return <div className="p-8 text-slate-500 dark:text-slate-400">Loading dashboard...</div>;
  }

  // Guest View
  if (!user) {
    return (
      <PageTemplate title="Dashboard" description="Overview of your workshop">
        <div className="relative">
           {/* Blur Overlay */}
           <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm rounded-xl">
             <div className="p-6 bg-white dark:bg-slate-900 rounded-xl shadow-2xl text-center border border-slate-200 dark:border-slate-800 max-w-md mx-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">
                    <Icons.UserCircle />
                </div>
                <h3 className="text-xl font-bold mb-2">Guest Mode</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6">
                    You are viewing a demonstration layout. To see real-time data, revenue metrics, and active orders, please sign in.
                </p>
             </div>
           </div>
           
           {/* Dummy Background Content */}
           <div className="opacity-30 pointer-events-none select-none space-y-6">
             <StatsCards revenue={12450} activeOrdersCount={8} />
             <div className="h-64 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800"></div>
           </div>
        </div>
      </PageTemplate>
    );
  }

  return (
    <PageTemplate 
      title="Dashboard" 
      description={`Welcome back, ${user.name}`}
    >
      <div className="space-y-6">
        <StatsCards revenue={revenue} activeOrdersCount={recentOrders.length} />
        <RecentOrdersTable orders={recentOrders} />
      </div>
    </PageTemplate>
  );
};