import React from 'react';
import { motion } from 'framer-motion';
import { Layers, AlertTriangle, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function ArchitectureSolution() {
  const steps = [
    { title: 'Imaging Ingestion', desc: 'FastAPI multipart radiograph receiver' },
    { title: 'Spatial Preprocessing', desc: 'Resize 224x224 & normalization tensor' },
    { title: 'PyTorch Model', desc: 'ResNet18 CNN backbone inference' },
    { title: 'Grad-CAM Synthesis', desc: 'Thermal activation map overlay generator' },
    { title: 'Urgency Engine', desc: '70% AI + 20% Severity + 10% Wait vector' },
    { title: 'Priority Queue', desc: 'Auto-sorted HIGH/MEDIUM/LOW worklist' },
    { title: 'Intelligence HUD', desc: 'Tactical explainability & side-by-side viewer' },
    { title: 'Worklist Sync', desc: 'Real-time SQLite database synchronization' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 font-mono"
    >
      
      {/* System Flowchart */}
      <div className="bg-[#0a0a0a] rounded-xl border border-slate-800 p-6 shadow-xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-900 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#101010] border border-slate-800 text-cyan-400 text-xs mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span>System Architecture</span>
            </div>
            <h2 className="text-xl font-extrabold text-white tracking-widest">RADIPRIOR // TECHNICAL PIPELINE</h2>
          </div>
          <span className="text-xs text-slate-500">End-to-End Execution Flow</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-[#050505] p-3.5 rounded border border-slate-900 hover:border-cyan-500/50 transition-all flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-cyan-400 font-bold mb-1">STEP 0{idx + 1}</div>
                <div className="font-bold text-white mb-1">{step.title}</div>
                <div className="text-[10px] text-slate-500 font-sans">{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Problem, Solution, Impact, Limitations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
        
        <div className="space-y-6">
          <div className="bg-[#0a0a0a] rounded-xl border border-red-900/40 p-6 shadow-xl space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-mono font-bold text-xs uppercase">
              <AlertTriangle className="w-4 h-4" />
              CORE CLINICAL PROBLEM
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Radiology departments process massive imaging volumes daily. In standard sequential FIFO queues, life-threatening critical findings (e.g. pneumothorax, pulmonary edema) risk remaining buried behind routine studies, causing crucial intervention delays.
            </p>
          </div>

          <div className="bg-[#0a0a0a] rounded-xl border border-cyan-900/40 p-6 shadow-xl space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-mono font-bold text-xs uppercase">
              <Sparkles className="w-4 h-4" />
              OUR SOLUTION
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              RADIPRIOR introduces an automated AI triage layer that analyzes incoming chest radiographs, detects clinical findings, calculates multi-factor urgency scores, and re-orders the worklist so critical cases rise to the top for immediate review.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#0a0a0a] rounded-xl border border-emerald-900/40 p-6 shadow-xl space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs uppercase">
              <CheckCircle2 className="w-4 h-4" />
              KEY SYSTEM IMPACT
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span><strong>Rapid Identification:</strong> Surfaces critical pneumothorax cases in 3 minutes.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span><strong>Explainable AI Assistance:</strong> Grad-CAM heatmaps highlight model activation focus.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span><strong>Reduced Queue Sorting:</strong> Transparent scoring vector eliminates manual sorting.</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#0a0a0a] rounded-xl border border-amber-900/40 p-6 shadow-xl space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-xs uppercase">
              <ShieldAlert className="w-4 h-4" />
              LIMITATIONS & CLINICAL SAFETY
            </div>
            <ul className="space-y-1 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>Hackathon prototype evaluated on public datasets and synthetic test data.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>Not clinically validated for diagnostic decision-making. Requires radiologist oversight.</span>
              </li>
            </ul>
          </div>
        </div>

      </div>

    </motion.div>
  );
}
