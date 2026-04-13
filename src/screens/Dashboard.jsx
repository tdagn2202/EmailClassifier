import React from 'react';

const stats = [
  { label: 'Total Processed', value: '1,248,392', change: '+12%', changeColor: 'text-emerald-500', accent: 'border-[#005bc4]' },
  { label: 'Accuracy Rate', value: '99.94%', change: 'Stable', changeColor: 'text-emerald-500', accent: 'border-emerald-500' },
  { label: 'Active Models', value: '14', change: '4 Deploying', changeColor: 'text-[#596064]', accent: 'border-[#9e4400]' },
  { label: 'Daily Throughput', value: '84k/day', change: '-2.4%', changeColor: 'text-[#a83836]', accent: 'border-[#575f75]' },
];

const classifications = [
  { sender: 'no-reply@amazon.com', subject: 'Your package has been delivered to your porch...', label: 'Primary', labelStyle: 'bg-[#005bc4]/10 text-[#005bc4]', confidence: 98.2, barColor: 'bg-[#005bc4]', icon: 'verified', iconHover: 'group-hover:text-[#005bc4]' },
  { sender: 'marketing@adidas.it', subject: 'Unleash your potential with the new Ultraboost series...', label: 'Promotions', labelStyle: 'bg-[#9e4400]/10 text-[#9e4400]', confidence: 85.4, barColor: 'bg-[#9e4400]', icon: 'verified', iconHover: 'group-hover:text-[#005bc4]' },
  { sender: 'unknown@xytz.ru', subject: 'URGENT: Your bank account requires verification immediately!', label: 'Spam', labelStyle: 'bg-[#a83836]/10 text-[#a83836]', confidence: 99.8, barColor: 'bg-[#a83836]', icon: 'warning', iconHover: 'group-hover:text-[#a83836]' },
  { sender: 'hr@company.org', subject: 'Q2 Performance Review — Action required before Friday', label: 'Primary', labelStyle: 'bg-[#005bc4]/10 text-[#005bc4]', confidence: 94.1, barColor: 'bg-[#005bc4]', icon: 'verified', iconHover: 'group-hover:text-[#005bc4]' },
  { sender: 'newsletters@medium.com', subject: 'Top stories in Machine Learning this week...', label: 'Updates', labelStyle: 'bg-[#575f75]/10 text-[#575f75]', confidence: 91.3, barColor: 'bg-[#575f75]', icon: 'verified', iconHover: 'group-hover:text-[#005bc4]' },
];

