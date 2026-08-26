import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, AlertTriangle, ShieldCheck, Eye, Layers, Clock, Cpu, CheckCircle2 } from 'lucide-react';
import { getAssetUrl } from '../config';

export default function StudyDetailModal({ study, onClose }) {
  const [activeView, setActiveView] = useState('sideBySide');

  if (!study) return null;

  const isHigh = study.priority === 'HIGH';
  const isMed = study.priority === 'MEDIUM';
  const isLow = study.priority === 'LOW';

  const originalImageUrl = getAssetUrl(study.image_url);
  const heatmapImageUrl = getAssetUrl(study.heatmap_url);

  // Calculate circular stroke dasharray for radial ring
  const strokeDashoffset = 251.2 - (251.2 * study.urgency_score) / 100;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/90 backdrop-blur-md overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="bg-[#0a0a0a] border border-slate-800 rounded-xl max-w-4xl w-full p-6 shadow-2xl relative my-8 font-mono"
        >
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded bg-[#101010] text-slate-400 hover:text-white transition-all z-10 border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800/80 mb-5 pr-8">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-extrabold text-white tracking-widest">{study.study_id}</h2>
                <span className="text-xs text-slate-500 font-mono">({study.case_id})</span>
                
                {isHigh && (
                  <span className="px-2.5 py-0.5 rounded bg-red-950 border border-red-800 text-red-400 font-bold text-xs">
                    🔴 HIGH URGENCY ({study.urgency_score}/100)
                  </span>
                )}
                {isMed && (
                  <span className="px-2.5 py-0.5 rounded bg-amber-950 border border-amber-800 text-amber-400 font-bold text-xs">
                    🟠 MEDIUM URGENCY ({study.urgency_score}/100)
                  </span>
                )}
                {isLow && (
                  <span className="px-2.5 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-400 font-bold text-xs">
                    🟢 LOW URGENCY ({study.urgency_score}/100)
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-1 font-sans">Modality: {study.modality} • Received: {study.timestamp}</p>
            </div>

            <div className="flex items-center gap-1 bg-[#050505] p-1 rounded border border-slate-800 text-xs">
              <button
                onClick={() => setActiveView('sideBySide')}
                className={`px-3 py-1 rounded font-medium transition-all ${
                  activeView === 'sideBySide' ? 'bg-[#151515] text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Side-by-Side
              </button>
              <button
                onClick={() => setActiveView('heatmapOnly')}
                className={`px-3 py-1 rounded font-medium transition-all ${
                  activeView === 'heatmapOnly' ? 'bg-[#151515] text-cyan-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                Heatmap Only
              </button>
            </div>
          </div>

          {/* IMAGE VIEWER WITH ANIMATED SCAN FRAME & FADE-IN HEATMAP */}
          <div className="mb-6 bg-[#050505] rounded-lg border border-slate-800 p-4 relative overflow-hidden">
            <div className="text-xs font-mono text-cyan-400 font-semibold mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-cyan-400" />
                AI ATTENTION & GRAD-CAM EXPLAINABILITY
              </span>
              <span className="text-[10px] text-slate-500 font-normal">Thermal activation map overlay</span>
            </div>

            {activeView === 'sideBySide' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Original Radiograph */}
                <div className="space-y-2">
                  <div className="text-center text-[10px] text-slate-500 font-mono">ORIGINAL CHEST RADIOGRAPH</div>
                  <div className="aspect-square bg-black rounded border border-slate-900 overflow-hidden flex items-center justify-center relative">
                    <img
                      src={originalImageUrl}
                      alt="Original Chest X-ray"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* AI Attention Heatmap Overlay */}
                <div className="space-y-2">
                  <div className="text-center text-[10px] text-cyan-400 font-mono flex items-center justify-center gap-1">
                    <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                    AI ATTENTION MAP (GRAD-CAM)
                  </div>
                  <div className="aspect-square bg-black rounded border border-cyan-900/60 overflow-hidden flex items-center justify-center relative">
                    
                    {/* Vertical scanning line */}
                    <div className="scan-beam"></div>

                    {/* Animated Heatmap Opacity (0 -> 100% over 800ms) */}
                    <motion.img
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      src={heatmapImageUrl}
                      alt="AI Attention Heatmap"
                      className="w-full h-full object-contain"
                    />

                    {/* Minimal HUD floating labels */}
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#050505]/80 border border-cyan-500/40 text-[9px] text-cyan-400 font-mono">
                      [ ROI: DETECTED ]
                    </div>
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#050505]/80 border border-slate-800 text-[9px] text-slate-300 font-mono">
                      CONFIDENCE: {study.confidence}%
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeView === 'heatmapOnly' && (
              <div className="max-w-md mx-auto aspect-square bg-black rounded border border-cyan-900/60 overflow-hidden relative">
                <div className="scan-beam"></div>
                <motion.img
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  src={heatmapImageUrl}
                  alt="AI Attention Heatmap"
                  className="w-full h-full object-contain"
                />
              </div>
            )}

            <div className="mt-3 text-center text-[10px] text-slate-500 font-mono italic bg-[#0a0a0a] p-2 rounded border border-slate-900">
              "Visualization is intended for model interpretability and does not represent a confirmed clinical finding."
            </div>
          </div>

          {/* AI SUMMARY & RADIAL URGENCY COUNTER */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            
            {/* AI Summary Box */}
            <div className="md:col-span-2 bg-[#050505] rounded-lg border border-slate-800 p-4 space-y-3 font-sans">
              <div className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                AI TRIAGE SUMMARY
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                AI detected features associated with <strong className="text-white underline">{study.finding}</strong> with <strong className="text-cyan-400 font-mono">{study.confidence}%</strong> confidence. This study has been assigned <strong className={isHigh ? 'text-red-400' : isMed ? 'text-amber-400' : 'text-emerald-400'}>{study.priority}</strong> priority for radiologist review.
              </p>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-900 text-[11px] font-mono">
                <div>
                  <span className="text-slate-500">Finding:</span>
                  <div className="text-white font-bold">{study.finding}</div>
                </div>
                <div>
                  <span className="text-slate-500">Confidence:</span>
                  <div className="text-cyan-400 font-bold">{study.confidence}%</div>
                </div>
                <div>
                  <span className="text-slate-500">Queue Wait:</span>
                  <div className="text-slate-300 font-bold">{study.waiting_time} min</div>
                </div>
              </div>
            </div>

            {/* Animated Radial Score Ring */}
            <div className="bg-[#050505] rounded-lg border border-slate-800 p-4 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] text-slate-500 font-mono font-bold mb-2">URGENCY SCORE</span>
              
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="#1f293d" strokeWidth="8" fill="none" />
                  <motion.circle 
                    cx="50" 
                    cy="50" 
                    r="40" 
                    stroke={isHigh ? '#ef4444' : isMed ? '#f59e0b' : '#10b981'} 
                    strokeWidth="8" 
                    fill="none" 
                    strokeDasharray="251.2"
                    initial={{ strokeDashoffset: 251.2 }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    strokeLinecap="round"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center font-mono">
                  <span className={`text-xl font-extrabold ${isHigh ? 'text-red-400' : isMed ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {study.urgency_score}
                  </span>
                  <span className="text-[9px] text-slate-500">/ 100</span>
                </div>
              </div>
            </div>

          </div>

          {/* Safety Disclaimer Banner */}
          <div className="p-2.5 rounded bg-amber-950/30 border border-amber-900/60 text-amber-300/90 text-xs flex items-center gap-2 font-sans">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>
              <strong>AI-assisted triage prototype only.</strong> Final interpretation must be performed by a qualified clinician. Not intended for direct diagnostic decisions.
            </span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
