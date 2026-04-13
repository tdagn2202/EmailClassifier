import React, { useState } from 'react';

const logFilter = ['All Logs', 'Info', 'Warning', 'Error'];

const logs = [
  {
    time: '14:22:01',
    badge: '400 Bad Request',
    badgeStyle: 'bg-[#fa746f] text-[#6e0a12]',
    endpoint: 'POST /v1/models/inference-engine',
    borderAccent: 'border-[#a83836]',
    code: `{
  "status": "error",
  "source": "n8n_node_32",
  "payload": {
    "tensor_shape": [null, 224, 224, 3],
    "error_message": "Unexpected tensor dimensionality at input gate."
  }
}`,
  },
  {
    time: '14:21:48',
    badge: '200 OK',
    badgeStyle: 'bg-[#d8e2ff] text-[#004eaa]',
    endpoint: 'GET /v1/metadata/weights-sync',
    borderAccent: '',
    code: `{
  "sync": "complete",
  "latency": "142ms",
  "nodes": ["node-cluster-a1", "node-cluster-a2"]
}`,
  },
  {
    time: '14:20:15',
    badge: 'Warning',
    badgeStyle: 'bg-[#f77113] text-[#321000]',
    endpoint: 'Resource: GPU Memory Utilization',
    borderAccent: 'border-[#9e4400]',
    code: `WARN: Memory threshold reached 88%. Scaling policy 'AGGR_LOAD' triggered. Delaying secondary batches.`,
  },
  {
    time: '14:19:55',
    badge: 'Worker Active',
    badgeStyle: 'bg-[#dce4e8] text-[#596064]',
    endpoint: 'n8n_trigger_webhook_01',
    borderAccent: '',
    code: `Pipeline initialized. Mapping 4 input streams to Model_Config 'SENTINEL_VISION_V2'.`,
  },
];

const nodes = [
  { name: 'Node_01: Input Buffer', status: 'Running stable · 1.2k events/s', dot: 'bg-[#005bc4]', accent: '', icon: 'chevron_right', iconColor: 'text-[#acb3b7]' },
  { name: 'Node_02: Inference Layer', status: 'Memory Overflow imminent', dot: 'bg-[#a83836] animate-pulse', accent: 'border-l-4 border-[#a83836]', icon: 'warning', iconColor: 'text-[#a83836]' },
  { name: 'Node_03: Post-Process', status: 'Idle · Awaiting data', dot: 'bg-[#005bc4]', accent: '', icon: 'chevron_right', iconColor: 'text-[#acb3b7]' },
];

export default function SystemLogs() {
  const [activeFilter, setActiveFilter] = useState('All Logs');

  return (
    <div className="p-8 space-y-8 overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <h1 className="text-4xl font-['Plus_Jakarta_Sans'] font-extrabold tracking-tight text-[#2c3437]">System Logs</h1>
          <p className="text-sm font-medium text-[#596064] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#9e4400] shadow-[0_0_8px_rgba(247,113,19,0.5)]" />
            Observing 4,821 real-time telemetry events
          </p>
        </div>
        <div className="flex items-center bg-[#f0f4f7] p-1.5 rounded-xl gap-1">
          {logFilter.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                activeFilter === f
                  ? 'bg-white text-[#005bc4] shadow-sm'
                  : 'text-[#596064] hover:bg-[#e3e9ed]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Log Stream */}
        <div className="col-span-8">
          <div className="bg-white rounded-xl overflow-hidden">
            {/* Terminal Header */}
            <div className="px-6 py-4 bg-[#f0f4f7] flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#fa746f]/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#005bc4]/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#9e4400]/40" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#596064] ml-4">n8n-pipeline-engine_v4.2</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-medium text-[#596064]/60 font-mono">STDOUT/STREAMING</span>
                <span className="material-symbols-outlined text-sm text-[#747c80] cursor-pointer hover:text-[#005bc4] transition-colors">download</span>
              </div>
            </div>

            {/* Log entries */}
            <div className="p-6 space-y-6 overflow-y-auto h-[600px] no-scrollbar">
              {logs.map((log, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 flex flex-col items-center pt-1">
                    <div className="text-[10px] font-mono text-[#747c80] font-medium">{log.time}</div>
                    <div className="w-px flex-1 bg-[#acb3b7]/10 my-2" />
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter ${log.badgeStyle}`}>{log.badge}</span>
                      <span className="text-[11px] font-bold text-[#2c3437]">{log.endpoint}</span>
                    </div>
                    <div className={`bg-[#f0f4f7] rounded-lg p-4 font-mono text-xs text-[#535b71] leading-relaxed ${log.borderAccent ? `border-l-4 ${log.borderAccent}` : ''}`}>
                      <pre className="whitespace-pre-wrap">{log.code}</pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="col-span-4 flex flex-col gap-6">
          {/* Live Telemetry */}
          <div className="bg-[#f0f4f7] rounded-xl p-6 space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-[#596064]">Live Telemetry</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <p className="text-[10px] font-bold text-[#747c80] uppercase tracking-wider mb-1">Errors</p>
                <p className="text-2xl font-['Plus_Jakarta_Sans'] font-extrabold text-[#a83836]">12</p>
                <p className="text-[9px] font-medium text-[#fa746f] mt-1">+4% vs prev hr</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-[10px] font-bold text-[#747c80] uppercase tracking-wider mb-1">Latency</p>
                <p className="text-2xl font-['Plus_Jakarta_Sans'] font-extrabold text-[#005bc4]">21ms</p>
                <p className="text-[9px] font-medium text-[#004eaa] mt-1">-8ms improvement</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <p className="text-[10px] font-bold text-[#596064] uppercase tracking-widest">CPU Load</p>
                <p className="text-xs font-bold text-[#2c3437]">64%</p>
              </div>
              <div className="h-1.5 w-full bg-[#dce4e8] rounded-full overflow-hidden">
                <div className="h-full bg-[#005bc4] w-[64%]" />
              </div>
            </div>
          </div>

          {/* Pipeline Nodes */}
          <div className="bg-[#f0f4f7] rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#596064]">Pipeline Nodes</h3>
              <span className="material-symbols-outlined text-sm text-[#005bc4] cursor-pointer">refresh</span>
            </div>
            <div className="space-y-4">
              {nodes.map((n, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 bg-white rounded-lg ${n.accent}`}>
                  <div className={`w-2 h-2 rounded-full ${n.dot}`} />
                  <div className="flex-1">
                    <p className="text-[11px] font-bold text-[#2c3437]">{n.name}</p>
                    <p className="text-[9px] text-[#596064]">{n.status}</p>
                  </div>
                  <span className={`material-symbols-outlined text-sm ${n.iconColor}`}>{n.icon}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dark Insight Card */}
          <div className="relative overflow-hidden rounded-xl bg-[#0f172a] text-white p-6 group">
            <div className="relative z-10">
              <h4 className="text-xs font-bold text-[#c3d4ff] mb-2">Technical Insight</h4>
              <p className="text-[11px] leading-relaxed text-[#94a3b8]">The current pipeline uses an asymmetrical polling strategy to reduce 400 errors during high-load inference cycles. Review the <i>Sentinel-v2</i> documentation for threshold adjustment parameters.</p>
              <button className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white group-hover:text-[#c3d4ff] transition-colors">
                Open Handbook
                <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <span className="material-symbols-outlined text-8xl">menu_book</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
