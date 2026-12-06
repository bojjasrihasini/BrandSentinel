/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Activity, 
  Smartphone, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  Layers, 
  FileCheck2, 
  Presentation,
  Wifi,
  Sparkles,
  ArrowRight
} from 'lucide-react';

import { BrandProfile, DataSourceStatus, DetectionItem, TriageStatus, SocialDetection, AppStoreDetection } from './types';
import { PRESET_PROFILES } from './data/presetProfiles';
import { INITIAL_DATA_SOURCES, RAW_SOCIAL_FEED_ITEMS, RAW_APP_FEED_ITEMS } from './services/dataSources';
import { runDetectionPipeline } from './services/detectionEngine';

import { Header } from './components/Header';
import { BrandProfileView } from './components/BrandProfileView';
import { SocialMonitorView } from './components/SocialMonitorView';
import { AppStoreMonitorView } from './components/AppStoreMonitorView';
import { ExclusionAuditView } from './components/ExclusionAuditView';
import { ThreatDetailModal } from './components/ThreatDetailModal';
import { ArchitectureDiagramView } from './components/ArchitectureDiagramView';
import { PresentationSlidesView } from './components/PresentationSlidesView';
import { LiveScanModal } from './components/LiveScanModal';

export default function App() {
  // Brand Profiles State
  const [profiles, setProfiles] = useState<BrandProfile[]>(PRESET_PROFILES);
  const [currentProfileId, setCurrentProfileId] = useState<string>('apex-pay');
  
  // Active Tab
  const [activeTab, setActiveTab] = useState<string>('social');

  // Data Sources State (supports graceful degradation & toggling)
  const [dataSources, setDataSources] = useState<DataSourceStatus[]>(INITIAL_DATA_SOURCES);

  // Triage state (maps detection ID to status)
  const [triageStateMap, setTriageStateMap] = useState<Record<string, TriageStatus>>({});

  // Custom user-injected detections from the live scan modal
  const [customSocialRecords, setCustomSocialRecords] = useState<any[]>([]);
  const [customAppRecords, setCustomAppRecords] = useState<any[]>([]);

  // Modals
  const [selectedThreat, setSelectedThreat] = useState<DetectionItem | null>(null);
  const [showLiveScan, setShowLiveScan] = useState<boolean>(false);
  const [isScanning, setIsScanning] = useState<boolean>(false);

  // Active Profile
  const currentProfile = useMemo(() => {
    return profiles.find(p => p.id === currentProfileId) || profiles[0];
  }, [profiles, currentProfileId]);

  // Graceful degradation: Filter raw items by which data sources are currently online
  const filteredRawSocial = useMemo(() => {
    const onlineSourceIds = new Set(
      dataSources.filter(s => s.status === 'online').map(s => s.id)
    );
    // Include initial sample items where source is online, plus any custom-added targets
    const baseItems = RAW_SOCIAL_FEED_ITEMS.filter(item => 
      item.targetedBrandId === currentProfile.id && onlineSourceIds.has(item.sourceId)
    );
    return [...baseItems, ...customSocialRecords];
  }, [dataSources, currentProfile.id, customSocialRecords]);

  const filteredRawApps = useMemo(() => {
    const onlineSourceIds = new Set(
      dataSources.filter(s => s.status === 'online').map(s => s.id)
    );
    const baseItems = RAW_APP_FEED_ITEMS.filter(item => 
      item.targetedBrandId === currentProfile.id && onlineSourceIds.has(item.sourceId)
    );
    return [...baseItems, ...customAppRecords];
  }, [dataSources, currentProfile.id, customAppRecords]);

  // Execute Detection Pipeline
  const pipelineResult = useMemo(() => {
    return runDetectionPipeline(
      filteredRawSocial,
      filteredRawApps,
      currentProfile,
      triageStateMap
    );
  }, [filteredRawSocial, filteredRawApps, currentProfile, triageStateMap]);

  // Trigger simulated rescan
  const handleRefreshScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 600);
  };

  // Profile Updates
  const handleUpdateProfile = (updated: BrandProfile) => {
    setProfiles(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const handleResetPreset = () => {
    const original = PRESET_PROFILES.find(p => p.id === currentProfileId);
    if (original) {
      setProfiles(prev => prev.map(p => p.id === original.id ? original : p));
    }
  };

  // Data Sources Toggle (Graceful Degradation test)
  const handleToggleSourceStatus = (id: string) => {
    setDataSources(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          status: s.status === 'online' ? 'offline' : 'online',
          errorMessage: s.status === 'online' ? 'Endpoint Timeout (HTTP 504 / Rate Limited)' : undefined
        };
      }
      return s;
    }));
  };

  const handleResetSources = () => {
    setDataSources(INITIAL_DATA_SOURCES);
  };

  // Triage update handler
  const handleUpdateThreatStatus = (id: string, status: TriageStatus) => {
    setTriageStateMap(prev => ({
      ...prev,
      [id]: status
    }));
    // If modal is open, update its local copy if matched
    if (selectedThreat && selectedThreat.id === id) {
      setSelectedThreat({
        ...selectedThreat,
        triageStatus: status
      });
    }
  };

  // Add custom detection from live scanner
  const handleAddCustomDetection = (det: DetectionItem) => {
    if (det.type === 'social') {
      setCustomSocialRecords(prev => [...prev, det]);
    } else {
      setCustomAppRecords(prev => [...prev, det]);
    }
  };

  const totalThreats = pipelineResult.activeSocialThreats.length + pipelineResult.activeAppThreats.length;
  const criticalThreats = pipelineResult.stats.criticalThreats;
  const excludedCount = pipelineResult.excludedAssets.length;
  const offlineSources = dataSources.filter(s => s.status !== 'online');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        brandProfiles={profiles}
        currentProfile={currentProfile}
        onSelectProfile={(id) => setCurrentProfileId(id)}
        dataSources={dataSources}
        onOpenLiveScan={() => setShowLiveScan(true)}
        onRefreshScan={handleRefreshScan}
        isScanning={isScanning}
        totalThreats={totalThreats}
        criticalThreats={criticalThreats}
        excludedCount={excludedCount}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Offline Source Graceful Degradation Warning Banner */}
        {offlineSources.length > 0 && (
          <div className="bg-amber-950/40 border border-amber-600/40 rounded-2xl p-4 text-xs text-amber-300 flex items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <span className="font-bold text-white text-sm">
                  Graceful Degradation Notice: {offlineSources.length} Feed(s) Unavailable
                </span>
                <p className="text-amber-200/90 mt-0.5">
                  The following sources failed or were simulated offline: <span className="font-mono font-semibold">{offlineSources.map(s => s.name).join(', ')}</span>.
                  The monitoring pipeline effortlessly skipped them and completed analysis on all remaining active feeds without disruption.
                </p>
              </div>
            </div>
            <button
              onClick={handleResetSources}
              className="px-3 py-1.5 bg-amber-900/60 hover:bg-amber-800 text-white rounded-lg border border-amber-700 font-semibold shrink-0 text-xs transition-colors"
            >
              Restore All Sources
            </button>
          </div>
        )}

        {/* Global DRP Status Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          {/* Card 1: Official Exclusions (0 FP) */}
          <div 
            onClick={() => setActiveTab('exclusion')}
            className="bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-4 cursor-pointer transition-all shadow-md group"
          >
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold uppercase tracking-wider text-[11px]">Official Whitelisted</span>
              <ShieldCheck className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-2xl font-black text-emerald-400 mt-2">
              {excludedCount}
            </div>
            <div className="text-[11px] font-medium text-emerald-300/90 mt-1 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>0% False Positive Guarantee</span>
            </div>
          </div>

          {/* Card 2: Social Media Threats */}
          <div 
            onClick={() => setActiveTab('social')}
            className="bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-4 cursor-pointer transition-all shadow-md group"
          >
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold uppercase tracking-wider text-[11px]">Social Threats</span>
              <Activity className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-2xl font-black text-cyan-400 mt-2">
              {pipelineResult.activeSocialThreats.length}
            </div>
            <div className="text-[11px] font-medium text-slate-400 mt-1">
              Homoglyphs, Scams & Clones
            </div>
          </div>

          {/* Card 3: App Store Threats */}
          <div 
            onClick={() => setActiveTab('apps')}
            className="bg-slate-900 border border-slate-800 hover:border-purple-500/50 rounded-2xl p-4 cursor-pointer transition-all shadow-md group"
          >
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold uppercase tracking-wider text-[11px]">App Store Threats</span>
              <Smartphone className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-2xl font-black text-purple-400 mt-2">
              {pipelineResult.activeAppThreats.length}
            </div>
            <div className="text-[11px] font-medium text-slate-400 mt-1">
              Rogue Publishers & Trojan Clones
            </div>
          </div>

          {/* Card 4: Critical Severity Action Items */}
          <div 
            onClick={() => setActiveTab('social')}
            className="bg-slate-900 border border-slate-800 hover:border-rose-500/50 rounded-2xl p-4 cursor-pointer transition-all shadow-md group"
          >
            <div className="flex items-center justify-between text-slate-400 text-xs">
              <span className="font-semibold uppercase tracking-wider text-[11px]">Critical Alerts</span>
              <ShieldAlert className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-2xl font-black text-rose-400 mt-2">
              {criticalThreats}
            </div>
            <div className="text-[11px] font-medium text-rose-300 mt-1">
              Score ≥ 75 (Immediate Takedown)
            </div>
          </div>

        </div>

        {/* Tab View Router */}
        {activeTab === 'social' && (
          <SocialMonitorView
            threats={pipelineResult.activeSocialThreats}
            onSelectThreat={(t) => setSelectedThreat(t)}
            onUpdateStatus={handleUpdateThreatStatus}
            onNavigateToExclusion={() => setActiveTab('exclusion')}
          />
        )}

        {activeTab === 'apps' && (
          <AppStoreMonitorView
            threats={pipelineResult.activeAppThreats}
            currentProfile={currentProfile}
            onSelectThreat={(t) => setSelectedThreat(t)}
            onUpdateStatus={handleUpdateThreatStatus}
            onNavigateToExclusion={() => setActiveTab('exclusion')}
          />
        )}

        {activeTab === 'exclusion' && (
          <ExclusionAuditView
            records={pipelineResult.excludedAssets}
            currentProfile={currentProfile}
          />
        )}

        {activeTab === 'brand-profile' && (
          <BrandProfileView
            currentProfile={currentProfile}
            onUpdateProfile={handleUpdateProfile}
            onResetPreset={handleResetPreset}
          />
        )}

        {activeTab === 'architecture' && (
          <ArchitectureDiagramView
            dataSources={dataSources}
            onToggleSourceStatus={handleToggleSourceStatus}
            onResetSources={handleResetSources}
          />
        )}

        {activeTab === 'slides' && (
          <PresentationSlidesView />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>BrandSentinel DRP Prototype • Social & App Store Digital Risk Protection</span>
          <div className="flex items-center gap-4">
            <button onClick={() => setActiveTab('slides')} className="hover:text-cyan-400">
              Judge Evaluation Slides
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('architecture')} className="hover:text-cyan-400">
              System Architecture
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('exclusion')} className="hover:text-emerald-400">
              Zero-FP Audit Trail
            </button>
          </div>
        </div>
      </footer>

      {/* Threat Detail Modal (Side-by-side & Takedown Generator) */}
      {selectedThreat && (
        <ThreatDetailModal
          threat={selectedThreat}
          currentProfile={currentProfile}
          onClose={() => setSelectedThreat(null)}
          onUpdateStatus={handleUpdateThreatStatus}
        />
      )}

      {/* Live Custom Target Scan Modal */}
      {showLiveScan && (
        <LiveScanModal
          currentProfile={currentProfile}
          onClose={() => setShowLiveScan(false)}
          onAddCustomDetection={handleAddCustomDetection}
        />
      )}

    </div>
  );
}
