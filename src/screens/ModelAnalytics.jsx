import React from 'react';

const kpis = [
  { icon: 'target', iconColor: 'text-[#005bc4]', iconBg: 'bg-[#d8e2ff]/30', label: 'Global Accuracy', value: '94.8%', badge: '+2.4%', badgeStyle: 'text-green-600 bg-green-50' },
  { icon: 'timer', iconColor: 'text-[#9e4400]', iconBg: 'bg-[#f77113]/10', label: 'Inference Latency', value: '12ms', badge: 'Stable', badgeStyle: 'text-[#596064] bg-[#e3e9ed]' },
  { icon: 'repeat', iconColor: 'text-[#575f75]', iconBg: 'bg-[#dae2fd]', label: 'F1-Score (Macro)', value: '0.91', badge: '-0.1%', badgeStyle: 'text-red-600 bg-red-50' },
  { icon: 'shield_with_heart', iconColor: 'text-[#004eaa]', iconBg: 'bg-[#d8e2ff]', label: 'Bias Drift', value: '0.02', badge: 'Pass', badgeStyle: 'text-green-600 bg-green-50' },
];

const confusionMatrix = [
  { label: 'Primary', values: [{ v: '92%', style: 'bg-[#005bc4] text-white text-lg' }, { v: '4%', style: 'bg-[#005bc4]/10 text-[#005bc4]' }, { v: '3%', style: 'bg-[#005bc4]/5 text-[#005bc4]/40' }, { v: '1%', style: 'bg-[#005bc4]/5 text-[#005bc4]/40' }] },
  { label: 'Promotions', values: [{ v: '5%', style: 'bg-[#005bc4]/10 text-[#005bc4]' }, { v: '88%', style: 'bg-[#005bc4]/80 text-white text-lg' }, { v: '5%', style: 'bg-[#005bc4]/10 text-[#005bc4]' }, { v: '2%', style: 'bg-[#005bc4]/5 text-[#005bc4]/40' }] },
  { label: 'Social', values: [{ v: '2%', style: 'bg-[#005bc4]/5 text-[#005bc4]/40' }, { v: '1%', style: 'bg-[#005bc4]/5 text-[#005bc4]/40' }, { v: '95%', style: 'bg-[#005bc4] text-white text-lg' }, { v: '2%', style: 'bg-[#005bc4]/5 text-[#005bc4]/40' }] },
  { label: 'Spam', values: [{ v: '3%', style: 'bg-[#a83836]/10 text-[#a83836]' }, { v: '2%', style: 'bg-[#a83836]/5 text-[#a83836]/40' }, { v: '1%', style: 'bg-[#a83836]/5 text-[#a83836]/40' }, { v: '94%', style: 'bg-[#005bc4] text-white text-lg' }] },
];

const categories = [
  { name: 'Primary', count: '42,100', pct: 75, color: 'bg-[#005bc4]' },
  { name: 'Promotions', count: '18,450', pct: 35, color: 'bg-[#575f75]' },
  { name: 'Social', count: '22,100', pct: 45, color: 'bg-[#4b5369]' },
  { name: 'Spam', count: '5,200', pct: 15, color: 'bg-[#9e4400]' },
];

const topFeatures = [
  { name: '"unsubscribe"', type: 'TF-IDF Weight', value: '0.942', color: 'text-[#005bc4]', barW: 'w-16', barColor: 'bg-[#005bc4]' },
  { name: '"urgent"', type: 'TF-IDF Weight', value: '0.811', color: 'text-[#596064]', barW: 'w-12', barColor: 'bg-[#575f75]' },
  { name: 'sender_domain_rank', type: 'Metadata Feature', value: '0.758', color: 'text-[#596064]', barW: 'w-10', barColor: 'bg-[#575f75]' },
  { name: '"congratulations"', type: 'TF-IDF Weight', value: '0.684', color: 'text-[#9e4400]', barW: 'w-8', barColor: 'bg-[#9e4400]' },
  { name: 'image_to_text_ratio', type: 'Computed Metric', value: '0.522', color: 'text-[#596064]', barW: 'w-6', barColor: 'bg-[#4b5369]' },
];

const rocCurves = [
  { name: 'Primary vs Rest', auc: 'AUC 0.98' },
  { name: 'Spam vs Rest', auc: 'AUC 0.96' },
  { name: 'Social vs Rest', auc: 'AUC 0.94' },
];

