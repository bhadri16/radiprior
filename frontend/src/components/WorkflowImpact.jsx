import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, AlertCircle, Sparkles, CheckCircle2, TrendingDown, ArrowRight } from 'lucide-react';

export default function WorkflowImpact() {
  const beforeQueue = [
    { id: 'RAD-2026-08152', finding: 'No urgent finding', time: '2 min', type: 'routine' },
    { id: 'RAD-2026-08149', finding: 'Atelectasis suspected', time: '5 min', type: 'routine' },
    { id: 'RAD-2026-08142', finding: 'Pneumothorax suspected', time: '23 min', type: 'urgent', highlight: true },
    { id: 'RAD-2026-08146', finding: 'Pneumonia suspected', time: '8 min', type: 'routine' },
    { id: 'RAD-2026-08153', finding: 'No urgent finding', time: '11 min', type: 'routine' },
  ];

  const afterQueue = [
    { id: 'RAD-2026-08142', finding: 'Pneumothorax suspected', time: '3 min', type: 'urgent', highlight: true },
    { id: 'RAD-2026-08152', finding: 'No urgent finding', time: '5 min', type: 'routine' },
    { id: 'RAD-2026-08149', finding: 'Atelectasis suspected', time: '8 min', type: 'routine' },
    { id: 'RAD-2026-08146', finding: 'Pneumonia suspected', time: '10 min', type: 'routine' },
    { id: 'RAD-2026-08153', finding: 'No urgent finding', time: '12 min', type: 'routine' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 font-mono"
    >
      
      {/* Header */}
      <div className="bg-[#0a0a0a] rounded-xl border border-slate-800 p-6 shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#101010] border border-slate-800 text-cyan-400 text-xs mb-2">
              <Zap className="w-3.5 h-3.5" />
              <span>Simulated Workflow Impact Analysis</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-widest">WORKFLOW IMPACT <span className="text-slate-500">//</span> FROM QUEUE TO PRIORITY</h2>
            <p className="text-xs text-slate-400 font-sans mt-1 max-w-xl">
              In a standard first-in-first-out (FIFO) queue, life-threatening findings remain delayed behind routine studies. RADIPRIOR surfaces urgent cases immediately.
            </p>
          </div>

          <div className="p-4 rounded bg-[#050505] border border-cyan-900/60 text-center flex flex-col items-center">
            <span className="text-[10px] text-slate-400 uppercase">Simulated Time-to-Priority</span>
            <div className="text-3xl font-extrabold text-cyan-400 font-mono my-1">
              87% Faster
            </div>
            <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
              <TrendingDown className="w-3.5 h-3.5" /> 23 min → 3 min wait time
            </span>
          </div>
        </div>
      </div>

      {/* Side-by-side Queues */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* BEFORE AI */}
        <div className="bg-[#0a0a0a] rounded-xl border border-slate-800 p-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-900">
            <div>
              <span className="text-[10px] text-slate-500 uppercase">TRADITIONAL WORKFLOW</span>
              <h3 className="text-sm font-bold text-slate-200">BEFORE AI (First-In, First-Out)</h3>
            </div>
            <span className="px-2 py-0.5 rounded bg-[#050505] text-slate-400 text-xs border border-slate-800">
              FIFO Mode
            </span>
          </div>

          <div className="space-y-2.5">
            {beforeQueue.map((item, idx) => (
              <div 
                key={item.id}
                className={`p-3 rounded border flex items-center justify-between text-xs transition-all ${
                  item.highlight 
                    ? 'bg-red-950/40 border-red-800/80 text-red-300' 
                    : 'bg-[#050505] border-slate-900 text-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded bg-slate-900 text-slate-500 flex items-center justify-center text-[10px] font-bold">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      {item.id}
                      {item.highlight && (
                        <span className="px-1.5 py-0.2 rounded bg-red-900 text-red-300 text-[9px] uppercase font-bold">
                          Urgent Finding Buried!
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500 font-sans">{item.finding}</div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-slate-500 text-[10px]">Wait Time:</span>
                  <div className={`font-bold ${item.highlight ? 'text-red-400 text-sm' : 'text-slate-300'}`}>
                    {item.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-2.5 rounded bg-red-950/30 border border-red-900/60 text-red-400 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>Critical pneumothorax case waits 23 minutes before initial radiologist review.</span>
          </div>
        </div>

        {/* AFTER AI */}
        <div className="bg-[#0a0a0a] rounded-xl border border-cyan-900/40 p-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-cyan-900/40">
            <div>
              <span className="text-[10px] text-cyan-400 uppercase">RADIPRIOR WORKFLOW</span>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                AFTER AI (Prioritized Queue)
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </h3>
            </div>
            <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 text-xs border border-cyan-800">
              AI Triage Active
            </span>
          </div>

          <div className="space-y-2.5">
            {afterQueue.map((item, idx) => (
              <div 
                key={item.id}
                className={`p-3 rounded border flex items-center justify-between text-xs transition-all ${
                  item.highlight 
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                    : 'bg-[#050505] border-slate-900 text-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold ${
                    item.highlight ? 'bg-emerald-500 text-black' : 'bg-slate-900 text-slate-500'
                  }`}>
                    {idx + 1}
                  </span>
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      {item.id}
                      {item.highlight && (
                        <span className="px-1.5 py-0.2 rounded bg-emerald-900 text-emerald-300 text-[9px] uppercase font-bold">
                          ⚡ Priority Surfaced First!
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500 font-sans">{item.finding}</div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-slate-500 text-[10px]">Wait Time:</span>
                  <div className={`font-bold ${item.highlight ? 'text-emerald-400 text-sm' : 'text-slate-300'}`}>
                    {item.time}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-2.5 rounded bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Critical pneumothorax case is reviewed in just 3 minutes (87% time reduction).</span>
          </div>
        </div>

      </div>

      <div className="p-3 rounded bg-[#050505] border border-slate-800 text-[11px] text-slate-500 text-center font-mono">
        "Prototype workflow simulation — not a clinical outcome."
      </div>

    </motion.div>
  );
}
