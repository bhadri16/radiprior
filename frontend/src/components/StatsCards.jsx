import React, { useEffect, useState } from 'react';
import { Files, AlertCircle, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { motion, useSpring, useTransform } from 'framer-motion';

function AnimatedCounter({ value, duration = 1 }) {
  const spring = useSpring(0, { bounce: 0, duration: duration * 1000 });
  const display = useTransform(spring, (latest) => Math.round(latest));
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    spring.set(value);
    const unsubscribe = display.on('change', (v) => setCurrent(v));
    return () => unsubscribe();
  }, [value, spring, display]);

  return <span>{current}</span>;
}

export default function StatsCards({ stats }) {
  const data = stats || {
    total_studies: 128,
    high_priority: 7,
    medium_priority: 18,
    low_priority: 103,
    avg_queue_time_min: 14.2
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6"
    >
      
      {/* Total Studies */}
      <div className="bg-[#0a0a0a] rounded-lg border border-slate-800 p-4 relative overflow-hidden group hover:border-slate-700 transition-all">
        <div className="flex items-center justify-between text-slate-400 mb-2 font-mono text-[11px]">
          <span>TOTAL STUDIES</span>
          <Files className="w-3.5 h-3.5 text-slate-400" />
        </div>
        <div className="text-2xl md:text-3xl font-extrabold text-white font-mono">
          <AnimatedCounter value={data.total_studies} />
        </div>
        <div className="mt-1 text-[10px] text-slate-500 font-mono">Active Department Queue</div>
      </div>

      {/* High Priority */}
      <div className="bg-[#0a0a0a] rounded-lg border border-red-900/50 p-4 relative overflow-hidden group hover:border-red-600/60 transition-all bg-gradient-to-br from-red-950/20 to-transparent">
        <div className="flex items-center justify-between text-red-400 mb-2 font-mono text-[11px]">
          <span className="flex items-center gap-1.5 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
            HIGH PRIORITY
          </span>
          <AlertCircle className="w-3.5 h-3.5 text-red-400" />
        </div>
        <div className="text-2xl md:text-3xl font-extrabold text-red-500 font-mono">
          <AnimatedCounter value={data.high_priority} />
        </div>
        <div className="mt-1 text-[10px] text-red-400/80 font-mono font-medium">Urgency Score 80–100</div>
      </div>

      {/* Medium Priority */}
      <div className="bg-[#0a0a0a] rounded-lg border border-amber-900/50 p-4 relative overflow-hidden group hover:border-amber-600/60 transition-all bg-gradient-to-br from-amber-950/20 to-transparent">
        <div className="flex items-center justify-between text-amber-400 mb-2 font-mono text-[11px]">
          <span className="font-bold">MEDIUM PRIORITY</span>
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
        </div>
        <div className="text-2xl md:text-3xl font-extrabold text-amber-400 font-mono">
          <AnimatedCounter value={data.medium_priority} />
        </div>
        <div className="mt-1 text-[10px] text-amber-400/80 font-mono font-medium">Urgency Score 50–79</div>
      </div>

      {/* Low Priority */}
      <div className="bg-[#0a0a0a] rounded-lg border border-emerald-900/50 p-4 relative overflow-hidden group hover:border-emerald-600/60 transition-all bg-gradient-to-br from-emerald-950/20 to-transparent">
        <div className="flex items-center justify-between text-emerald-400 mb-2 font-mono text-[11px]">
          <span className="font-bold">LOW PRIORITY</span>
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
        </div>
        <div className="text-2xl md:text-3xl font-extrabold text-emerald-400 font-mono">
          <AnimatedCounter value={data.low_priority} />
        </div>
        <div className="mt-1 text-[10px] text-emerald-400/80 font-mono font-medium">Urgency Score 0–49</div>
      </div>

      {/* Average Queue Time */}
      <div className="col-span-2 md:col-span-1 bg-[#0a0a0a] rounded-lg border border-slate-800 p-4 relative overflow-hidden group hover:border-slate-700 transition-all">
        <div className="flex items-center justify-between text-cyan-400 mb-2 font-mono text-[11px]">
          <span>AVG WAIT TIME</span>
          <Clock className="w-3.5 h-3.5 text-cyan-400" />
        </div>
        <div className="text-2xl md:text-3xl font-extrabold text-cyan-400 font-mono">
          {data.avg_queue_time_min} <span className="text-xs text-slate-500 font-sans font-normal">min</span>
        </div>
        <div className="mt-1 text-[10px] text-emerald-400 font-mono font-semibold">⚡ 87% Speedup</div>
      </div>

    </motion.div>
  );
}
