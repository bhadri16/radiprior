import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ShieldCheck, Zap } from 'lucide-react';

export default function TojiScanOverlay({ isActive, onComplete }) {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-lg flex flex-col items-center justify-center pointer-events-auto"
        >
          {/* Laser scanning beam */}
          <motion.div
            initial={{ top: '0%' }}
            animate={{ top: '100%' }}
            transition={{ duration: 1.2, ease: 'easeInOut', repeat: 1, repeatType: 'reverse' }}
            className="absolute left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_25px_#00f2fe]"
          />

          <div className="flex flex-col items-center text-center space-y-6 max-w-md px-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="w-16 h-16 rounded-2xl bg-[#0a0a0a] border border-cyan-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(0,242,254,0.25)]"
            >
              <Cpu className="w-8 h-8 text-cyan-400 animate-pulse" />
            </motion.div>

            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-2"
            >
              <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase font-bold flex items-center justify-center gap-2">
                <Zap className="w-3.5 h-3.5" />
                RADIPRIOR // PARALLEL INFERENCE PIPELINE
              </div>

              <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight font-mono">
                ANALYZING 30 CLINICAL STUDIES...
              </h3>

              <p className="text-xs text-slate-400 font-mono">
                Computing multi-factor urgency vectors & re-ordering priority queue
              </p>
            </motion.div>

            {/* Progress line */}
            <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 shadow-[0_0_12px_#00f2fe]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-emerald-950/80 border border-emerald-800/80 text-emerald-400 font-mono text-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>WORKLIST PRIORITY OPTIMIZED</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
