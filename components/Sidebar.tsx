import React, { useState } from 'react';
import { Icons } from '../constants';
import { useAuthStore } from '../lib/stores/useAuthStore';
import { useThemeStore } from '../lib/stores/useThemeStore';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate, isOpen, onClose }) => {
  const { signOut, user } = useAuthStore();
  const { theme, setTheme } = useThemeStore();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.Dashboard, requiresAuth: false },
    { id: 'work-orders', label: 'Work Orders', icon: Icons.Wrench, requiresAuth: true },
    { id: 'clients', label: 'Clients', icon: Icons.Users, requiresAuth: true },
    { id: 'vehicles', label: 'Vehicles', icon: Icons.Car, requiresAuth: true },
    { id: 'inventory', label: 'Inventory', icon: Icons.Box, requiresAuth: true },
    { id: 'architecture', label: 'Architecture', icon: Icons.FolderTree, requiresAuth: false },
  ];

  // Filter items based on auth state
  const visibleNavItems = navItems.filter(item => !item.requiresAuth || user);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 md:hidden backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={cn(
        "fixed left-0 top-0 h-screen w-64 bg-slate-950 text-white flex flex-col border-r border-slate-800 z-30 transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full",
        "md:translate-x-0"
      )}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Icons.Wrench />
            <span>AutoManager</span>
          </h1>
          <button onClick={onClose} className="md:hidden text-slate-400 hover:text-white">
            <Icons.X />
          </button>
        </div>
        
        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {visibleNavItems.map((item) => (
            <Button
              key={item.id}
              variant={currentPage === item.id ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                currentPage === item.id ? "bg-blue-600 text-white hover:bg-blue-700 hover:text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"
              )}
              onClick={() => onNavigate(item.id)}
            >
              <item.icon />
              {item.label}
            </Button>
          ))}
        </nav>

        {/* Footer Area */}
        <div className="p-4 border-t border-slate-800 space-y-4">
          {/* Theme Toggles */}
          <div className="bg-slate-900 rounded-lg p-1 flex border border-slate-800">
            <button 
              onClick={() => setTheme('light')}
              className={cn("flex-1 flex justify-center py-1 rounded transition-all", theme === 'light' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-white')}
              title="Light Mode"
            >
              <Icons.Sun />
            </button>
            <button 
              onClick={() => setTheme('system')}
              className={cn("flex-1 flex justify-center py-1 rounded transition-all", theme === 'system' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-white')}
              title="System Mode"
            >
              <Icons.Monitor />
            </button>
             <button 
              onClick={() => setTheme('dark')}
              className={cn("flex-1 flex justify-center py-1 rounded transition-all", theme === 'dark' ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-white')}
              title="Dark Mode"
            >
              <Icons.Moon />
            </button>
          </div>

          {/* User Menu / Guest Login */}
          {user ? (
            <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 transition-all duration-200">
               <div 
                 className="p-3 flex items-center gap-3 cursor-pointer hover:bg-slate-800 transition-colors"
                 onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
               >
                 <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                 </div>
                 <div className="overflow-hidden flex-1">
                    <p className="text-sm font-medium truncate">{user.name}</p>
                    <p className="text-xs text-slate-400 truncate capitalize">{user.role}</p>
                 </div>
                 <div className="text-slate-500">
                    {isUserMenuOpen ? <Icons.ChevronDown /> : <Icons.ChevronUp />}
                 </div>
               </div>
               
               {isUserMenuOpen && (
                 <div className="bg-slate-950 border-t border-slate-800 p-2 space-y-1 animate-in slide-in-from-top-2">
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start gap-2 h-8 text-xs text-slate-400 hover:text-white"
                      onClick={() => onNavigate('profile')}
                    >
                      <Icons.Settings />
                      Manage Profile
                    </Button>
                    <Button 
                      variant="ghost" 
                      className="w-full justify-start gap-2 h-8 text-xs text-slate-400 hover:text-red-400 hover:bg-slate-900"
                      onClick={() => {
                        signOut();
                        setIsUserMenuOpen(false);
                        onNavigate('dashboard');
                      }}
                    >
                      <Icons.LogOut />
                      Sign Out
                    </Button>
                 </div>
               )}
            </div>
          ) : (
            <Button 
              className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => onNavigate('login')}
            >
              <Icons.LogIn />
              Sign In
            </Button>
          )}
        </div>
      </aside>
    </>
  );
};