import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  Globe, 
  Smartphone, 
  Share2, 
  UserCheck, 
  Key, 
  ExternalLink,
  Sparkles,
  Info
} from 'lucide-react';
import { BrandProfile, OfficialSocialAccount, OfficialMobileApp, Platform, AppStore } from '../types';

interface BrandProfileViewProps {
  currentProfile: BrandProfile;
  onUpdateProfile: (updated: BrandProfile) => void;
  onResetPreset: () => void;
}

export const BrandProfileView: React.FC<BrandProfileViewProps> = ({
  currentProfile,
  onUpdateProfile,
  onResetPreset
}) => {
  const [profile, setProfile] = useState<BrandProfile>(currentProfile);
  const [newAlias, setNewAlias] = useState('');
  const [newKeyword, setNewKeyword] = useState('');
  const [newExecutive, setNewExecutive] = useState('');

  // New Social Account Modal/Form state
  const [showAddSocial, setShowAddSocial] = useState(false);
  const [newSocial, setNewSocial] = useState<Partial<OfficialSocialAccount>>({
    platform: 'twitter',
    handle: '',
    displayName: '',
    url: '',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    verified: true,
    followerCount: 10000,
    officialNotes: 'Official company verified handle'
  });

  // New Mobile App Modal/Form state
  const [showAddApp, setShowAddApp] = useState(false);
  const [newApp, setNewApp] = useState<Partial<OfficialMobileApp>>({
    store: 'google_play',
    appName: '',
    bundleIdOrPackage: '',
    officialDeveloperName: profile.legalEntityName,
    officialDeveloperId: 'pub-org-id',
    iconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    storeUrl: '',
    category: 'Finance'
  });

  // Keep local state in sync when prop changes
  React.useEffect(() => {
    setProfile(currentProfile);
  }, [currentProfile]);

  const handleSave = () => {
    onUpdateProfile(profile);
  };

  // Live Validation Rules
  const validationIssues: { type: 'error' | 'warning' | 'success'; message: string }[] = [];

  if (!profile.brandName.trim()) {
    validationIssues.push({ type: 'error', message: 'Brand name cannot be blank.' });
  }
  if (!profile.legalEntityName.trim()) {
    validationIssues.push({ type: 'error', message: 'Legal entity name is required for publisher mismatch validation.' });
  }
  if (profile.officialSocialAccounts.length === 0) {
    validationIssues.push({ type: 'warning', message: 'No official social media accounts registered. Impersonation detection will lack whitelist baseline.' });
  }
  if (profile.officialMobileApps.length === 0) {
    validationIssues.push({ type: 'warning', message: 'No official mobile applications registered. Rogue publisher checks will be disabled.' });
  }

  // Validate bundle IDs
  profile.officialMobileApps.forEach(app => {
    const isReverseDns = /^[a-zA-Z0-9_]+(\.[a-zA-Z0-9_]+)+$/.test(app.bundleIdOrPackage);
    if (!isReverseDns) {
      validationIssues.push({
        type: 'warning',
        message: `App "${app.appName}" package identifier "${app.bundleIdOrPackage}" should follow reverse DNS format (e.g. com.brand.app).`
      });
    }
  });

  if (validationIssues.length === 0) {
    validationIssues.push({
      type: 'success',
      message: 'Brand Profile integrity verified. Ground truth and 0-FP whitelist are actively protecting the pipeline.'
    });
  }

  // Handlers for adding/removing items
  const addAlias = () => {
    if (newAlias.trim() && !profile.aliases.includes(newAlias.trim())) {
      const updated = { ...profile, aliases: [...profile.aliases, newAlias.trim()] };
      setProfile(updated);
      onUpdateProfile(updated);
      setNewAlias('');
    }
  };

  const removeAlias = (alias: string) => {
    const updated = { ...profile, aliases: profile.aliases.filter(a => a !== alias) };
    setProfile(updated);
    onUpdateProfile(updated);
  };

  const addKeyword = () => {
    if (newKeyword.trim() && !profile.keywords.includes(newKeyword.trim())) {
      const updated = { ...profile, keywords: [...profile.keywords, newKeyword.trim()] };
      setProfile(updated);
      onUpdateProfile(updated);
      setNewKeyword('');
    }
  };

  const removeKeyword = (kw: string) => {
    const updated = { ...profile, keywords: profile.keywords.filter(k => k !== kw) };
    setProfile(updated);
    onUpdateProfile(updated);
  };

  const addExecutive = () => {
    if (newExecutive.trim() && !profile.executiveNames.includes(newExecutive.trim())) {
      const updated = { ...profile, executiveNames: [...profile.executiveNames, newExecutive.trim()] };
      setProfile(updated);
      onUpdateProfile(updated);
      setNewExecutive('');
    }
  };

  const removeExecutive = (exec: string) => {
    const updated = { ...profile, executiveNames: profile.executiveNames.filter(e => e !== exec) };
    setProfile(updated);
    onUpdateProfile(updated);
  };

  const submitNewSocial = () => {
    if (!newSocial.handle || !newSocial.displayName) return;
    const cleanHandle = newSocial.handle.replace(/^@/, '').trim();
    const cleanUrl = newSocial.url?.trim() || `https://${newSocial.platform}.com/${cleanHandle}`;

    const account: OfficialSocialAccount = {
      id: `soc-${Date.now()}`,
      platform: (newSocial.platform as Platform) || 'twitter',
      handle: cleanHandle,
      displayName: newSocial.displayName.trim(),
      url: cleanUrl,
      avatarUrl: newSocial.avatarUrl || profile.logoUrl,
      verified: !!newSocial.verified,
      followerCount: Number(newSocial.followerCount) || 5000,
      officialNotes: newSocial.officialNotes || 'Verified company account'
    };

    const updated = {
      ...profile,
      officialSocialAccounts: [...profile.officialSocialAccounts, account]
    };
    setProfile(updated);
    onUpdateProfile(updated);
    setShowAddSocial(false);
  };

  const removeSocial = (id: string) => {
    const updated = {
      ...profile,
      officialSocialAccounts: profile.officialSocialAccounts.filter(s => s.id !== id)
    };
    setProfile(updated);
    onUpdateProfile(updated);
  };

  const submitNewApp = () => {
    if (!newApp.appName || !newApp.bundleIdOrPackage) return;
    const cleanPackage = newApp.bundleIdOrPackage.trim().toLowerCase();
    const app: OfficialMobileApp = {
      id: `app-${Date.now()}`,
      store: (newApp.store as AppStore) || 'google_play',
      appName: newApp.appName.trim(),
      bundleIdOrPackage: cleanPackage,
      officialDeveloperName: (newApp.officialDeveloperName || profile.legalEntityName).trim(),
      officialDeveloperId: newApp.officialDeveloperId || 'pub-verified',
      iconUrl: newApp.iconUrl || profile.logoUrl,
      storeUrl: newApp.storeUrl || `https://store.example.com/${cleanPackage}`,
      category: newApp.category || 'Finance',
      officialNotes: newApp.officialNotes || 'Certified store release'
    };

    const updated = {
      ...profile,
      officialMobileApps: [...profile.officialMobileApps, app]
    };
    setProfile(updated);
    onUpdateProfile(updated);
    setShowAddApp(false);
  };

  const removeApp = (id: string) => {
    const updated = {
      ...profile,
      officialMobileApps: profile.officialMobileApps.filter(a => a.id !== id)
    };
    setProfile(updated);
    onUpdateProfile(updated);
  };

  return (
    <div className="space-y-6">
      {/* Overview & Purpose Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 border border-slate-700/80 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-cyan-600/20 border border-cyan-400/30 flex items-center justify-center p-1 overflow-hidden shrink-0">
              <img 
                src={profile.logoUrl} 
                alt={profile.brandName} 
                className="h-full w-full object-cover rounded-xl"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-white tracking-tight">{profile.brandName}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Authoritative Ground Truth
                </span>
              </div>
              <p className="text-sm text-slate-300 mt-1">
                Legal Entity: <span className="font-semibold text-white">{profile.legalEntityName}</span> • Domain: <span className="text-cyan-300">{profile.primaryDomain}</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">
                The Brand Profile acts as the dual engine: it <strong className="text-cyan-300">guides lookalike detection</strong> across channels while simultaneously serving as the <strong className="text-emerald-300">strict exclusion whitelist</strong> guaranteeing zero false positives on official assets.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onResetPreset}
              className="px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors"
            >
              Reset to Preset
            </button>
          </div>
        </div>

        {/* Validation Status Bar */}
        <div className="mt-5 pt-4 border-t border-slate-700/60 flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
            <Info className="w-3.5 h-3.5" /> Profile Validation:
          </span>
          {validationIssues.map((issue, idx) => (
            <div
              key={idx}
              className={`text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5 border font-medium ${
                issue.type === 'error'
                  ? 'bg-rose-950/40 text-rose-300 border-rose-600/40'
                  : issue.type === 'warning'
                  ? 'bg-amber-950/40 text-amber-300 border-amber-600/40'
                  : 'bg-emerald-950/40 text-emerald-300 border-emerald-600/40'
              }`}
            >
              {issue.type === 'error' ? (
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
              ) : issue.type === 'warning' ? (
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              )}
              <span>{issue.message}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Core Brand Info & Identifiers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Core Profile Parameters */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <Building2 className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Corporate Identity</h2>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-slate-400">Brand Name</label>
              <input
                type="text"
                value={profile.brandName}
                onChange={(e) => {
                  const updated = { ...profile, brandName: e.target.value };
                  setProfile(updated);
                  onUpdateProfile(updated);
                }}
                className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400">Legal Entity Name (Official Publisher)</label>
              <input
                type="text"
                value={profile.legalEntityName}
                onChange={(e) => {
                  const updated = { ...profile, legalEntityName: e.target.value };
                  setProfile(updated);
                  onUpdateProfile(updated);
                }}
                className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:border-cyan-500 focus:outline-none"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Critical for App Store Rogue Publisher detection. Apps claiming this brand under different publishers are flagged immediately.
              </p>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400">Primary Domain</label>
              <div className="flex items-center gap-1.5 mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2">
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                <input
                  type="text"
                  value={profile.primaryDomain}
                  onChange={(e) => {
                    const updated = { ...profile, primaryDomain: e.target.value };
                    setProfile(updated);
                    onUpdateProfile(updated);
                  }}
                  className="w-full bg-transparent text-sm text-cyan-300 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400">Official Logo URL</label>
              <input
                type="text"
                value={profile.logoUrl}
                onChange={(e) => {
                  const updated = { ...profile, logoUrl: e.target.value };
                  setProfile(updated);
                  onUpdateProfile(updated);
                }}
                className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-300 focus:border-cyan-500 focus:outline-none font-mono"
              />
            </div>
          </div>
        </div>

        {/* Aliases & Trademarks */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Brand Aliases & Keywords</h2>
            </div>
            <span className="text-xs text-slate-500">{profile.aliases.length} aliases</span>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400">Registered Aliases / Abbreviations</label>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {profile.aliases.map((alias) => (
                <span
                  key={alias}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-800 text-xs text-cyan-300 border border-slate-700"
                >
                  {alias}
                  <button
                    onClick={() => removeAlias(alias)}
                    className="text-slate-400 hover:text-rose-400 ml-1"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                placeholder="Add alias (e.g. ApexWallet)"
                value={newAlias}
                onChange={(e) => setNewAlias(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addAlias()}
                className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={addAlias}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white rounded-lg border border-slate-700"
              >
                Add
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800">
            <label className="text-xs font-semibold text-slate-400">Target Industry Keywords</label>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {profile.keywords.map((kw) => (
                <span
                  key={kw}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950 text-[11px] text-slate-300 border border-slate-800"
                >
                  #{kw}
                  <button
                    onClick={() => removeKeyword(kw)}
                    className="text-slate-500 hover:text-rose-400 ml-1"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                placeholder="Add keyword (e.g. payments)"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addKeyword()}
                className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={addKeyword}
                className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white rounded-lg border border-slate-700"
              >
                Add
              </button>
            </div>
          </div>
        </div>

        {/* Executive / VIP Identities */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-purple-400" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">Executive / VIP Protection</h2>
            </div>
            <span className="text-xs text-purple-400 font-semibold">{profile.executiveNames.length} VIPs</span>
          </div>

          <p className="text-xs text-slate-400">
            Monitors for VIP executive impersonation across social platforms (fake CEO accounts offering crypto deals, fake hiring managers, phishing baits).
          </p>

          <div className="space-y-2">
            {profile.executiveNames.map((exec) => (
              <div
                key={exec}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs"
              >
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-purple-500/20 text-purple-300 font-bold flex items-center justify-center text-xs">
                    {exec.charAt(0)}
                  </div>
                  <span className="font-semibold text-slate-200">{exec}</span>
                </div>
                <button
                  onClick={() => removeExecutive(exec)}
                  className="text-slate-500 hover:text-rose-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-2 pt-2">
            <input
              type="text"
              placeholder="e.g. John Doe (CEO)"
              value={newExecutive}
              onChange={(e) => setNewExecutive(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addExecutive()}
              className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
            <button
              onClick={addExecutive}
              className="px-2.5 py-1.5 bg-purple-900/60 hover:bg-purple-800 text-xs font-medium text-purple-200 rounded-lg border border-purple-700"
            >
              Add VIP
            </button>
          </div>
        </div>

      </div>

      {/* Official Social Media Assets (Whitelist Baseline) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Share2 className="w-5 h-5 text-cyan-400" />
              <h2 className="text-base font-bold text-white">Official Social Media Accounts</h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                Guaranteed Whitelist (0 False Positives)
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Registered official handles will NEVER be flagged by the monitoring pipeline. Exact handle and platform matches are automatically excluded and logged to the exclusion audit trail.
            </p>
          </div>
          <button
            onClick={() => setShowAddSocial(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold shadow-md transition-all self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Official Account</span>
          </button>
        </div>

        {/* Social Accounts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {profile.officialSocialAccounts.map((acc) => (
            <div
              key={acc.id}
              className="bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl p-4 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={acc.avatarUrl}
                      alt={acc.handle}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-500/40"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-white">{acc.displayName}</span>
                        {acc.verified && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400/20" />
                        )}
                      </div>
                      <span className="text-xs text-slate-400 font-mono">@{acc.handle}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeSocial(acc.id)}
                    className="text-slate-600 hover:text-rose-400 p-1"
                    title="Remove asset"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                  <span className="capitalize font-medium text-slate-300 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                    {acc.platform}
                  </span>
                  <span>{acc.followerCount.toLocaleString()} followers</span>
                </div>

                {acc.officialNotes && (
                  <p className="text-[11px] text-slate-500 mt-2 italic bg-slate-900/50 p-2 rounded-lg border border-slate-900">
                    {acc.officialNotes}
                  </p>
                )}
              </div>

              <div className="mt-3 pt-3 border-t border-slate-900 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Whitelisted
                </span>
                <a
                  href={acc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-400 hover:underline flex items-center gap-1 text-[11px]"
                >
                  View Profile <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Official Mobile Applications (App Store Whitelist Baseline) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-cyan-400" />
              <h2 className="text-base font-bold text-white">Official Mobile Applications</h2>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold">
                Publisher Whitelist Baseline
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Authoritative mobile apps certified by the organization. Any store app mimicking this name under a DIFFERENT developer name will trigger a Rogue Publisher Alert.
            </p>
          </div>
          <button
            onClick={() => setShowAddApp(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold shadow-md transition-all self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Official App</span>
          </button>
        </div>

        {/* Mobile Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {profile.officialMobileApps.map((app) => (
            <div
              key={app.id}
              className="bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl p-4 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <img
                      src={app.iconUrl}
                      alt={app.appName}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-500/40 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{app.appName}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">
                          {app.bundleIdOrPackage}
                        </span>
                        <span className="text-[11px] uppercase font-semibold px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                          {app.store === 'google_play' ? 'Google Play' : 'App Store'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => removeApp(app.id)}
                    className="text-slate-600 hover:text-rose-400 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="mt-3 bg-slate-900/60 p-3 rounded-lg border border-slate-900 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Certified Publisher:</span>
                    <span className="font-semibold text-emerald-300">{app.officialDeveloperName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Category:</span>
                    <span className="text-slate-200">{app.category}</span>
                  </div>
                  {app.officialNotes && (
                    <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-800/60 italic">
                      {app.officialNotes}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-900 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Whitelisted (Zero FP Guaranteed)
                </span>
                <a
                  href={app.storeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-cyan-400 hover:underline flex items-center gap-1 text-[11px]"
                >
                  View Listing <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Social Modal */}
      {showAddSocial && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-base font-bold text-white mb-4">Add Official Social Media Account</h3>
            
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 font-semibold">Platform</label>
                <select
                  value={newSocial.platform}
                  onChange={(e) => setNewSocial({ ...newSocial, platform: e.target.value as Platform })}
                  className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white"
                >
                  <option value="twitter">X (Twitter)</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="instagram">Instagram</option>
                  <option value="telegram">Telegram</option>
                  <option value="youtube">YouTube</option>
                  <option value="facebook">Facebook</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 font-semibold">Handle (without @)</label>
                <input
                  type="text"
                  placeholder="e.g. apexpay"
                  value={newSocial.handle}
                  onChange={(e) => setNewSocial({ ...newSocial, handle: e.target.value })}
                  className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 font-semibold">Display Name</label>
                <input
                  type="text"
                  placeholder="e.g. Apex Pay Official"
                  value={newSocial.displayName}
                  onChange={(e) => setNewSocial({ ...newSocial, displayName: e.target.value })}
                  className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 font-semibold">Profile URL (optional)</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={newSocial.url}
                  onChange={(e) => setNewSocial({ ...newSocial, url: e.target.value })}
                  className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 font-semibold">Followers</label>
                <input
                  type="number"
                  value={newSocial.followerCount}
                  onChange={(e) => setNewSocial({ ...newSocial, followerCount: Number(e.target.value) })}
                  className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setShowAddSocial(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs"
              >
                Cancel
              </button>
              <button
                onClick={submitNewSocial}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold"
              >
                Save & Whitelist
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add App Modal */}
      {showAddApp && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-base font-bold text-white mb-4">Add Official Mobile Application</h3>
            
            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 font-semibold">App Store</label>
                <select
                  value={newApp.store}
                  onChange={(e) => setNewApp({ ...newApp, store: e.target.value as AppStore })}
                  className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white"
                >
                  <option value="google_play">Google Play Store (Android)</option>
                  <option value="apple_app_store">Apple App Store (iOS)</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 font-semibold">App Name</label>
                <input
                  type="text"
                  placeholder="e.g. Apex Pay: Mobile Wallet"
                  value={newApp.appName}
                  onChange={(e) => setNewApp({ ...newApp, appName: e.target.value })}
                  className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 font-semibold">Bundle ID / Package Name (Reverse DNS)</label>
                <input
                  type="text"
                  placeholder="e.g. com.apexpay.android"
                  value={newApp.bundleIdOrPackage}
                  onChange={(e) => setNewApp({ ...newApp, bundleIdOrPackage: e.target.value })}
                  className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="text-slate-400 font-semibold">Certified Publisher / Developer Name</label>
                <input
                  type="text"
                  value={newApp.officialDeveloperName}
                  onChange={(e) => setNewApp({ ...newApp, officialDeveloperName: e.target.value })}
                  className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Matches your legal corporate entity for rogue publisher checks.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setShowAddApp(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs"
              >
                Cancel
              </button>
              <button
                onClick={submitNewApp}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold"
              >
                Save & Whitelist
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