const trainingRuns = [
  { name: 'BERT-v4-prod', status: 'Success', statusStyle: 'bg-emerald-100 text-emerald-700', dotColor: 'bg-emerald-500', note: 'Precision improved +0.4% from base.', time: '14 minutes ago' },
  { name: 'DistilBERT-lite', status: 'Running', statusStyle: 'bg-[#005bc4]/10 text-[#005bc4]', dotColor: 'bg-[#005bc4]', progress: 62, time: '2 hours ago' },
  { name: 'RoBERTa-large', status: 'Failed', statusStyle: 'bg-[#a83836]/10 text-[#a83836]', dotColor: 'bg-[#a83836]', note: 'Out of memory error at Epoch 4.', time: 'Yesterday, 18:45', italic: true },
  { name: 'Transformer-init', status: 'Archived', statusStyle: 'bg-[#acb3b7]/10 text-[#596064]', dotColor: 'bg-[#acb3b7]', time: '3 days ago' },
];

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8 overflow-y-auto no-scrollbar">
      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label} className={`bg-white p-6 rounded-xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border-l-4 ${s.accent} flex flex-col gap-1`}>
            <span className="text-[10px] font-bold text-[#747c80] uppercase tracking-wider">{s.label}</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-[#2c3437] font-['Plus_Jakarta_Sans']">{s.value}</span>
              <span className={`text-xs font-bold ${s.changeColor}`}>{s.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left Column */}
        <div className="col-span-12 lg:col-span-8 space-y-8">

          {/* Performance Chart */}
          <div className="bg-[#f0f4f7] p-8 rounded-xl relative overflow-hidden">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h3 className="text-lg font-bold font-['Plus_Jakarta_Sans'] text-[#2c3437]">Classification Performance</h3>
                <p className="text-xs text-[#596064]">Real-time precision and recall telemetry</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#005bc4]"></div>
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-[#747c80]">Precision</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#9e4400]"></div>
                  <span className="text-[10px] font-bold uppercase tracking-tighter text-[#747c80]">Recall</span>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="h-64 relative border-b border-[#acb3b7]/20">
              <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="border-t border-[#acb3b7]/10 w-full" />
                ))}
              </div>
              <svg className="absolute bottom-0 left-0 w-full h-full p-4 overflow-visible" preserveAspectRatio="none" viewBox="0 0 800 256">
                <path d="M0,140 Q50,100 100,130 T200,110 T300,140 T400,120 T500,150 T600,100 T700,130 T800,110" fill="none" stroke="#005bc4" strokeLinecap="round" strokeWidth="3" />
                <path d="M0,180 Q50,190 100,170 T200,195 T300,185 T400,200 T500,175 T600,210 T700,190 T800,205" fill="none" stroke="#9e4400" strokeDasharray="4 4" strokeLinecap="round" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex justify-between mt-4 px-2">
              {['08:00', '12:00', '16:00', '20:00', '00:00'].map((t) => (
                <span key={t} className="text-[10px] font-bold text-[#acb3b7]">{t}</span>
              ))}
            </div>
          </div>

          {/* Classifications Table */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold font-['Plus_Jakarta_Sans'] text-[#2c3437]">Recent Email Classifications</h3>
              <button className="text-[10px] font-bold uppercase tracking-widest text-[#005bc4] hover:underline">Export Full Dataset</button>
            </div>
            <div className="bg-white rounded-xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03)]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#e3e9ed]/30">
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[#596064]">Sender / Subject</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[#596064]">Predicted Label</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-[#596064]">Confidence</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eaeff2]">
                  {classifications.map((row, i) => (
                    <tr key={i} className="hover:bg-[#f0f4f7] transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-sm text-[#2c3437]">{row.sender}</span>
                          <span className="text-xs text-[#596064] truncate max-w-xs">{row.subject}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-tighter ${row.labelStyle}`}>{row.label}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-[#eaeff2] rounded-full overflow-hidden">
                            <div className={`${row.barColor} h-full rounded-full`} style={{ width: `${row.confidence}%` }} />
                          </div>
                          <span className="text-[10px] font-bold text-[#2c3437] w-10">{row.confidence}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`material-symbols-outlined text-[#acb3b7] cursor-pointer ${row.iconHover} transition-colors`}>{row.icon}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Training Activity */}
          <div className="bg-[#f0f4f7] p-8 rounded-xl h-fit">
            <h3 className="text-lg font-bold font-['Plus_Jakarta_Sans'] text-[#2c3437] mb-6">Model Training Activity</h3>
            <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-px before:bg-[#acb3b7]/30">
              {trainingRuns.map((run, i) => (
                <div key={i} className="relative pl-8">
                  <div className={`absolute left-0 top-1 w-6 h-6 rounded-full ${run.dotColor} border-4 border-[#f0f4f7] z-10`}></div>
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-[#2c3437]">Run: {run.name}</span>
                      <span className={`px-2 py-0.5 text-[9px] font-black rounded-full uppercase tracking-tighter ${run.statusStyle}`}>{run.status}</span>
                    </div>
                    {run.progress !== undefined && (
                      <div className="w-full h-1 bg-[#eaeff2] rounded-full mt-1 overflow-hidden">
                        <div className="h-full bg-[#005bc4]" style={{ width: `${run.progress}%` }} />
                      </div>
                    )}
                    {run.note && <p className={`text-xs text-[#596064] ${run.italic ? 'italic' : ''}`}>{run.note}</p>}
                    <span className="text-[10px] font-bold text-[#acb3b7] uppercase">{run.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Tip Card */}
            <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-[#005bc4]/5 to-transparent border border-[#005bc4]/10">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-[#005bc4]">tips_and_updates</span>
                <span className="text-xs font-bold text-[#2c3437]">Researcher Tip</span>
              </div>
              <p className="text-xs text-[#596064] leading-relaxed">
                Enabling "Early Stopping" on BERT-v4 models could save up to 22% in compute resources based on recent loss plateau trends.
              </p>
            </div>
          </div>

          {/* Traffic Origin */}
          <div className="bg-[#dce4e8] p-6 rounded-xl flex flex-col gap-4 group cursor-pointer">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#596064]">Traffic Origin</h4>
              <span className="material-symbols-outlined text-sm text-[#acb3b7]">language</span>
            </div>
            <div className="h-32 rounded-lg overflow-hidden relative bg-gradient-to-br from-[#dae2fd] to-[#c3d4ff] flex items-center justify-center">
              <div className="absolute inset-0 opacity-20">
                {/* SVG world map placeholder */}
                <svg viewBox="0 0 400 200" className="w-full h-full">
                  <ellipse cx="100" cy="100" rx="60" ry="80" fill="none" stroke="#005bc4" strokeWidth="1" opacity="0.5"/>
                  <ellipse cx="200" cy="90" rx="80" ry="70" fill="none" stroke="#005bc4" strokeWidth="1" opacity="0.5"/>
                  <ellipse cx="320" cy="100" rx="50" ry="60" fill="none" stroke="#005bc4" strokeWidth="1" opacity="0.5"/>
                  <circle cx="100" cy="100" r="4" fill="#005bc4"/>
                  <circle cx="200" cy="90" r="5" fill="#005bc4"/>
                  <circle cx="320" cy="100" r="3" fill="#005bc4"/>
                  <circle cx="160" cy="140" r="3" fill="#9e4400"/>
                  <line x1="100" y1="100" x2="200" y2="90" stroke="#005bc4" strokeWidth="0.5" opacity="0.6"/>
                  <line x1="200" y1="90" x2="320" y2="100" stroke="#005bc4" strokeWidth="0.5" opacity="0.6"/>
                </svg>
              </div>
              <span className="text-[#005bc4] font-bold text-sm z-10">Global Distribution Active</span>
            </div>
            <div className="flex justify-between text-[10px] font-black uppercase tracking-tighter text-[#2c3437]">
              <span>North America (42%)</span>
              <span className="text-[#005bc4]">Growth: +8%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
