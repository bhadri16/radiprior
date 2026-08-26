import React, { useState, useEffect } from 'react';
import { Activity, Cpu, RefreshCw, UploadCloud, Play, BarChart3, Clock, Layers, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header({ activeTab, setActiveTab, onOpenAnalyze, onLoadDemo, onExecuteTriage, isTriaging, isDemoLoading }) {
  const [timeStr, setTimeStr] = useState('');
  const [dateStr, setDateStr] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setDateStr(now.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).toUpperCase());
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.header 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-md border-b border-slate-900 px-4 lg:px-8 py-3"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand & Subtitle */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0a0a0a] border border-cyan-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(0,242,254,0.15)]">
              <Activity className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-extrabold text-base tracking-widest text-white">RADIPRIOR</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#101010] text-cyan-400 border border-cyan-900/60">
                  // INTELLIGENCE COMMAND
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">AI-Powered Imaging Triage & Worklist Prioritization</p>
            </div>
          </div>

          {/* Tactical Live Clock for Mobile */}
          <div className="flex md:hidden flex-col text-right font-mono text-[10px]">
            <span className="text-emerald-400 font-bold">● OPERATIONAL</span>
            <span className="text-slate-400">{timeStr}</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-[#0a0a0a] p-1 rounded-lg border border-slate-800/80 w-full md:w-auto overflow-x-auto">
          <button
            onClick={() => setActiveTab('worklist')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-mono font-semibold transition-all whitespace-nowrap ${
              activeTab === 'worklist' 
                ? 'bg-[#151515] text-cyan-400 border border-cyan-500/40 shadow-sm' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            Prioritized Worklist
          </button>
          
          <button
            onClick={() => setActiveTab('workflow')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-mono font-semibold transition-all whitespace-nowrap ${
              activeTab === 'workflow' 
                ? 'bg-[#151515] text-cyan-400 border border-cyan-500/40 shadow-sm' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Workflow Impact
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-mono font-semibold transition-all whitespace-nowrap ${
              activeTab === 'analytics' 
                ? 'bg-[#151515] text-cyan-400 border border-cyan-500/40 shadow-sm' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Analytics
          </button>

          <button
            onClick={() => setActiveTab('architecture')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded text-xs font-mono font-semibold transition-all whitespace-nowrap ${
              activeTab === 'architecture' 
                ? 'bg-[#151515] text-cyan-400 border border-cyan-500/40 shadow-sm' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Architecture
          </button>
        </nav>

        {/* Live Clock & Tactical Action Controls */}
        <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
          
          {/* Tactical Clock Desktop */}
          <div className="hidden lg:flex flex-col text-right font-mono text-[10px] pr-2 border-r border-slate-800">
            <span className="text-emerald-400 font-bold flex items-center gap-1.5 justify-end">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 radar-dot"></span>
              SYSTEM OPERATIONAL
            </span>
            <span className="text-slate-300 font-medium">{timeStr} • {dateStr}</span>
          </div>

          <button
            onClick={onLoadDemo}
            disabled={isDemoLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0a0a0a] hover:bg-[#151515] text-slate-300 border border-slate-800 text-xs font-mono transition-all active:scale-95 disabled:opacity-50"
            title="Load 30 clinical demo studies"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isDemoLoading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Load 30 Demo Studies</span>
          </button>

          {/* Signature "Toji Moment" Triage Trigger */}
          <button
            onClick={onExecuteTriage}
            disabled={isTriaging}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-700 text-cyan-300 font-mono font-bold text-xs shadow-[0_0_15px_rgba(0,242,254,0.2)] transition-all active:scale-95 disabled:opacity-50"
            title="Execute parallel AI inference & reorder worklist queue"
          >
            <Zap className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
            <span>EXECUTE AI TRIAGE</span>
          </button>

          <button
            onClick={onOpenAnalyze}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-mono font-bold text-xs transition-all shadow-md active:scale-95"
          >
            <UploadCloud className="w-4 h-4 text-slate-950" />
            <span>Analyze Study</span>
          </button>
        </div>

      </div>
    </motion.header>
  );
}