export default function ModelAnalytics() {
  return (
    <div className="p-8 space-y-8 overflow-y-auto no-scrollbar">
      {/* Ambient glow */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-[#005bc4]/5 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-[#9e4400]/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm uppercase tracking-widest text-[#747c80] mb-1 font-['Inter']">Observation Suite</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-[#2c3437] font-['Plus_Jakarta_Sans']">Model Health & Metrics</h2>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-[#e3e9ed] rounded-lg text-sm font-semibold text-[#575f75] hover:bg-[#dce4e8] transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">download</span>Export PDF
          </button>
          <button className="px-4 py-2 bg-[#005bc4] text-white rounded-lg text-sm font-semibold hover:bg-[#004fad] transition-all flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-lg">refresh</span>Re-calculate
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {kpis.map((k) => (
          <div key={k.label} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className={`material-symbols-outlined ${k.iconColor} ${k.iconBg} p-2 rounded-lg`}>{k.icon}</span>
              <span className={`text-xs font-bold px-2 py-1 rounded ${k.badgeStyle}`}>{k.badge}</span>
            </div>
            <p className="text-xs uppercase tracking-widest text-[#acb3b7] font-bold">{k.label}</p>
            <h3 className="text-3xl font-black text-[#2c3437] mt-1 font-['Plus_Jakarta_Sans']">{k.value}</h3>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          {/* Confusion Matrix */}
          <div className="bg-[#f0f4f7] rounded-xl p-8">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold font-['Plus_Jakarta_Sans'] text-[#2c3437]">Confusion Matrix</h3>
              <p className="text-xs uppercase tracking-widest text-[#acb3b7] font-['Inter']">Validation Set: 12,400 samples</p>
            </div>
            <div className="grid grid-cols-5 gap-1">
              <div />
              {['Primary', 'Promotions', 'Social', 'Spam'].map((h) => (
                <div key={h} className="text-center text-[10px] uppercase tracking-tighter text-[#747c80] font-bold pb-4">{h}</div>
              ))}
              {confusionMatrix.map((row) => (
                <React.Fragment key={row.label}>
                  <div className="text-right pr-4 text-[10px] uppercase tracking-tighter text-[#747c80] font-bold self-center">{row.label}</div>
                  {row.values.map((cell, ci) => (
                    <div key={ci} className={`aspect-square ${cell.style} rounded-lg flex items-center justify-center font-bold`}>{cell.v}</div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-2 gap-8">
            {/* Distribution */}
            <div className="bg-[#f0f4f7] rounded-xl p-6">
              <h4 className="text-sm font-bold mb-6 text-[#2c3437] font-['Plus_Jakarta_Sans']">Category Distribution</h4>
              <div className="space-y-4">
                {categories.map((c) => (
                  <div key={c.name} className="space-y-1">
                    <div className="flex justify-between text-[10px] uppercase tracking-wide text-[#acb3b7] font-bold">
                      <span>{c.name}</span><span>{c.count}</span>
                    </div>
                    <div className="w-full bg-[#dce4e8] h-2 rounded-full overflow-hidden">
                      <div className={`${c.color} h-full rounded-full`} style={{ width: `${c.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Precision-Recall Curve */}
            <div className="bg-[#f0f4f7] rounded-xl p-6">
              <h4 className="text-sm font-bold mb-6 text-[#2c3437] font-['Plus_Jakarta_Sans']">Precision-Recall Curve</h4>
              <div className="relative h-32">
                <svg className="absolute inset-0 w-full h-full p-2" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0 10 Q 50 15, 80 40 T 100 100" fill="none" stroke="#005bc4" strokeWidth="2" strokeOpacity="0.3" />
                  <path d="M0 0 Q 30 5, 70 20 T 100 80" fill="none" stroke="#005bc4" strokeWidth="3" />
                </svg>
                <div className="w-full h-full border-l border-b border-[#acb3b7]/20" />
              </div>
              <div className="mt-4 flex justify-between text-[10px] font-bold text-[#747c80] uppercase tracking-tighter">
                <span>Recall 0.0</span><span>0.5</span><span>1.0</span>
              </div>
              <div className="mt-4 flex gap-4">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#005bc4]" />
                  <span className="text-[10px] font-bold text-[#596064]">Model Alpha</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#005bc4]/30" />
                  <span className="text-[10px] font-bold text-[#596064]">Baseline</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Top Features */}
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 font-['Plus_Jakarta_Sans'] text-[#2c3437]">
              <span className="material-symbols-outlined text-[#005bc4]">genetics</span>Top Features
            </h3>
            <div className="space-y-6">
              {topFeatures.map((f) => (
                <div key={f.name} className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-[#2c3437]">{f.name}</span>
                    <span className="text-[10px] text-[#747c80] uppercase tracking-widest">{f.type}</span>
                  </div>
                  <div className="text-right">
                    <span className={`text-lg font-black ${f.color}`}>{f.value}</span>
                    <div className={`${f.barW} h-1 ${f.barColor} rounded-full mt-1 ml-auto`} />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 bg-[#e3e9ed] text-[#575f75] font-bold text-sm rounded-lg hover:bg-[#dce4e8] transition-all">
              View Feature Map
            </button>
          </div>

          {/* ROC Curves */}
          <div className="bg-[#f0f4f7] rounded-xl p-8">
            <h3 className="text-lg font-bold mb-4 font-['Plus_Jakarta_Sans'] text-[#2c3437]">ROC Curves</h3>
            <div className="space-y-4">
              {rocCurves.map((r) => (
                <div key={r.name} className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#2c3437]">{r.name}</span>
                  <span className="text-xs font-black text-[#005bc4]">{r.auc}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-[#acb3b7]/10">
              <p className="text-[11px] leading-relaxed text-[#596064]">
                The current model demonstrates high discriminatory power across all categories. Spam detection shows a slight dip in precision compared to the v2.3 release, likely due to recent adversarial shifts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
