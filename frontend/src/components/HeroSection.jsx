import React from 'react';
import { UploadCloud, Database, Sparkles, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection({ onOpenAnalyze, onLoadDemo }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-xl bg-[#0a0a0a] border border-slate-800 p-6 md:p-8 mb-6 shadow-2xl toji-grid"
    >
      {/* Horizontal Scan line beam overlay */}
      <div className="scan-beam"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#101010] border border-slate-800 text-cyan-400 text-xs font-mono mb-3">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>PCC 2026 Hackathon AI Radiology Solution</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-mono mb-3">
            RADIPRIOR <span className="text-slate-500">//</span> <span className="text-cyan-400">SEE WHAT MATTERS FIRST.</span>
          </h1>

          <p className="text-slate-300 text-xs md:text-sm font-sans leading-relaxed mb-5 max-w-xl">
            Automated AI triage layer analyzing portable AP chest radiographs, synthesizing Grad-CAM thermal attention overlays, and prioritizing high-urgency studies for accelerated clinician review.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenAnalyze}
              className="flex items-center gap-2 px-4 py-2 rounded bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-mono font-bold text-xs shadow-md transition-all active:scale-95"
            >
              <UploadCloud className="w-4 h-4 text-slate-950" />
              <span>Analyze New Study</span>
            </button>

            <button
              onClick={onLoadDemo}
              className="flex items-center gap-2 px-4 py-2 rounded bg-[#101010] hover:bg-[#151515] text-slate-200 border border-slate-800 font-mono text-xs transition-all"
            >
              <Database className="w-4 h-4 text-cyan-400" />
              <span>Load 30 Demo Studies</span>
            </button>
          </div>
        </div>

        {/* Tactical ECG Heartbeat & Impact Card */}
        <div className="w-full md:w-80 bg-[#050505] rounded-lg border border-slate-800/80 p-4 font-mono text-xs">
          <div className="flex items-center justify-between text-slate-400 pb-2 mb-2 border-b border-slate-800">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">SYSTEM TRIAGE METRICS</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>

          {/* SVG Heartbeat line */}
          <div className="h-8 my-2 flex items-center overflow-hidden">
            <svg className="w-full h-6 text-cyan-400" viewBox="0 0 200 40">
              <path 
                d="M0,20 L40,20 L50,5 L60,35 L70,10 L80,25 L90,20 L200,20" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="space-y-1.5 text-[11px]">
            <div className="flex justify-between text-slate-400">
              <span>Parallel Queued Studies:</span>
              <span className="text-white font-bold">30 Active</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>High Urgency Detection:</span>
              <span className="text-red-400 font-bold">3 Cases (10%)</span>
            </div>
            <div className="flex justify-between text-emerald-400 font-bold pt-1 border-t border-slate-900">
              <span>Simulated Queue Speedup:</span>
              <span>87% Reduction</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
