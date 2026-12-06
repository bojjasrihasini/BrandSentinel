import React, { useState } from 'react';
import { 
  Smartphone, 
  Search, 
  AlertOctagon, 
  AlertTriangle, 
  CheckCircle, 
  ExternalLink, 
  Eye, 
  FileText, 
  ShieldAlert, 
  Download, 
  Star, 
  Building, 
  Lock, 
  ArrowUpRight,
  ShieldCheck,
  Terminal
} from 'lucide-react';
import { AppStoreDetection, ThreatSeverity, AppStore, TriageStatus, BrandProfile } from '../types';

interface AppStoreMonitorViewProps {
  threats: AppStoreDetection[];
  currentProfile: BrandProfile;
  onSelectThreat: (threat: AppStoreDetection) => void;
  onUpdateStatus: (id: string, status: TriageStatus) => void;
  onNavigateToExclusion: () => void;
}

export const AppStoreMonitorView: React.FC<AppStoreMonitorViewProps> = ({
  threats,
  currentProfile,
  onSelectThreat,
  onUpdateStatus,
  onNavigateToExclusion
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStore, setSelectedStore] = useState<string>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const filteredThreats = threats.filter((t) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match =
        t.appName.toLowerCase().includes(q) ||
        t.bundleIdOrPackage.toLowerCase().includes(q) ||
        t.developerName.toLowerCase().includes(q) ||
        t.descriptionSnippet.toLowerCase().includes(q) ||
        t.flaggedReasons.some(r => r.toLowerCase().includes(q));
      if (!match) return false;
    }

    if (selectedStore !== 'all' && t.store !== selectedStore) return false;
    if (selectedSeverity !== 'all' && t.severity !== selectedSeverity) return false;
    if (selectedCategory !== 'all' && t.threatCategory !== selectedCategory) return false;
    if (selectedStatus !== 'all' && t.triageStatus !== selectedStatus) return false;

    return true;
  });

  const getSeverityBadge = (severity: ThreatSeverity, score: number) => {
    switch (severity) {
      case 'critical':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30">
            <AlertOctagon className="w-3 h-3 text-rose-400" /> Critical ({score}/100)
          </span>
        );
      case 'high':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <AlertTriangle className="w-3 h-3 text-amber-400" /> High ({score}/100)
          </span>
        );
      case 'medium':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-yellow-500/15 text-yellow-300 border border-yellow-500/30">
            <AlertTriangle className="w-3 h-3 text-yellow-400" /> Medium ({score}/100)
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
            Low ({score}/100)
          </span>
        );
    }
  };

  const getTriageStatusBadge = (status: TriageStatus) => {
    switch (status) {
      case 'active':
        return <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-rose-950/60 text-rose-300 border border-rose-800/40">Active Threat</span>;
      case 'investigating':
        return <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-950/60 text-blue-300 border border-blue-800/40">Investigating</span>;
      case 'takedown_requested':
        return <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-purple-950/60 text-purple-300 border border-purple-800/40">Takedown Requested</span>;
      case 'resolved':
        return <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-800/40">Resolved</span>;
      case 'dismissed':
        return <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">Dismissed</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Exclusion Guard Notice */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-white text-sm">Official Mobile Application Shield Active</span>
            <p className="text-slate-400">
              Legitimate mobile applications matching your official bundle IDs and certified developer entity (<span className="text-cyan-300 font-medium">{currentProfile.legalEntityName}</span>) are automatically whitelisted. Only unauthorized rogue publishers are alerted below.
            </p>
          </div>
        </div>
        <button
          onClick={onNavigateToExclusion}
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-cyan-300 rounded-lg border border-slate-700 font-medium shrink-0 flex items-center gap-1.5"
        >
          <span>View Exclusions Audit Log</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by app title, bundle ID, rogue publisher, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {/* Store */}
            <select
              aria-label="Filter by App Store"
              value={selectedStore}
              onChange={(e) => setSelectedStore(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500 capitalize"
            >
              <option value="all">All App Stores</option>
              <option value="google_play">Google Play Store</option>
              <option value="apple_app_store">Apple App Store</option>
            </select>

            {/* Severity */}
            <select
              aria-label="Filter by Severity"
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All Severities</option>
              <option value="critical">Critical (Score ≥ 75)</option>
              <option value="high">High (Score 55-74)</option>
              <option value="medium">Medium (Score 35-54)</option>
              <option value="low">Low (Score &lt; 35)</option>
            </select>

            {/* Category */}
            <select
              aria-label="Filter by Threat Category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All Threat Types</option>
              <option value="Rogue Publisher Squatting">Rogue Publisher Squatting</option>
              <option value="Trojanized Brand Clone">Trojanized Brand Clone</option>
              <option value="Fake Wallet / Phishing App">Fake Wallet / Phishing App</option>
              <option value="Malicious Tool Wrapper">Malicious Tool Wrapper</option>
              <option value="Trademark Infringement">Trademark Infringement</option>
            </select>

            {/* Status */}
            <select
              aria-label="Filter by Triage Status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500 capitalize"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="investigating">Investigating</option>
              <option value="takedown_requested">Takedown Requested</option>
              <option value="resolved">Resolved</option>
              <option value="dismissed">Dismissed</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
          <span>Showing <strong className="text-white">{filteredThreats.length}</strong> flagged rogue app store threats</span>
          <span className="text-slate-500">Target Ground Truth: {currentProfile.legalEntityName}</span>
        </div>
      </div>

      {/* Threats Feed Grid */}
      {filteredThreats.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
          <ShieldCheck className="w-12 h-12 text-emerald-400 mx-auto" />
          <h3 className="text-base font-bold text-white">No Suspicious Applications Detected</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            All scanned applications in the store index either matched your official developer certificates or did not trigger threat thresholds.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredThreats.map((threat) => {
            const isGooglePlay = threat.store === 'google_play';

            return (
              <div
                key={threat.id}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700/80 rounded-2xl p-5 shadow-lg transition-all space-y-4"
              >
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex items-start gap-4">
                    {/* App Icon */}
                    <div className="relative shrink-0">
                      <img
                        src={threat.iconUrl}
                        alt={threat.appName}
                        className="w-14 h-14 rounded-2xl object-cover ring-2 ring-rose-500/30"
                      />
                      <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-950 text-cyan-400 border border-slate-800">
                        {isGooglePlay ? 'Android' : 'iOS'}
                      </span>
                    </div>

                    {/* App Info & Category */}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-white text-base">{threat.appName}</span>
                        {getSeverityBadge(threat.severity, threat.riskScore)}
                        {getTriageStatusBadge(threat.triageStatus)}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="font-mono text-xs font-semibold text-rose-300 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
                          {threat.bundleIdOrPackage}
                        </span>

                        <span className="text-xs text-slate-400">
                          Category: <strong className="text-white">{threat.threatCategory}</strong>
                        </span>

                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {threat.rating}
                        </span>

                        <span className="text-[11px] text-slate-400 flex items-center gap-1">
                          <Download className="w-3 h-3 text-slate-500" /> {threat.downloads}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <button
                      onClick={() => onSelectThreat(threat)}
                      className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold border border-slate-700 flex items-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Investigate</span>
                    </button>
                    <button
                      onClick={() => onUpdateStatus(threat.id, threat.triageStatus === 'takedown_requested' ? 'resolved' : 'takedown_requested')}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 ${
                        threat.triageStatus === 'takedown_requested'
                          ? 'bg-purple-900/60 text-purple-200 border-purple-700'
                          : 'bg-rose-600/90 hover:bg-rose-500 text-white border-rose-600 shadow-md shadow-rose-600/20'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{threat.triageStatus === 'takedown_requested' ? 'Takedown In Progress' : 'Request Takedown'}</span>
                    </button>
                  </div>
                </div>

                {/* Rogue Publisher vs Official Comparison Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="bg-rose-950/20 border border-rose-900/40 rounded-xl p-3">
                    <span className="text-[10px] uppercase font-bold text-rose-400 tracking-wider flex items-center gap-1">
                      <AlertOctagon className="w-3 h-3" /> Rogue / Unauthorized Publisher
                    </span>
                    <p className="font-bold text-white text-sm mt-1">{threat.developerName}</p>
                    <p className="text-[11px] text-rose-300/80 font-mono mt-0.5">ID: {threat.developerId}</p>
                  </div>

                  <div className="bg-emerald-950/20 border border-emerald-900/40 rounded-xl p-3">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Official Registered Entity
                    </span>
                    <p className="font-bold text-white text-sm mt-1">{currentProfile.legalEntityName}</p>
                    <p className="text-[11px] text-emerald-300/80 mt-0.5">Authorized Ground Truth Publisher</p>
                  </div>
                </div>

                {/* Description Snippet & Permissions Alert */}
                <div className="bg-slate-950/70 rounded-xl p-3 border border-slate-800/80 text-xs space-y-2">
                  <div className="text-slate-300 font-sans leading-relaxed">
                    <strong className="text-slate-400 font-semibold mr-1">Store Listing Description:</strong>
                    "{threat.descriptionSnippet}"
                  </div>

                  {threat.permissionsWarning && (
                    <div className="pt-2 border-t border-slate-900 flex items-start gap-2 text-amber-300 font-mono text-[11px]">
                      <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{threat.permissionsWarning}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
                    <span>Store Link: {threat.storeUrl}</span>
                    <a
                      href={threat.storeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-cyan-400 hover:underline flex items-center gap-1"
                    >
                      Store Page <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Explainable Detection Evidence */}
                <div className="bg-rose-950/20 border border-rose-900/30 rounded-xl p-3 text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 text-rose-300 font-bold uppercase tracking-wider text-[11px]">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Explainable Detection Evidence ({threat.flaggedReasons.length} triggers):</span>
                  </div>
                  <ul className="space-y-1 pl-4 list-disc text-slate-300">
                    {threat.flaggedReasons.map((reason, idx) => (
                      <li key={idx} className="leading-snug">
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Score Breakdown Footer */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800 gap-2">
                  <div className="flex items-center gap-3">
                    <span>Publisher Mismatch: <strong className="text-rose-300">{threat.scoreBreakdown.identityMismatchScore}/30</strong></span>
                    <span>Lookalike Title/Bundle: <strong className="text-cyan-300">{threat.scoreBreakdown.lookalikeScore}/32</strong></span>
                    <span>Scam Description: <strong className="text-amber-300">{threat.scoreBreakdown.contentRiskScore}/25</strong></span>
                    <span>Dangerous Permissions: <strong className="text-purple-300">{threat.scoreBreakdown.visualSimilarityScore}/15</strong></span>
                  </div>
                  <span className="text-slate-500">Indexed: {new Date(threat.detectedAt).toLocaleTimeString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
