import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, AlertTriangle, CheckCircle2, Search, Eye, ArrowUpDown, Clock } from 'lucide-react';

export default function PrioritizedWorklist({ studies, onSelectStudy }) {
  const [filterPriority, setFilterPriority] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter studies
  const filteredStudies = (studies || []).filter(study => {
    const matchesPriority = filterPriority === 'ALL' || study.priority === filterPriority;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      !q || 
      study.study_id.toLowerCase().includes(q) ||
      study.case_id.toLowerCase().includes(q) ||
      study.finding.toLowerCase().includes(q);
    return matchesPriority && matchesSearch;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-[#0a0a0a] rounded-xl border border-slate-800 p-5 shadow-xl mb-6"
    >
      
      {/* Header controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-900">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-white tracking-wider font-mono">PRIORITIZED WORKLIST QUEUE</h2>
            <span className="px-2 py-0.5 rounded bg-[#101010] text-cyan-400 font-mono text-xs font-semibold border border-slate-800">
              {filteredStudies.length} Studies
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono mt-0.5">Automated queue prioritization based on multi-factor urgency vector</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Priority filter tabs */}
          <div className="flex items-center bg-[#050505] p-1 rounded border border-slate-800 text-xs font-mono">
            <button
              onClick={() => setFilterPriority('ALL')}
              className={`px-3 py-1 rounded font-medium transition-all ${
                filterPriority === 'ALL' ? 'bg-[#151515] text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterPriority('HIGH')}
              className={`px-3 py-1 rounded font-medium transition-all flex items-center gap-1 ${
                filterPriority === 'HIGH' ? 'bg-red-950/80 text-red-400 border border-red-900/60' : 'text-slate-400 hover:text-red-400'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              High
            </button>
            <button
              onClick={() => setFilterPriority('MEDIUM')}
              className={`px-3 py-1 rounded font-medium transition-all flex items-center gap-1 ${
                filterPriority === 'MEDIUM' ? 'bg-amber-950/80 text-amber-400 border border-amber-900/60' : 'text-slate-400 hover:text-amber-400'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              Medium
            </button>
            <button
              onClick={() => setFilterPriority('LOW')}
              className={`px-3 py-1 rounded font-medium transition-all flex items-center gap-1 ${
                filterPriority === 'LOW' ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-900/60' : 'text-slate-400 hover:text-emerald-400'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Low
            </button>
          </div>

          {/* Search bar */}
          <div className="relative flex-1 md:w-64">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search study, case or finding..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#050505] border border-slate-800 rounded pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all font-mono"
            />
          </div>
        </div>
      </div>

      {/* Prioritized Table with Framer Motion Layout Reordering */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-900 text-[10px] font-mono text-slate-500 uppercase tracking-wider bg-[#050505]">
              <th className="py-2.5 px-3 font-semibold">Priority</th>
              <th className="py-2.5 px-3 font-semibold">Study ID</th>
              <th className="py-2.5 px-3 font-semibold">Case ID</th>
              <th className="py-2.5 px-3 font-semibold">Modality</th>
              <th className="py-2.5 px-3 font-semibold">AI Finding</th>
              <th className="py-2.5 px-3 font-semibold">AI Conf</th>
              <th className="py-2.5 px-3 font-semibold text-center">
                <span className="inline-flex items-center gap-1">
                  Urgency Score
                  <ArrowUpDown className="w-3 h-3 text-cyan-400" />
                </span>
              </th>
              <th className="py-2.5 px-3 font-semibold">Status</th>
              <th className="py-2.5 px-3 font-semibold">Time Waiting</th>
              <th className="py-2.5 px-3 font-semibold text-right">Inspect</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-900 text-xs font-mono">
            {filteredStudies.length === 0 ? (
              <tr>
                <td colSpan="10" className="py-8 text-center text-slate-500 font-mono">
                  No radiology studies found matching search criteria.
                </td>
              </tr>
            ) : (
              <AnimatePresence>
                {filteredStudies.map((study) => {
                  const isHigh = study.priority === 'HIGH';
                  const isMed = study.priority === 'MEDIUM';
                  const isLow = study.priority === 'LOW';

                  return (
                    <motion.tr 
                      layout
                      key={study.study_id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                      onClick={() => onSelectStudy(study)}
                      className="hover:bg-[#101010] transition-colors cursor-pointer group"
                    >
                      {/* Priority Badge */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        {isHigh && (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-red-950/90 border border-red-800 text-red-400 font-mono font-bold text-[10px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                            HIGH
                          </span>
                        )}
                        {isMed && (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-950/90 border border-amber-800 text-amber-400 font-mono font-semibold text-[10px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                            MEDIUM
                          </span>
                        )}
                        {isLow && (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/90 border border-emerald-800 text-emerald-400 font-mono font-medium text-[10px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            LOW
                          </span>
                        )}
                      </td>

                      {/* Study ID */}
                      <td className="py-3 px-3 font-mono font-bold text-cyan-400 whitespace-nowrap group-hover:text-cyan-300">
                        {study.study_id}
                      </td>

                      {/* Case ID */}
                      <td className="py-3 px-3 font-mono text-slate-400 whitespace-nowrap">
                        {study.case_id}
                      </td>

                      {/* Modality */}
                      <td className="py-3 px-3 text-slate-300 font-sans text-xs whitespace-nowrap">
                        {study.modality}
                      </td>

                      {/* Finding */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span className={isHigh ? 'text-red-400 font-bold' : isMed ? 'text-amber-300 font-semibold' : 'text-slate-300'}>
                          {study.finding}
                        </span>
                      </td>

                      {/* AI Confidence */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-200 font-bold">{study.confidence}%</span>
                          <div className="w-10 h-1 bg-slate-900 rounded overflow-hidden">
                            <div 
                              className={`h-full rounded ${isHigh ? 'bg-red-500' : isMed ? 'bg-amber-400' : 'bg-emerald-400'}`}
                              style={{ width: `${study.confidence}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>

                      {/* Urgency Score */}
                      <td className="py-3 px-3 text-center whitespace-nowrap">
                        <div className="inline-flex items-center justify-center min-w-[2.5rem] px-2 py-0.5 rounded bg-[#050505] border border-slate-800 font-mono font-bold text-xs">
                          <span className={isHigh ? 'text-red-400' : isMed ? 'text-amber-400' : 'text-emerald-400'}>
                            {study.urgency_score}
                          </span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800">
                          {study.status}
                        </span>
                      </td>

                      {/* Time Waiting */}
                      <td className="py-3 px-3 text-slate-300 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 text-[11px]">
                          <Clock className="w-3 h-3 text-slate-600" />
                          {study.waiting_time} min
                        </span>
                      </td>

                      {/* Action */}
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <button className="px-2 py-1 rounded bg-[#050505] group-hover:bg-cyan-950 text-slate-400 group-hover:text-cyan-400 border border-slate-800 group-hover:border-cyan-800 text-[11px] font-mono font-semibold transition-all flex items-center gap-1 ml-auto">
                          <Eye className="w-3 h-3" />
                          <span>Inspect</span>
                        </button>
                      </td>

                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            )}
          </tbody>
        </table>
      </div>

    </motion.div>
  );
}
