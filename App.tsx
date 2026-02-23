import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './views/Dashboard';
import { ArchitectureView } from './views/ArchitectureView';
import { ClientsView } from './views/ClientsView';
import { VehiclesView } from './views/VehiclesView';
import { VehicleDetailView } from './views/VehicleDetailView';
import { WorkOrdersView } from './views/WorkOrdersView';
import { WorkOrderDetailView } from './views/WorkOrderDetailView';
import { InventoryView } from './views/InventoryView';
import { Login } from './views/Login';
import { Register } from './views/Register';
import { ProfileView } from './views/ProfileView';
import { useAuthStore } from './lib/stores/useAuthStore';
import { useThemeStore } from './lib/stores/useThemeStore';
import { Icons } from './constants';
import { Button } from './components/ui/button';

export default function App() {
  const { user, signOut, initialize, isLoading } = useAuthStore();
  const { theme, setTheme } = useThemeStore();
  
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [viewParams, setViewParams] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isClientLoaded, setIsClientLoaded] = useState(false);
  const [isHeaderUserMenuOpen, setIsHeaderUserMenuOpen] = useState(false);

  // Initialize Auth & Prevent hydration mismatch
  useEffect(() => {
    initialize();
    setIsClientLoaded(true);
  }, [initialize]);

  // Auth Guard Logic
  // If the user logs out while on a protected page, redirect them.
  useEffect(() => {
    const publicRoutes = ['dashboard', 'login', 'register', 'architecture'];
    if (!isLoading && isClientLoaded && !user && !publicRoutes.includes(currentPage)) {
      setCurrentPage('login'); // or 'dashboard'
    }
  }, [user, currentPage, isClientLoaded, isLoading]);

  if (!isClientLoaded || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const navigateTo = (page: string, params?: any) => {
    setCurrentPage(page);
    setViewParams(params || null);
    setIsMobileMenuOpen(false); // Close mobile menu on navigation
    setIsHeaderUserMenuOpen(false);
  };

  const getPageTitle = () => {
    if (currentPage === 'vehicle-detail') return 'Vehicle Details';
    if (currentPage === 'work-order-detail') return 'Order Details';
    if (currentPage === 'login') return 'Sign In';
    if (currentPage === 'register') return 'Create Account';
    if (currentPage === 'profile') return 'User Profile';
    return currentPage.replace('-', ' ');
  };

  // Guard for rendering
  const renderPage = () => {
    // Define public routes
    const publicRoutes = ['dashboard', 'login', 'register', 'architecture'];
    
    // Security Check
    if (!user && !publicRoutes.includes(currentPage)) {
      return <Login onRegisterClick={() => navigateTo('register')} onSuccess={() => navigateTo('dashboard')} />;
    }

    switch (currentPage) {
      case 'login':
        return <Login onRegisterClick={() => navigateTo('register')} onSuccess={() => navigateTo('dashboard')} />;
      case 'register':
        return <Register onLoginClick={() => navigateTo('login')} onSuccess={() => navigateTo('dashboard')} />;
      case 'dashboard':
        return <Dashboard />;
      case 'architecture':
        return <ArchitectureView />;
      case 'clients':
        return <ClientsView />;
      case 'vehicles':
        return <VehiclesView onNavigate={navigateTo} />;
      case 'vehicle-detail':
        return (
          <VehicleDetailView 
            vehicleId={viewParams?.vehicleId} 
            onBack={() => navigateTo('vehicles')} 
          />
        );
      case 'inventory':
        return <InventoryView />;
      case 'work-orders':
        return <WorkOrdersView onNavigate={navigateTo} />;
      case 'work-order-detail':
        return (
          <WorkOrderDetailView 
            workOrderId={viewParams?.workOrderId}
            onBack={() => navigateTo('work-orders')}
          />
        );
      case 'profile':
        return <ProfileView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row transition-colors duration-200 font-sans">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={(page) => navigateTo(page)} 
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      
      <main className="flex-1 md:ml-64 transition-all duration-300">
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Icons.Menu />
            </Button>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white capitalize truncate max-w-[200px] md:max-w-none">
              {getPageTitle()}
            </h2>
          </div>

          <div className="flex items-center gap-2 md:gap-4 relative">
            <Button variant="ghost" size="icon" className="rounded-full">
               <span className="sr-only">Notifications</span>
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
            </Button>
            
            <div className="relative">
              <button 
                onClick={() => setIsHeaderUserMenuOpen(!isHeaderUserMenuOpen)}
                className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-medium hover:ring-2 hover:ring-blue-300 transition-all focus:outline-none"
              >
                {user ? (
                   user.name.charAt(0).toUpperCase()
                ) : (
                   <Icons.UserCircle />
                )}
              </button>

              {/* Header User Dropdown */}
              {isHeaderUserMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setIsHeaderUserMenuOpen(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg z-20 py-1 animate-in fade-in zoom-in-95 duration-200">
                    {user ? (
                      <>
                        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                          <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{user.name}</p>
                          <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        </div>
                        <button 
                          onClick={() => navigateTo('profile')}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                        >
                          <Icons.Settings /> Profile
                        </button>
                        <button 
                          onClick={async () => {
                            await signOut();
                            setIsHeaderUserMenuOpen(false);
                            navigateTo('dashboard');
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 flex items-center gap-2"
                        >
                          <Icons.LogOut /> Sign Out
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 text-xs text-slate-500">
                           Guest
                        </div>
                        <button 
                          onClick={() => navigateTo('login')}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2"
                        >
                          <Icons.LogIn /> Sign In
                        </button>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}