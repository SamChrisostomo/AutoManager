import React from 'react';

export const ArchitectureView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 transition-colors">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Project Structure & Architecture</h2>
        <p className="text-slate-600 dark:text-slate-300 mb-6">
          This application is a <strong>React Single Page Application (SPA)</strong> built with Vite, utilizing a layered architecture for maintainability and separation of concerns.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="p-5 border border-indigo-100 dark:border-indigo-900 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-lg">
            <div className="text-indigo-600 dark:text-indigo-400 font-bold mb-2 flex items-center gap-2">
              <span className="bg-indigo-600 dark:bg-indigo-500 text-white w-6 h-6 rounded flex items-center justify-center text-xs">1</span>
              Presentation (Views & Hooks)
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
              <strong>Location:</strong> <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">/views</code> & <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">/hooks</code>
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              React components that render the UI and custom hooks that manage local state and interact with the Service layer. Uses Tailwind CSS for styling.
            </p>
          </div>

          <div className="p-5 border border-purple-100 dark:border-purple-900 bg-purple-50/50 dark:bg-purple-900/10 rounded-lg">
            <div className="text-purple-600 dark:text-purple-400 font-bold mb-2 flex items-center gap-2">
              <span className="bg-purple-600 dark:bg-purple-500 text-white w-6 h-6 rounded flex items-center justify-center text-xs">2</span>
              Service Layer
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
              <strong>Location:</strong> <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">/services</code>
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Contains the <strong>Business Logic</strong>. It validates data, enforces rules, and orchestrates calls to the Repositories. It acts as a bridge between the UI and data.
            </p>
          </div>

          <div className="p-5 border border-emerald-100 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-lg">
            <div className="text-emerald-600 dark:text-emerald-400 font-bold mb-2 flex items-center gap-2">
              <span className="bg-emerald-600 dark:bg-emerald-500 text-white w-6 h-6 rounded flex items-center justify-center text-xs">3</span>
              Repository & Store Layer
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
              <strong>Location:</strong> <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">/repositories</code> & <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">/lib/stores</code>
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Handles <strong>Data Access and State</strong>. Repositories abstract data fetching, while Zustand stores manage global application state (like Auth and Data).
            </p>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Tech Stack</h3>
        <ul className="list-disc list-inside text-sm text-slate-600 dark:text-slate-400 mb-8 space-y-1">
          <li><strong>Framework:</strong> React 18 + Vite</li>
          <li><strong>Styling:</strong> Tailwind CSS + Lucide React (Icons)</li>
          <li><strong>State Management:</strong> Zustand</li>
          <li><strong>Forms & Validation:</strong> React Hook Form + Zod</li>
          <li><strong>Language:</strong> TypeScript</li>
        </ul>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">File Structure</h3>
        <pre className="bg-slate-900 dark:bg-slate-950 text-slate-300 p-6 rounded-lg text-sm overflow-x-auto border border-slate-800">
{`project-root/
├── components/           # Reusable UI & Feature Components
│   ├── features/         # Domain-specific components (e.g., clients, vehicles)
│   ├── ui/               # Generic UI elements (buttons, inputs, cards)
│   └── templates/        # Page layout templates
├── hooks/                # Custom React hooks (e.g., useClients, useDashboard)
├── lib/                  # Utilities, schemas, and global state
│   └── stores/           # Zustand stores (useAuthStore, useDataStore)
├── repositories/         # Data access layer (abstracts data source)
├── services/             # Business logic layer
├── views/                # Top-level page components (Dashboard, ClientsView)
├── App.tsx               # Main application router and layout
├── constants.ts          # Global constants and icons
└── types.ts              # Global TypeScript interfaces and types`}
        </pre>
      </div>
    </div>
  );
};