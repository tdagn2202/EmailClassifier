import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { supabase } from '../lib/supabaseClient';

function getLabel(raw) {
  let lbl = (raw || 'unknown').toLowerCase();
  if (lbl === 'social_media') return 'social';
  if (lbl === 'promotion') return 'promotions';
  return lbl;
}

const labelStyle = {
  primary: 'bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/20',
  promotions: 'bg-[#9e4400]/10 text-[#9e4400] border border-[#9e4400]/20',
  spam: 'bg-[#a83836]/10 text-[#a83836] border border-[#a83836]/20',
  social: 'bg-[#747c80]/10 text-[#747c80] border border-[#747c80]/20',
  queued: 'bg-transparent text-[#acb3b7] border border-[#acb3b7]/20 border-dashed',
  processing: 'bg-[#f97316]/10 text-[#f97316] border border-[#f97316]/20 animate-pulse',
};

const barColor = {
  primary: 'bg-[#2563EB]',
  promotions: 'bg-[#9e4400]',
  spam: 'bg-[#a83836]',
  social: 'bg-[#747c80]',
  queued: 'bg-transparent',
  processing: 'bg-[#f97316]',
};

const cardStyle = {
  primary: 'bg-[#2563EB]/10 border-[#2563EB]/30 text-[#2563EB]',
  promotions: 'bg-[#9e4400]/10 border-[#9e4400]/30 text-[#9e4400]',
  spam: 'bg-[#a83836]/10 border-[#a83836]/30 text-[#a83836]',
  social: 'bg-[#747c80]/10 border-[#747c80]/30 text-[#747c80]',
};

const iconMap = {
  primary: 'inbox',
  promotions: 'sell',
  spam: 'report',
  social: 'group'
};

const SOURCE_ICONS = ['GMAIL', 'OUTLOOK', 'IMAP'];

