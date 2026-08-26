import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Cpu, ShieldCheck, Zap, Radio, CheckCircle2, Server, Clock } from 'lucide-react';

export default function LiveSystemPanel({ activities }) {
  const defaultActivities = [
    { id: 1, timestamp: '19:28:14', event: 'Priority queue optimization complete', study_id: 'RAD-2026-08142', level: 'HIGH' },
    { id: 2, timestamp: '19:27:58', event: 'High priority pneumothorax suspected', study_id: 'RAD-2026-08142', level: 'HIGH' },
    { id: 3, timestamp: '19:27:32', event: 'PyTorch Grad-CAM heatmap synthesized', study_id: 'RAD-2026-08143', level: 'MEDIUM' },
    { id: 4, timestamp: '19:26:45', event: 'New portable AP chest radiograph ingested', study_id: 'RAD-2026-08144', level: 'INFO' },
    { id: 5, timestamp: '19:25:10', event: 'AI neural engine batch inference active', study_id: 'SYSTEM', level: 'INFO' },
  ];

  const logList = activities && activities.length > 0 ? activities : defaultActivities;

  return (
    <div className="space-y-4">
      
      {/* SYSTEM STATUS CARD */}
      <div className="bg-[#0a0a0a] rounded-xl border border-slate-800/80 p-4 shadow-xl">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs font-bold text-white tracking-wide uppercase">SYSTEM STATUS</span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800 text-emerald-400 font-mono text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 radar-dot"></span>
            ALL OPERATIONAL
          </span>
        </div>

        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between p-2 rounded bg-[#101010] border border-slate-900">
            <span className="text-slate-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              AI ENGINE
            </span>
            <span className="text-emerald-400 font-semibold">ONLINE</span>
          </div>

          <div className="flex items-center justify-between p-2 rounded bg-[#101010] border border-slate-900">
            <span className="text-slate-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              IMAGE PIPELINE
            </span>
            <span className="text-emerald-400 font-semibold">ONLINE</span>
          </div>

          <div className="flex items-center justify-between p-2 rounded bg-[#101010] border border-slate-900">
            <span className="text-slate-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              PRIORITY ENGINE
            </span>
            <span className="text-emerald-400 font-semibold">ONLINE</span>
          </div>

          <div className="flex items-center justify-between p-2 rounded bg-[#101010] border border-slate-900">
            <span className="text-slate-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              EXPLAINABILITY
            </span>
            <span className="text-cyan-400 font-semibold">READY</span>
          </div>

          <div className="flex items-center justify-between p-2 rounded bg-[#101010] border border-slate-900">
            <span className="text-slate-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              WORKLIST SYNC
            </span>
            <span className="text-emerald-400 font-semibold">LIVE</span>
          </div>
        </div>
      </div>

      {/* LIVE ACTIVITY FEED */}
      <div className="bg-[#0a0a0a] rounded-xl border border-slate-800/80 p-4 shadow-xl">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span className="font-mono text-xs font-bold text-white tracking-wide uppercase">LIVE ACTIVITY FEED</span>
          </div>
          <span className="text-[10px] font-mono text-slate-500">REALTIME</span>
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {logList.map((log, idx) => (
              <motion.div
                key={log.id || idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="p-2.5 rounded bg-[#101010] border border-slate-900 hover:border-slate-800 text-[11px] font-mono space-y-1 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-600" />
                    {log.timestamp}
                  </span>
                  {log.level === 'HIGH' && (
                    <span className="px-1.5 py-0.2 rounded bg-red-950 text-red-400 text-[9px] font-bold border border-red-900/60">
                      HIGH RISK
                    </span>
                  )}
                  {log.level === 'MEDIUM' && (
                    <span className="px-1.5 py-0.2 rounded bg-amber-950 text-amber-400 text-[9px] font-bold border border-amber-900/60">
                      MEDIUM
                    </span>
                  )}
                  {log.level === 'INFO' && (
                    <span className="px-1.5 py-0.2 rounded bg-slate-900 text-slate-400 text-[9px]">
                      SYSTEM
                    </span>
                  )}
                </div>

                <div className="text-slate-200 font-medium">{log.event}</div>

                {log.study_id && log.study_id !== 'SYSTEM' && (
                  <div className="text-[10px] text-cyan-400 font-semibold">Ref: {log.study_id}</div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}
