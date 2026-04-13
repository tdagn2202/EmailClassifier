import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';

const FILTERS = ['All', 'Primary', 'Promotions', 'Spam', 'Social'];

const labelStyle = {
  primary:    'bg-[#005bc4]/10 text-[#005bc4]',
  promotions: 'bg-[#9e4400]/10 text-[#9e4400]',
  spam:       'bg-[#a83836]/10 text-[#a83836]',
  social:     'bg-[#575f75]/10 text-[#575f75]',
};

const confColor = {
  primary:    'text-[#005bc4]',
  promotions: 'text-[#9e4400]',
  spam:       'text-[#a83836]',
  social:     'text-[#575f75]',
};

const iconColor = {
  primary:    'text-[#005bc4]',
  promotions: 'text-[#9e4400]',
  spam:       'text-[#a83836]',
  social:     'text-[#575f75]',
};

function getLabel(raw) {
  let lbl = (raw || '').toLowerCase();
  if (lbl === 'social_media') return 'social';
  if (lbl === 'promotion') return 'promotions';
  return lbl;
}

function formatTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const diff = Math.floor((Date.now() - d.getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Analytics: count per label from current list
function computeAnalytics(emails) {
  const counts = { primary: 0, promotions: 0, spam: 0, social: 0 };
  for (const e of emails) {
    const l = getLabel(e.label);
    if (l in counts) counts[l]++;
  }
  return counts;
}

export default function PredictHistory() {
  const [emails, setEmails] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [overrideId, setOverrideId] = useState(null);

  // ─── Initial fetch ────────────────────────────────────────────────────────
  useEffect(() => {
    const fetchInitial = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('predict_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) {
        console.error('[Supabase] Fetch error:', error);
        setError(error.message);
      } else {
        setEmails(data || []);
      }
      setLoading(false);
    };

    fetchInitial();
  }, []);

  // ─── Supabase Realtime WebSocket ──────────────────────────────────────────
  useEffect(() => {
    const channel = supabase
      .channel('predict_logs_realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'predict_logs' },
        (payload) => {
          setEmails((prev) => [payload.new, ...prev]);
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'predict_logs' },
        (payload) => {
          setEmails((prev) =>
            prev.map((e) => (e.id === payload.new.id ? payload.new : e))
          );
        }
      )
      .subscribe((status) => {
        if (status === 'CHANNEL_ERROR') {
          console.error('[Supabase Realtime] Channel error');
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // ─── Manual label override ────────────────────────────────────────────────
  const handleLabelOverride = useCallback(async (id, newLabel) => {
    setOverrideId(id);
    const { error } = await supabase
      .from('predict_logs')
      .update({ label: newLabel })
      .eq('id', id);
    if (error) console.error('[Supabase] Override error:', error);
    setOverrideId(null);
  }, []);

  // ─── Retrain ──────────────────────────────────────────────────────────────
  const handleRetrain = useCallback(async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_ML_API_URL ?? '/api'}/train`, {
        method: 'POST',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      alert('Retrain job triggered successfully.');
    } catch (err) {
      alert(`Retrain failed: ${err.message}`);
    }
  }, []);

  // ─── Filtered + analytics ─────────────────────────────────────────────────
  const filtered = filter === 'All'
    ? emails
    : emails.filter((e) => getLabel(e.label) === filter.toLowerCase());

  const analytics = computeAnalytics(emails);
  const total = emails.length || 1;

  return (
    <main className="p-10 bg-[#f7f9fb] min-h-full">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* Header */}
        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#005bc4]">
              Neural Classification
            </span>
            <h2 className="font-['Plus_Jakarta_Sans'] text-4xl font-extrabold tracking-tight text-[#2c3437]">
              Live Results
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#f0f4f7] rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#005bc4] animate-pulse" />
              <span className="text-[10px] font-bold text-[#005bc4] uppercase tracking-widest">Live Stream Active</span>
            </div>
            <button
              onClick={handleRetrain}
              className="px-4 py-2 bg-[#005bc4] text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-[#004fad] transition-all flex items-center gap-2 shadow-sm"
            >
              <span className="material-symbols-outlined text-sm">model_training</span>
              Retrain
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-12 gap-6 items-start">

          {/* ── Left: Process Stream (7 cols) ── */}
          <div className="col-span-12 lg:col-span-7 space-y-6">

            {/* Filter bar + controls */}
            <div className="flex justify-between items-center px-1">
              <h3 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#2c3437]">Process Stream</h3>
              <div className="flex items-center bg-[#f0f4f7] p-1 rounded-xl gap-1">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                      filter === f
                        ? 'bg-white text-[#005bc4] shadow-sm'
                        : 'text-[#596064] hover:bg-[#e3e9ed]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Loading / Error states */}
            {loading && (
              <div className="flex items-center justify-center h-48 text-[#acb3b7]">
                <span className="material-symbols-outlined animate-spin text-3xl">progress_activity</span>
              </div>
            )}
            {error && (
              <div className="bg-[#a83836]/10 border border-[#a83836]/20 rounded-xl p-6 text-[#a83836] text-sm font-medium">
                <span className="material-symbols-outlined align-middle mr-2 text-sm">error</span>
                {error} — Check your Supabase credentials in <code>.env</code>
              </div>
            )}

            {/* Stream Cards */}
            {!loading && !error && (
              <div className="space-y-4">
                {filtered.length === 0 && (
                  <div className="bg-white rounded-xl p-8 text-center text-[#acb3b7] text-sm">
                    No emails yet — waiting for n8n to push classifications…
                  </div>
                )}
                {filtered.map((email) => {
                  const lbl = getLabel(email.label);
                  const ls = labelStyle[lbl] || 'bg-[#747c80]/10 text-[#747c80]';
                  const cc = confColor[lbl] || 'text-[#747c80]';
                  const ic = iconColor[lbl] || 'text-[#747c80]';
                  const confPct = Math.round((email.confidence || 0) * 100);

                  return (
                    <div
                      key={email.id}
                      className="bg-white p-6 rounded-xl border border-transparent hover:border-[#005bc4]/10 transition-all flex flex-col gap-4 shadow-sm"
                    >
                      {/* Card header */}
                      <div className="flex justify-between items-start gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-lg bg-[#f0f4f7] flex items-center justify-center flex-shrink-0">
                            <span className={`material-symbols-outlined ${ic}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                              {lbl === 'spam' ? 'report' : lbl === 'primary' ? 'mark_email_read' : lbl === 'promotions' ? 'local_offer' : 'group'}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <div className="text-[10px] font-bold text-[#747c80] uppercase tracking-widest">
                              Source ID: #{String(email.id).slice(-6).toUpperCase()}
                            </div>
                            <div className="font-['Plus_Jakarta_Sans'] font-bold text-[#2c3437] truncate">
                              {email.subject || '(no subject)'}
                            </div>
                          </div>
                        </div>

                        {/* Label + confidence badge */}
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full ${ls}`}>
                            {email.label || 'unknown'}
                          </span>
                          <div className="flex items-center gap-1 px-3 py-1 bg-[#f0f4f7] text-[10px] font-bold rounded-full">
                            <span className={cc}>{confPct}%</span> Conf.
                          </div>
                        </div>
                      </div>

                      {/* Confidence bar */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-1 bg-[#eaeff2] rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              lbl === 'spam' ? 'bg-[#a83836]' : lbl === 'promotions' ? 'bg-[#9e4400]' : 'bg-[#005bc4]'
                            }`}
                            style={{ width: `${confPct}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-bold text-[#acb3b7] w-8 text-right">{confPct}%</span>
                      </div>

                      {/* Body preview */}
                      {email.content && (
                        <p className="text-sm text-[#596064] leading-relaxed line-clamp-2">
                          {email.content}
                        </p>
                      )}

                      {/* Footer */}
                      <div className="flex justify-between items-center pt-1">
                        <span className="text-[10px] text-[#747c80] uppercase tracking-widest">
                          {formatTime(email.created_at)}
                        </span>

                        {/* Manual label override */}
                        <div className="flex items-center gap-2">
                          <select
                            disabled={overrideId === email.id}
                            defaultValue=""
                            onChange={(e) => {
                              if (e.target.value) handleLabelOverride(email.id, e.target.value);
                            }}
                            className="text-[10px] bg-[#f0f4f7] border-none rounded-lg px-2 py-1 text-[#596064] font-bold uppercase tracking-wider cursor-pointer focus:outline-none hover:bg-[#e3e9ed] transition-colors"
                          >
                            <option value="" disabled>Override Label</option>
                            <option value="primary">Primary</option>
                            <option value="promotions">Promotions</option>
                            <option value="social">Social</option>
                            <option value="spam">Spam</option>
                          </select>
                          {overrideId === email.id && (
                            <span className="material-symbols-outlined animate-spin text-sm text-[#005bc4]">progress_activity</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ── Right: Engine Analytics (5 cols) ── */}
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <h3 className="font-['Plus_Jakarta_Sans'] text-lg font-bold px-2 text-[#2c3437]">Engine Analytics</h3>

            {/* Main analytics card */}
            <div className="bg-[#f0f4f7] p-8 rounded-xl space-y-8 relative overflow-hidden">
              {/* Grid texture */}
              <div className="absolute inset-0 opacity-10 pointer-events-none text-[#575f75]">
                <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <defs>
                    <pattern id="grid-analytics" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#grid-analytics)" />
                </svg>
              </div>

              <div className="relative">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold text-[#596064] uppercase tracking-widest">Total Classified</span>
                    <span className="text-3xl font-black font-['Plus_Jakarta_Sans'] text-[#005bc4]">
                      {emails.length.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-bold text-[#596064] uppercase tracking-widest">Avg Confidence</span>
                    <span className="text-3xl font-black font-['Plus_Jakarta_Sans'] text-[#2c3437]">
                      {emails.length
                        ? `${Math.round(emails.reduce((s, e) => s + (e.confidence || 0), 0) / emails.length * 100)}%`
                        : '—'}
                    </span>
                  </div>
                </div>

                {/* Label distribution bars */}
                <div className="space-y-4">
                  {[
                    { key: 'primary', label: 'Primary', color: 'bg-[#005bc4]', textColor: 'text-[#005bc4]' },
                    { key: 'promotions', label: 'Promotions', color: 'bg-[#9e4400]', textColor: 'text-[#9e4400]' },
                    { key: 'spam', label: 'Spam', color: 'bg-[#a83836]', textColor: 'text-[#a83836]' },
                    { key: 'social', label: 'Social', color: 'bg-[#575f75]', textColor: 'text-[#575f75]' },
                  ].map(({ key, label, color, textColor }) => {
                    const count = analytics[key] || 0;
                    const pct = Math.round((count / total) * 100);
                    return (
                      <div key={key} className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span className={`text-[10px] font-bold uppercase tracking-wide ${textColor}`}>{label}</span>
                          <span className="text-[10px] font-bold text-[#747c80]">{count} <span className="opacity-60">({pct}%)</span></span>
                        </div>
                        <div className="w-full h-2 bg-white rounded-full overflow-hidden">
                          <div
                            className={`${color} h-full rounded-full transition-all duration-700`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Live stat grid */}
              <div className="grid grid-cols-2 gap-4 relative">
                {[
                  { label: 'Spam Flagged', value: analytics.spam, color: 'text-[#a83836]' },
                  { label: 'Pending Review', value: 0, color: 'text-[#9e4400]' },
                  { label: 'Primary', value: analytics.primary, color: 'text-[#005bc4]' },
                  { label: 'Promotions', value: analytics.promotions, color: 'text-[#9e4400]' },
                ].map((s) => (
                  <div key={s.label} className="bg-white rounded-lg p-4">
                    <p className="text-[10px] font-bold text-[#acb3b7] uppercase tracking-wider">{s.label}</p>
                    <p className={`text-xl font-black font-['Plus_Jakarta_Sans'] mt-1 ${s.color}`}>{s.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Connection status card */}
            <div className="bg-white rounded-xl p-6 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-[#005bc4]/10 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[#005bc4]">hub</span>
              </div>
              <div>
                <p className="text-xs font-bold text-[#2c3437] mb-1">WebSocket Connected</p>
                <p className="text-[11px] text-[#596064] leading-relaxed">
                  Listening for <code className="bg-[#f0f4f7] px-1 py-0.5 rounded text-[#005bc4]">INSERT</code> events on{' '}
                  <code className="bg-[#f0f4f7] px-1 py-0.5 rounded text-[#005bc4]">predict_logs</code>.
                  UI updates instantly when n8n pushes a new classification — no polling.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