export default function PipelineMonitor({ onNavigate }) {
  const [streamEntries, setStreamEntries] = useState([]);
  const [activeEmail, setActiveEmail] = useState(null);
  const [socketStatus, setSocketStatus] = useState('disconnected');
  const [pipelineStatus, setPipelineStatus] = useState('active');

  // Helper inside effect to normalize data
  const normalizeData = (data) => {
    let result = { ...data };
    // un-nest potential structures from n8n 
    const sourceData = result.data || result.result || result.prediction || result.output || result;

    if (sourceData.label) result.label = sourceData.label;
    if (sourceData.predicted_label) result.predicted_label = sourceData.predicted_label;
    if (sourceData.prediction) result.predicted_label = sourceData.prediction;

    // Check if the user stuffed the prediction into process_label
    if (sourceData.process_label && sourceData.process_label !== "Đã được phân loại bởi model") {
      result.predicted_label = sourceData.process_label;
    }

    if (sourceData.confidence !== undefined) result.confidence = sourceData.confidence;
    if (sourceData.conf !== undefined) result.conf = sourceData.conf;

    console.log(result);

    // Extract email metadata
    result.subject = sourceData.subject || sourceData.Subject || result.subject || result.Subject;
    result.from = sourceData.from || sourceData.From || sourceData.from_email || sourceData.sender || result.from || result.From;
    result.body = sourceData.body || sourceData.Body || sourceData.text || sourceData.snippet || result.body || result.Body;

    // normalize keys
    if (result.label && !result.predicted_label) result.predicted_label = result.label;
    if (result.confidence !== undefined && result.conf === undefined) result.conf = result.confidence;

    return result;
  };

  // ─── Socket.IO Real-time Webhooks ──────────────────────────────────
  useEffect(() => {
    const socket = io('http://localhost:3000');

    socket.on('connect', () => setSocketStatus('connected'));
    socket.on('disconnect', () => setSocketStatus('disconnected'));

    socket.on('workflow-update', (rawData) => {
      if (!rawData || typeof rawData !== 'object') return;

      const payload = normalizeData(rawData);
      let eventType = payload.process || payload.status || payload.step;

      if (eventType === 'mail_received' || eventType === 'subject_extracted' || eventType === 'subject_extraced') {
        // Init a new active email session
        setActiveEmail(prev => {
          // If we already have a session, just update its metadata without overriding existing predictions
          if (prev && prev.status !== 'completed') {
            return { ...prev, subject: payload.subject, from: payload.from, body: payload.body };
          }
          return {
            email_id: payload.email_id || Math.random().toString(),
            subject: payload.subject,
            from: payload.from,
            body: payload.body,
            status: 'processing'
          };
        });
      } else if (eventType === 'model_predicted' || eventType === 'db_stored') {
        // Update the existing session if we have it
        setActiveEmail(prev => {
          if (!prev) {
            // If we missed mail_received, initialize it from available data
            return {
              email_id: payload.email_id || Math.random().toString(),
              subject: payload.subject || 'Unknown Subject',
              from: payload.from || 'Unknown Sender',
              body: payload.body || '',
              predicted_label: payload.predicted_label,
              conf: payload.conf,
              status: 'completed'
            };
          }
          return {
            ...prev,
            predicted_label: payload.predicted_label || prev.predicted_label,
            conf: payload.conf !== undefined ? payload.conf : prev.conf,
            status: 'completed'
          };
        });
      }
    });

    return () => socket.disconnect();
  }, []);

  // ─── Initial Data Fetch ──────────────────────────────────────────────
  useEffect(() => {
    const fetchRecent = async () => {
      const { data, error } = await supabase
        .from('predict_logs')
        .select('id, subject, from_email, label, confidence, created_at')
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) {
        console.error('[PipelineMonitor] Fetch error:', error);
      } else {
        setStreamEntries(data || []);
      }
    };
    fetchRecent();
  }, []);

  // ─── Supabase Realtime Listener ──────────────────────────────────────
  useEffect(() => {
    const channel = supabase
      .channel('pipeline_monitor_realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'predict_logs' },
        (payload) => {
          setStreamEntries((prev) => [payload.new, ...prev].slice(0, 10));

          // Auto-mark active prediction completed if matched via webhook logic missed it
          setActiveEmail(prev => {
            if (prev && prev.subject === payload.new.subject) {
              return {
                ...prev,
                predicted_label: payload.new.label,
                conf: payload.new.confidence,
                status: 'completed'
              };
            }
            return prev;
          });
        }
      )
      .subscribe((status) => {
        if (status === 'CHANNEL_ERROR') setPipelineStatus('degraded');
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="flex-1 overflow-y-auto p-10 space-y-10 max-w-6xl mx-auto w-full no-scrollbar">

      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div>
            <h3 className="text-2xl font-extrabold font-['Plus_Jakarta_Sans'] tracking-tight text-[#2c3437]">
              Real-Time Mail Processing
            </h3>
            <p className="text-xs uppercase tracking-widest text-[#596064] mt-1">Live WebSocket feed from n8n & Database</p>
          </div>
          <button
            onClick={async () => {
              try {
                await fetch('http://localhost:5678/webhook/trigger-workflow');
              } catch (e) {
                console.error('Trigger request failed', e);
              }
            }}
            className="px-4 py-1.5 bg-[#2563eb]/10 hover:bg-[#2563eb]/20 text-[#2563eb] border border-[#2563eb]/20 rounded-full font-bold text-[10px] uppercase tracking-widest transition-all focus:outline-none flex items-center gap-1.5 shadow-sm"
            title="Manually trigger workflow via webhook"
          >
            <span className="material-symbols-outlined text-sm">bolt</span>
            Trigger
          </button>
        </div>
        <div className="flex gap-2">
          <span className={`px-3 py-1 text-[10px] font-bold rounded-full border ${pipelineStatus === 'active'
            ? 'bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20'
            : 'bg-[#9e4400]/10 text-[#9e4400] border-[#9e4400]/20'
            }`}>
            {pipelineStatus === 'active' ? 'DB LIVE' : 'DB UNAVAILABLE'}
          </span>
          <span className={`px-3 py-1 text-[10px] font-bold flex items-center gap-1.5 rounded-full border ${socketStatus === 'connected'
            ? 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20'
            : 'bg-[#f43f5e]/10 text-[#f43f5e] border-[#f43f5e]/20'
            }`}>
            {socketStatus === 'connected' && <span className="w-1.5 h-1.5 bg-[#10b981] rounded-full animate-pulse" />}
            {socketStatus === 'connected' ? 'SOCKET ON' : 'SOCKET OFF'}
          </span>
        </div>
      </div>

      {/* Live Processing Card */}
      {activeEmail ? (
        <section className="space-y-4 mb-10 animate-in slide-in-from-top-4 fade-in duration-500">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-4">
              <h4 className="text-sm font-bold font-['Plus_Jakarta_Sans'] uppercase tracking-widest text-[#596064]">
                Live Pipeline Event
              </h4>
              {activeEmail.status === 'processing' ? (
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#f97316]">
                  <span className="w-1.5 h-1.5 bg-[#f97316] rounded-full animate-ping" />
                  EXTRACTING & MODELING APP...
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#10b981]">
                  <span className="material-symbols-outlined text-[14px]">done_all</span>
                  COMPLETED
                </span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-[#acb3b7]/20 p-8 flex flex-col md:flex-row items-stretch gap-8 relative group">
            {/* Close active card */}
            <button
              onClick={() => setActiveEmail(null)}
              className="absolute top-4 right-4 z-20 text-[#acb3b7] hover:text-[#2c3437] transition-colors p-1"
              title="Dismiss"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>

            {/* Left: Email Details */}
            <div className="flex-1 space-y-6 flex flex-col justify-center">
              <div>
                <p className="text-[10px] font-bold text-[#596064] uppercase tracking-wider mb-2">Sender</p>
                <p className="text-sm text-[#2c3437] font-medium bg-[#f0f4f7] px-4 py-2 rounded-lg inline-block">
                  {activeEmail.from || '(No sender metadata)'}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-[#596064] uppercase tracking-wider mb-2">Subject</p>
                <p
                  className="text-xl text-[#2c3437] font-extrabold font-['Plus_Jakarta_Sans']"
                  dangerouslySetInnerHTML={{ __html: activeEmail.subject || '(No subject content)' }}
                />
              </div>
              <div>
                <p className="text-[10px] font-bold text-[#596064] uppercase tracking-wider mb-2">Body Extracted View</p>
                <div className="bg-white border border-[#acb3b7]/20 px-5 py-4 rounded-xl max-h-48 overflow-y-auto text-sm text-[#596064] leading-relaxed shadow-inner">
                  <span dangerouslySetInnerHTML={{ __html: activeEmail.body || 'No textual body content extracted.' }}></span>
                </div>
              </div>
            </div>

            {/* Right: AI Prediction Box */}
            <div className={`w-full md:w-80 rounded-2xl p-8 border-2 flex flex-col items-center justify-center text-center self-stretch transition-colors duration-500 shadow-sm ${activeEmail.predicted_label
              ? (cardStyle[getLabel(activeEmail.predicted_label)] || 'bg-[#f0f4f7] border-[#acb3b7]/20 text-[#2c3437]')
              : 'bg-white border-[#f97316]/20 shadow-[#f97316]/5'
              }`}>
              <p className={`text-[10px] font-bold uppercase tracking-widest mb-6 ${activeEmail.predicted_label ? 'opacity-80' : 'text-[#f97316]'}`}>
                Prediction Output
              </p>
              {activeEmail.predicted_label ? (
                <div className="animate-in zoom-in duration-300 w-full flex flex-col items-center">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-md mb-5 border border-black/5">
                    <span className="material-symbols-outlined text-4xl opacity-80 animate-in slide-in-from-bottom-2 fade-in">
                      {iconMap[getLabel(activeEmail.predicted_label)] || 'label'}
                    </span>
                  </div>
                  <span className="px-6 py-2.5 text-xl font-extrabold rounded-full uppercase tracking-widest bg-white shadow-sm border border-black/5">
                    {activeEmail.predicted_label}
                  </span>
                  {activeEmail.conf !== undefined && activeEmail.conf !== null && (
                    <div className="mt-8 w-full px-4">
                      <div className="flex justify-between items-center text-xs font-bold mb-2.5 opacity-80">
                        <span className="flex items-center gap-1.5 uppercase tracking-wider">
                          <span className="material-symbols-outlined text-[16px]">stacked_line_chart</span>
                          Confidence
                        </span>
                        <span>{Math.round(activeEmail.conf * 100)}%</span>
                      </div>
                      <div className="w-full h-2 bg-black/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${barColor[getLabel(activeEmail.predicted_label)] || 'bg-current'}`}
                          style={{ width: `${Math.round(activeEmail.conf * 100)}%`, transition: 'width 1s ease-out' }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-5 text-[#f97316] h-full transition-opacity">
                  <span className="material-symbols-outlined animate-spin text-5xl opacity-80">data_usage</span>
                  <p className="text-xs font-bold uppercase tracking-widest mt-2 opacity-80">Predicting...</p>
                  <p className="text-[10px] max-w-[200px] text-center opacity-60">Awaiting ML node response from BERT pipeline</p>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : (
        <section className="mb-10 p-12 bg-white/50 border border-dashed border-[#acb3b7]/30 rounded-2xl flex flex-col items-center justify-center text-center text-[#acb3b7] gap-3">
          <span className="material-symbols-outlined text-4xl opacity-50">quick_reference_all</span>
          <p className="text-sm font-medium">Waiting for new mails to process in Real-time...</p>
        </section>
      )}

      {/* History Feed */}

    </div>
  );
}
