import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import StatsCards from './components/StatsCards';
import PrioritizedWorklist from './components/PrioritizedWorklist';
import LiveSystemPanel from './components/LiveSystemPanel';
import AnalyzeModal from './components/AnalyzeModal';
import StudyDetailModal from './components/StudyDetailModal';
import WorkflowImpact from './components/WorkflowImpact';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import ArchitectureSolution from './components/ArchitectureSolution';
import DisclaimerBanner from './components/DisclaimerBanner';
import TojiScanOverlay from './components/TojiScanOverlay';
import { getApiUrl } from './config';

export default function App() {
  const [activeTab, setActiveTab] = useState('worklist');
  const [studies, setStudies] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [activities, setActivities] = useState([]);
  const [selectedStudy, setSelectedStudy] = useState(null);
  
  const [isAnalyzeOpen, setIsAnalyzeOpen] = useState(false);
  const [isDemoLoading, setIsDemoLoading] = useState(false);
  const [isTriaging, setIsTriaging] = useState(false);
  const [isTojiScanning, setIsTojiScanning] = useState(false);

  // Fetch active radiology studies from backend API
  const fetchStudies = async () => {
    try {
      const res = await fetch(getApiUrl('/api/studies'));
      if (res.ok) {
        const data = await res.json();
        setStudies(data.studies || []);
      }
    } catch (err) {
      console.error('Error fetching studies:', err);
    }
  };

  // Fetch metrics data
  const fetchMetrics = async () => {
    try {
      const res = await fetch(getApiUrl('/api/metrics'));
      if (res.ok) {
        const data = await res.json();
        setMetrics(data);
      }
    } catch (err) {
      console.error('Error fetching metrics:', err);
    }
  };

  // Fetch activity log events
  const fetchActivities = async () => {
    try {
      const res = await fetch(getApiUrl('/api/activity'));
      if (res.ok) {
        const data = await res.json();
        setActivities(data.activities || []);
      }
    } catch (err) {
      console.error('Error fetching activities:', err);
    }
  };

  useEffect(() => {
    fetchStudies();
    fetchMetrics();
    fetchActivities();
  }, []);

  // Handle Load Demo Data (30 studies)
  const handleLoadDemo = async () => {
    setIsDemoLoading(true);
    try {
      const res = await fetch(getApiUrl('/api/demo/load'), { method: 'POST' });
      if (res.ok) {
        await fetchStudies();
        await fetchMetrics();
        await fetchActivities();
      }
    } catch (err) {
      console.error('Failed to load demo data:', err);
    } finally {
      setIsDemoLoading(false);
    }
  };

  // Signature "EXECUTE AI TRIAGE" Handler
  const handleExecuteTriage = async () => {
    setIsTojiScanning(true);
    setIsTriaging(true);

    try {
      const res = await fetch(getApiUrl('/api/triage'), { method: 'POST' });
      if (res.ok) {
        await new Promise(r => setTimeout(r, 1600)); // Sync with scan beam animation
        await fetchStudies();
        await fetchMetrics();
        await fetchActivities();
      }
    } catch (err) {
      console.error('Failed to run triage simulation:', err);
    } finally {
      setIsTojiScanning(false);
      setIsTriaging(false);
    }
  };

  const handleAnalysisComplete = async () => {
    await fetchStudies();
    await fetchMetrics();
    await fetchActivities();
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#050505] text-slate-100 font-sans selection:bg-cyan-400 selection:text-black">
      
      <div>
        {/* Navigation & Status Header */}
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenAnalyze={() => setIsAnalyzeOpen(true)}
          onLoadDemo={handleLoadDemo}
          onExecuteTriage={handleExecuteTriage}
          isTriaging={isTriaging}
          isDemoLoading={isDemoLoading}
        />

        {/* Main Body Grid Layout */}
        <main className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
          
          {/* Top Hero Banner */}
          <HeroSection
            onOpenAnalyze={() => setIsAnalyzeOpen(true)}
            onLoadDemo={handleLoadDemo}
          />

          {/* Top Stats Cards */}
          <StatsCards stats={metrics ? metrics.hero_stats : null} />

          {/* Main Grid View */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            
            {/* Main Tab Content Area (Left 3 columns) */}
            <div className="lg:col-span-3">
              {activeTab === 'worklist' && (
                <PrioritizedWorklist
                  studies={studies}
                  onSelectStudy={(study) => setSelectedStudy(study)}
                />
              )}

              {activeTab === 'workflow' && (
                <WorkflowImpact />
              )}

              {activeTab === 'analytics' && (
                <AnalyticsDashboard metrics={metrics} />
              )}

              {activeTab === 'architecture' && (
                <ArchitectureSolution />
              )}
            </div>

            {/* Right Live System & Activity Feed Panel (Right 1 column) */}
            <div className="lg:col-span-1">
              <LiveSystemPanel activities={activities} />
            </div>

          </div>

        </main>
      </div>

      {/* Safety Disclaimer Footer */}
      <DisclaimerBanner />

      {/* Signature Toji Scanning Overlay */}
      <TojiScanOverlay
        isActive={isTojiScanning}
        onComplete={() => setIsTojiScanning(false)}
      />

      {/* Upload & Analyze Modal */}
      <AnalyzeModal
        isOpen={isAnalyzeOpen}
        onClose={() => setIsAnalyzeOpen(false)}
        onAnalysisComplete={handleAnalysisComplete}
      />

      {/* Study Detail Modal */}
      <StudyDetailModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />

    </div>
  );
}
