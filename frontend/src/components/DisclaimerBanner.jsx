import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

export default function DisclaimerBanner() {
  return (
    <div className="w-full bg-[#0a0d14]/90 border-t border-slate-800/80 py-2.5 px-4 text-center">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-[11px] font-mono text-amber-400/90">
        <div className="flex items-center gap-1.5 font-semibold">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
          <span>HACKATHON MVP DISCLAIMER:</span>
        </div>
        <span className="text-slate-400">
          AI-assisted triage prototype. Not for clinical diagnosis. Final interpretation requires qualified clinician review.
        </span>
      </div>
    </div>
  );
}
