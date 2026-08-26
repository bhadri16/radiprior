import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UploadCloud, FileImage, Sparkles, AlertTriangle, Cpu, CheckCircle2 } from 'lucide-react';
import { getApiUrl } from '../config';

export default function AnalyzeModal({ isOpen, onClose, onAnalysisComplete }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [caseId, setCaseId] = useState('');
  const [analyzingStep, setAnalyzingStep] = useState(0); // 0: Idle, 1..6: Stages, 7: Complete
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setErrorMsg('');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setErrorMsg('');
    }
  };

  const runAnalysisPipeline = async () => {
    if (!selectedFile) {
      setErrorMsg('Please select a chest X-ray image file first.');
      return;
    }

    try {
      setAnalyzingStep(1); // UPLOADING STUDY
      await new Promise(r => setTimeout(r, 450));

      setAnalyzingStep(2); // PREPROCESSING IMAGE
      await new Promise(r => setTimeout(r, 500));

      setAnalyzingStep(3); // AI MODEL INFERENCE
      
      const formData = new FormData();
      formData.append('file', selectedFile);
      if (caseId) formData.append('case_id', caseId);

      const response = await fetch(getApiUrl('/api/studies/analyze'), {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis request failed. Please check backend server connection.');
      }

      setAnalyzingStep(4); // ANALYZING FINDINGS
      await new Promise(r => setTimeout(r, 500));

      setAnalyzingStep(5); // CALCULATING URGENCY
      await new Promise(r => setTimeout(r, 450));

      setAnalyzingStep(6); // PRIORITIZING WORKLIST
      await new Promise(r => setTimeout(r, 400));

      const data = await response.json();
      setResult(data);
      setAnalyzingStep(7); // COMPLETE

      if (onAnalysisComplete) {
        onAnalysisComplete(data);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to complete AI analysis');
      setAnalyzingStep(0);
    }
  };

  const resetForm = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setCaseId('');
    setAnalyzingStep(0);
    setResult(null);
    setErrorMsg('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/90 backdrop-blur-md font-mono">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#0a0a0a] border border-slate-800 rounded-xl max-w-xl w-full p-6 shadow-2xl relative overflow-hidden"
        >
          
          {/* Close Button */}
          <button
            onClick={() => { resetForm(); onClose(); }}
            className="absolute top-4 right-4 p-1.5 rounded bg-[#101010] text-slate-400 hover:text-white transition-all border border-slate-800"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5 mb-4">
            <div className="p-2 rounded bg-cyan-950/80 border border-cyan-800 text-cyan-400">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-wide">ANALYZE NEW RADIOLOGY STUDY</h3>
              <p className="text-xs text-slate-400 font-sans">Upload chest X-ray image for real-time PyTorch inference & urgency scoring</p>
            </div>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded bg-red-950 border border-red-800 text-red-300 text-xs flex items-center gap-2 font-sans">
              <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form Step */}
          {analyzingStep === 0 && !result && (
            <div className="space-y-4">
              
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Case / Patient Identifier (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. CASE-08172"
                  value={caseId}
                  onChange={(e) => setCaseId(e.target.value)}
                  className="w-full bg-[#050505] border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              {/* Dropzone */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className="border-2 border-dashed border-slate-800 hover:border-cyan-500/60 bg-[#050505] rounded p-6 text-center cursor-pointer transition-all group"
              >
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/jpg"
                  onChange={handleFileChange}
                  className="hidden"
                  id="cxr-upload-input"
                />
                <label htmlFor="cxr-upload-input" className="cursor-pointer block">
                  {previewUrl ? (
                    <div className="flex flex-col items-center gap-3">
                      <img
                        src={previewUrl}
                        alt="X-ray preview"
                        className="max-h-48 rounded border border-slate-700 object-contain shadow-md"
                      />
                      <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono">
                        <FileImage className="w-4 h-4" />
                        <span>{selectedFile.name}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2 py-4">
                      <UploadCloud className="w-8 h-8 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                      <span className="text-xs font-semibold text-slate-300">
                        Drag & Drop chest X-ray image or <span className="text-cyan-400 underline">browse</span>
                      </span>
                      <span className="text-[10px] text-slate-600">Supports JPG, PNG formats</span>
                    </div>
                  )}
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => { resetForm(); onClose(); }}
                  className="px-4 py-1.5 rounded bg-[#101010] text-slate-300 text-xs border border-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={runAnalysisPipeline}
                  disabled={!selectedFile}
                  className="flex items-center gap-2 px-4 py-1.5 rounded bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs shadow-md disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Run AI Pipeline</span>
                </button>
              </div>

            </div>
          )}

          {/* Cinematic Scanning Animation (Stages 1-6) */}
          {analyzingStep >= 1 && analyzingStep <= 6 && (
            <div className="py-10 flex flex-col items-center justify-center text-center space-y-6">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin"></div>
                <Cpu className="w-8 h-8 text-cyan-400 animate-pulse" />
              </div>

              <div className="space-y-2 max-w-xs">
                <div className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
                  {analyzingStep === 1 && "STAGE 1/6: UPLOADING STUDY"}
                  {analyzingStep === 2 && "STAGE 2/6: PREPROCESSING IMAGE"}
                  {analyzingStep === 3 && "STAGE 3/6: AI MODEL INFERENCE"}
                  {analyzingStep === 4 && "STAGE 4/6: ANALYZING FINDINGS"}
                  {analyzingStep === 5 && "STAGE 5/6: CALCULATING URGENCY"}
                  {analyzingStep === 6 && "STAGE 6/6: PRIORITIZING WORKLIST"}
                </div>
                <div className="w-full h-1 bg-slate-900 rounded overflow-hidden">
                  <motion.div
                    className="h-full bg-cyan-400"
                    initial={{ width: '0%' }}
                    animate={{ width: `${(analyzingStep / 6) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-[10px] text-slate-500 font-mono">RADIPRIOR Neural Engine v2.0</p>
              </div>
            </div>
          )}

          {/* Analysis Complete Result */}
          {analyzingStep === 7 && result && (
            <div className="space-y-4">
              <div className="p-4 rounded bg-[#050505] border border-slate-800 space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-mono">IDENTIFIED FINDING</span>
                    <div className="text-base font-bold text-white mt-0.5">{result.finding}</div>
                  </div>

                  <div>
                    {result.priority === 'HIGH' && (
                      <span className="px-3 py-1 rounded bg-red-950 border border-red-800 text-red-400 font-bold text-xs">
                        🔴 URGENCY: HIGH ({result.urgency_score}/100)
                      </span>
                    )}
                    {result.priority === 'MEDIUM' && (
                      <span className="px-3 py-1 rounded bg-amber-950 border border-amber-800 text-amber-400 font-bold text-xs">
                        🟠 URGENCY: MEDIUM ({result.urgency_score}/100)
                      </span>
                    )}
                    {result.priority === 'LOW' && (
                      <span className="px-3 py-1 rounded bg-emerald-950 border border-emerald-800 text-emerald-400 font-bold text-xs">
                        🟢 URGENCY: LOW ({result.urgency_score}/100)
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="bg-[#0a0a0a] p-2.5 rounded border border-slate-800">
                    <span className="text-slate-500">AI Confidence:</span>
                    <span className="text-cyan-400 font-bold ml-2">{result.confidence}%</span>
                  </div>
                  <div className="bg-[#0a0a0a] p-2.5 rounded border border-slate-800">
                    <span className="text-slate-500">Assigned Priority:</span>
                    <span className="text-white font-bold ml-2">{result.priority}</span>
                  </div>
                </div>

                <div className="p-2.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-amber-300 flex items-start gap-2 font-sans">
                  <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>AI-assisted result — radiologist review required. Prototype not for clinical diagnosis.</span>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => { resetForm(); onClose(); }}
                  className="px-4 py-1.5 rounded bg-cyan-400 text-slate-950 font-bold text-xs"
                >
                  Done (Worklist Updated)
                </button>
              </div>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
