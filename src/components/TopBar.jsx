import React from 'react';

export default function TopBar({ active }) {
  const titles = {
    pipeline: 'Pipeline Monitor',
    predict: 'Predict History',
  };

  return (
    <header className="w-full h-16 sticky top-0 z-40 bg-[#f7f9fb] flex justify-between items-center px-10 border-b border-[#acb3b7]/10">
      <div className="flex items-center gap-8">
        <span className="text-xl font-bold tracking-tighter text-[#575f75] font-['Plus_Jakarta_Sans']">
          ML-n8n Sentinel
        </span>
        <div className="h-8 w-px bg-[#acb3b7]/20" />
        <h2 className="text-sm font-semibold tracking-tight text-[#2563EB] font-['Plus_Jakarta_Sans']">
          {titles[active] ?? ''}
        </h2>
      </div>

      <div className="flex items-center gap-6">
        {active === 'predict' && (
          <div className="flex items-center gap-2 px-3 py-1 bg-[#f0f4f7] rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#005bc4] animate-pulse" />
            <span className="text-[10px] font-bold text-[#005bc4] uppercase tracking-widest">Live Stream Active</span>
          </div>
        )}
        <div className="flex gap-4 text-[#575f75]">
          <span className="material-symbols-outlined hover:text-[#2563EB] cursor-pointer transition-colors">sensors</span>
          <span className="material-symbols-outlined hover:text-[#2563EB] cursor-pointer transition-colors">memory</span>
          <span className="material-symbols-outlined hover:text-[#2563EB] cursor-pointer transition-colors">account_circle</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2563EB] to-[#1d4ed8] flex items-center justify-center text-white text-xs font-bold border border-[#acb3b7]/30">
          DS
        </div>
      </div>
    </header>
  );
}
