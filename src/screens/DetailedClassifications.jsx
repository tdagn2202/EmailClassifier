import React from 'react';

const emails = [
  { sender: 'no-reply@amazon.com', subject: 'Your package has been delivered to your porch by 4:12 PM', time: '14:22', label: 'Primary', labelStyle: 'bg-[#005bc4]/10 text-[#005bc4]', confidence: 98.2, barColor: 'bg-[#005bc4]', excerpt: 'Your recent order #112-3456789 from Amazon has been delivered. Tap to view delivery details and leave a review...', icon: 'verified', iconColor: 'text-emerald-500' },
  { sender: 'marketing@adidas.it', subject: 'Unleash your potential with the new Ultraboost series! 🔥', time: '14:18', label: 'Promotions', labelStyle: 'bg-[#9e4400]/10 text-[#9e4400]', confidence: 85.4, barColor: 'bg-[#9e4400]', excerpt: 'Join the movement. The Ultraboost 23 is here — engineered for peak performance. For a limited time, enjoy 20% off...', icon: 'local_offer', iconColor: 'text-[#9e4400]' },
  { sender: 'unknown@xytz.ru', subject: 'URGENT: Your bank account requires verification immediately!', time: '14:10', label: 'Spam', labelStyle: 'bg-[#a83836]/10 text-[#a83836]', confidence: 99.8, barColor: 'bg-[#a83836]', excerpt: 'Dear valued customer, We have detected suspicious activity on your account. Please click the link below to verify...', icon: 'warning', iconColor: 'text-[#a83836]' },
  { sender: 'hr@company.org', subject: 'Q2 Performance Review — Your manager has submitted feedback', time: '13:55', label: 'Primary', labelStyle: 'bg-[#005bc4]/10 text-[#005bc4]', confidence: 94.1, barColor: 'bg-[#005bc4]', excerpt: 'Hi, Your performance review for Q2 2024 has been completed. Please log in to the HR portal to view...', icon: 'verified', iconColor: 'text-emerald-500' },
  { sender: 'noreply@twitter.com', subject: 'You have 5 new followers and 12 mentions this week', time: '13:30', label: 'Social', labelStyle: 'bg-[#575f75]/10 text-[#575f75]', confidence: 96.2, barColor: 'bg-[#575f75]', excerpt: 'Here\'s what happened on Twitter this week: @machinelearner, @aisearcher, and 3 others started following you...', icon: 'people', iconColor: 'text-[#575f75]' },
];

export default function DetailedClassifications() {
  return (
    <div className="p-8 space-y-8 overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm uppercase tracking-widest text-[#747c80] mb-1">Email Inspector</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-[#2c3437] font-['Plus_Jakarta_Sans']">Detailed Classifications</h2>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-[#e3e9ed] text-[#575f75] rounded-lg text-sm font-semibold hover:bg-[#dce4e8] transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">filter_list</span>Filter
          </button>
          <button className="px-4 py-2 bg-[#005bc4] text-white rounded-lg text-sm font-semibold hover:bg-[#004fad] transition-all flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-lg">add</span>Classify New
          </button>
        </div>
      </div>

      {/* Label distribution chips */}
      <div className="flex flex-wrap gap-3">
        {[
          { label: 'All', count: 1248, active: true },
          { label: 'Primary', count: 524, active: false },
          { label: 'Promotions', count: 312, active: false },
          { label: 'Social', count: 198, active: false },
          { label: 'Spam', count: 124, active: false },
          { label: 'Updates', count: 90, active: false },
        ].map((chip) => (
          <button
            key={chip.label}
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              chip.active
                ? 'bg-[#005bc4] text-white shadow-sm'
                : 'bg-[#dce4e8] text-[#596064] hover:bg-[#e3e9ed]'
            }`}
          >
            {chip.label} <span className="opacity-70">({chip.count})</span>
          </button>
        ))}
      </div>

      {/* Email Cards */}
      <div className="space-y-4">
        {emails.map((email, i) => (
          <div key={i} className="bg-white rounded-xl p-6 hover:shadow-md transition-all cursor-pointer group border border-transparent hover:border-[#005bc4]/10">
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-[#f0f4f7] flex items-center justify-center flex-shrink-0 group-hover:bg-[#e3e9ed] transition-colors">
                <span className={`material-symbols-outlined ${email.iconColor}`} style={{ fontVariationSettings: "'FILL' 1" }}>{email.icon}</span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-1">
                  <div>
                    <span className="font-bold text-sm text-[#2c3437]">{email.sender}</span>
                    <span className="text-[#acb3b7] mx-2">·</span>
                    <span className="text-xs text-[#acb3b7]">{email.time}</span>
                  </div>
                  <span className={`px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-tighter flex-shrink-0 ${email.labelStyle}`}>{email.label}</span>
                </div>
                <p className="text-sm font-semibold text-[#2c3437] mb-1">{email.subject}</p>
                <p className="text-xs text-[#596064] leading-relaxed line-clamp-2">{email.excerpt}</p>
              </div>

              {/* Confidence */}
              <div className="flex flex-col items-end gap-2 flex-shrink-0 w-28">
                <span className="text-lg font-black text-[#2c3437]">{email.confidence}%</span>
                <div className="w-full h-1.5 bg-[#eaeff2] rounded-full overflow-hidden">
                  <div className={`${email.barColor} h-full rounded-full transition-all`} style={{ width: `${email.confidence}%` }} />
                </div>
                <span className="text-[9px] font-bold text-[#acb3b7] uppercase tracking-wider">Confidence</span>
              </div>
            </div>

            {/* Expanded tokens preview */}
            <div className="mt-4 pt-4 border-t border-[#eaeff2] flex flex-wrap gap-2">
              {email.subject.split(' ').slice(0, 8).map((word, wi) => (
                <span key={wi} className="px-2 py-0.5 bg-[#f0f4f7] text-[#596064] rounded text-[10px] font-mono">{word.replace(/[^a-zA-Z0-9]/g, '')}</span>
              ))}
              <span className="px-2 py-0.5 text-[10px] text-[#acb3b7] font-mono">...</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
