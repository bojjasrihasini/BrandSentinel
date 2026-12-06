import React from 'react';
import { 
  ShieldAlert, 
  Search, 
  Layers, 
  Smartphone, 
  SlidersHorizontal, 
  ShieldCheck, 
  Presentation, 
  Activity, 
  Wifi, 
  WifiOff, 
  RefreshCw,
  PlusCircle
} from 'lucide-react';
import { BrandProfile, DataSourceStatus } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  brandProfiles: BrandProfile[];
  currentProfile: BrandProfile;
  onSelectProfile: (id: string) => void;
  dataSources: DataSourceStatus[];
  onOpenLiveScan: () => void;
  onRefreshScan: () => void;
  isScanning: boolean;
  totalThreats: number;
  criticalThreats: number;
  excludedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  brandProfiles,
  currentProfile,
  onSelectProfile,
  dataSources,
  onOpenLiveScan,
  onRefreshScan,
  isScanning,
  totalThreats,
  criticalThreats,
  excludedCount
}) => {
  const onlineCount = dataSources.filter(s => s.status === 'online').length;
  const isAnyDegraded = dataSources.some(s => s.status !== 'online');

  return (
    <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo & Identity */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400/30">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-white tracking-tight">BrandSentinel DRP</span>
                <span className="text-[10px] uppercase font-semibold tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  Social & App Store Prototype
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Digital Risk Protection • Multi-Channel Impersonation & Zero-FP Exclusion Engine
              </p>
            </div>
          </div>

          {/* Quick Metrics & Controls */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            {/* Active Brand Profile Selector */}
            <div className="flex items-center gap-2 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
              <span className="text-slate-400 font-medium">Monitoring Target:</span>
              <select
                aria-label="Monitoring Target"
                value={currentProfile.id}
                onChange={(e) => onSelectProfile(e.target.value)}
                className="bg-transparent font-semibold text-cyan-300 focus:outline-none cursor-pointer"
              >
                {brandProfiles.map(p => (
                  <option key={p.id} value={p.id} className="bg-slate-900 text-white">
                    {p.brandName} ({p.legalEntityName.substring(0, 20)}...)
                  </option>
                ))}
              </select>
            </div>

            {/* Source Health Badge */}
            <div 
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                isAnyDegraded 
                  ? 'bg-amber-950/40 border-amber-600/40 text-amber-300' 
                  : 'bg-emerald-950/40 border-emerald-600/40 text-emerald-300'
              }`}
              title="Click to view data sources health and fault-tolerance controls"
              onClick={() => setActiveTab('architecture')}
            >
              {isAnyDegraded ? <WifiOff className="w-3.5 h-3.5 text-amber-400" /> : <Wifi className="w-3.5 h-3.5 text-emerald-400" />}
              <span>{onlineCount}/{dataSources.length} Feeds Online</span>
            </div>

            {/* Zero-FP Whitelist Badge */}
            <div 
              onClick={() => setActiveTab('exclusion')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-indigo-950/40 border border-indigo-600/40 text-indigo-300 font-medium cursor-pointer hover:bg-indigo-900/40 transition-colors"
              title="Official assets guaranteed excluded"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              <span>{excludedCount} Whitelisted Official Assets</span>
            </div>

            {/* Run Live Scan Button */}
            <button
              onClick={onRefreshScan}
              disabled={isScanning}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium shadow-md shadow-cyan-600/20 transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
              <span>{isScanning ? 'Scanning Feeds...' : 'Rescan Feeds'}</span>
            </button>

            {/* Test Custom Target */}
            <button
              onClick={onOpenLiveScan}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-medium transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Test Target</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 mt-4 overflow-x-auto pb-1 text-sm border-t border-slate-800/80 pt-2.5">
          <button
            onClick={() => setActiveTab('social')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'social'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Social Media Monitor</span>
            {totalThreats > 0 && (
              <span className="px-1.5 py-0.2 text-[11px] rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold">
                {totalThreats}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('apps')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'apps'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>App Store Monitor</span>
          </button>

          <button
            onClick={() => setActiveTab('exclusion')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'exclusion'
                ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Official Assets & Exclusion (0 FP)</span>
            <span className="px-1.5 py-0.2 text-[11px] rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
              Protected
            </span>
          </button>

          <button
            onClick={() => setActiveTab('brand-profile')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'brand-profile'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Brand Profile Ground Truth</span>
          </button>

          <button
            onClick={() => setActiveTab('architecture')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'architecture'
                ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Architecture & Fault Tolerance</span>
          </button>

          <button
            onClick={() => setActiveTab('slides')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'slides'
                ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Presentation className="w-4 h-4 text-purple-400" />
            <span>Judge Evaluation & Demo Slides</span>
            <span className="px-1.5 py-0.2 text-[11px] rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold">
              Pitch
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
