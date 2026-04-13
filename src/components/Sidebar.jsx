import React from 'react';

const navItems = [
  { id: 'pipeline', label: 'Pipeline Monitor', icon: 'analytics' },
  { id: 'predict', label: 'Predict History', icon: 'history' },
  // { id: 'config', label: 'Model Config', icon: 'settings_input_component' },
  // { id: 'logs', label: 'System Logs', icon: 'terminal' },
];

const clickableIds = ['pipeline', 'predict'];

export default function Sidebar({ active, onNav }) {
  return (
    <aside className="h-screen w-72 sticky top-0 left-0 bg-[#f0f4f7] shadow-[32px_0_32px_-16px_rgba(87,95,117,0.06)] flex flex-col py-8 z-50 flex-shrink-0">
      {/* Branding */}
      <div className="px-8 mb-10">
        <h1 className="text-lg font-black text-[#575f75] tracking-tighter font-['Plus_Jakarta_Sans']">Core Engine</h1>
        <p className="text-[10px] uppercase tracking-widest font-medium text-[#2563EB]">v4.2-Stable</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-4">
        {navItems.map((item) => {
          const isActive = active === item.id;
          const isClickable = clickableIds.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={() => isClickable && onNav(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-200 font-['Inter'] text-xs uppercase tracking-widest font-medium
                ${isActive
                  ? 'text-[#2563EB] font-bold border-r-2 border-[#2563EB] translate-x-0.5 bg-white/50'
                  : 'text-[#575f75] opacity-70 hover:bg-white hover:opacity-100'
                }
                ${!isClickable ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <span
                className="material-symbols-outlined"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className="px-6 mt-auto">
        <div className="mt-8 space-y-4 pb-4">
          <a href="#" className="flex items-center gap-3 text-[#575f75] opacity-70 hover:opacity-100 transition-all text-[10px] font-bold uppercase tracking-widest px-2">
            <span className="material-symbols-outlined text-sm">menu_book</span>Docs
          </a>
          <a href="#" className="flex items-center gap-3 text-[#575f75] opacity-70 hover:opacity-100 transition-all text-[10px] font-bold uppercase tracking-widest px-2">
            <span className="material-symbols-outlined text-sm">cloud_done</span>API Status
          </a>
        </div>
      </div>
    </aside>
  );
}
