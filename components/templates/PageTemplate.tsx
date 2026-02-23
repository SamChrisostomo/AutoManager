import React from 'react';

interface PageTemplateProps {
  title: React.ReactNode;
  description?: string;
  actions?: React.ReactNode;
  filters?: React.ReactNode;
  children: React.ReactNode;
}

export const PageTemplate: React.FC<PageTemplateProps> = ({
  title,
  description,
  actions,
  filters,
  children
}) => {
  return (
    <div className="space-y-6 relative animate-in fade-in duration-300">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
        <div>
          <div className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            {title}
          </div>
          {description && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{description}</p>
          )}
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          {filters && (
            <div className="relative flex-1 md:flex-none w-full sm:w-auto">
              {filters}
            </div>
          )}
          
          {actions && (
            <div className="flex items-center gap-2 w-full sm:w-auto">
              {actions}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="min-h-[400px]">
        {children}
      </div>
    </div>
  );
};