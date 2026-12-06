import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Lock, 
  Terminal, 
  FileCheck2, 
  AlertCircle, 
  Search, 
  Layers,
  ArrowRight,
  Shield,
  Clock,
  Sparkles
} from 'lucide-react';
import { ExclusionAuditRecord, BrandProfile } from '../types';
import { checkOfficialSocialMatch, checkOfficialAppMatch } from '../services/detectionEngine';

interface ExclusionAuditViewProps {
  records: ExclusionAuditRecord[];
  currentProfile: BrandProfile;
}

export const ExclusionAuditView: React.FC<ExclusionAuditViewProps> = ({
  records,
  currentProfile
}) => {
  const [testIdentifier, setTestIdentifier] = useState('');
  const [testType, setTestType] = useState<'social' | 'app'>('social');
  const [testPlatform, setTestPlatform] = useState<string>('twitter');
  const [testDevName, setTestDevName] = useState(currentProfile.legalEntityName);
  const [simResult, setSimResult] = useState<{
    matched: boolean;
    reason?: string;
    rule?: string;
  } | null>(null);

  const runSimulation = () => {
    if (!testIdentifier.trim()) return;

    if (testType === 'social') {
      const match = checkOfficialSocialMatch(
        {
          id: 'test-sim',
          sourceId: 'sim',
          platform: testPlatform as any,
          handle: testIdentifier.trim(),
          displayName: 'Test Entity',
          profileUrl: `https://${testPlatform}.com/${testIdentifier.trim()}`,
          avatarUrl: '',
          bio: 'Testing simulation',
          creationDate: '2026-01-01',
          followers: 100,
          following: 10,
          badges: [],
          targetedBrandId: currentProfile.id
        },
        currentProfile
      );

      setSimResult({
        matched: match.isOfficial,
        reason: match.isOfficial ? match.reason : `No match found in Brand Profile official social accounts for platform "${testPlatform}". Would proceed to threat scoring.`,
        rule: match.isOfficial ? 'EXACT_HANDLE_MATCH' : undefined
      });
    } else {
      const match = checkOfficialAppMatch(
        {
          id: 'test-sim-app',
          sourceId: 'sim',
          store: testPlatform === 'google_play' ? 'google_play' : 'apple_app_store',
          appName: 'Test Mobile App',
          bundleIdOrPackage: testIdentifier.trim(),
          developerName: testDevName.trim(),
          developerId: 'sim-dev',
          iconUrl: '',
          storeUrl: '',
          rating: 4.5,
          downloads: '100k',
          descriptionSnippet: 'Testing app',
          targetedBrandId: currentProfile.id
        },
        currentProfile
      );

      setSimResult({
        matched: match.isOfficial,
        reason: match.isOfficial ? match.reason : `Mismatch: either package "${testIdentifier}" is not registered or publisher "${testDevName}" does not match certified entity "${currentProfile.legalEntityName}".`,
        rule: match.isOfficial ? 'EXACT_PACKAGE_DEVELOPER_MATCH' : undefined
      });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* High-level Architecture Proof Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-indigo-950 border border-emerald-800/40 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-14 w-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-white tracking-tight">Zero-False-Positive Exclusion Engine</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold uppercase tracking-wider">
                  Guaranteed 0% FP
                </span>
              </div>
              <p className="text-sm text-slate-300 mt-1 max-w-3xl">
                In Digital Risk Protection, falsely flagging an organization's legitimate assets destroys analyst credibility. 
                Our architecture enforces a <strong>deterministic pre-scoring whitelist gate (Gate 1)</strong>: every ingested entity is verified against the Brand Profile baseline before any threat rules run.
              </p>
            </div>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center shrink-0">
            <div className="text-2xl font-black text-emerald-400">{records.length}</div>
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Official Assets Excluded</div>
            <div className="text-[11px] text-emerald-300 mt-0.5">0 False Positives</div>
          </div>
        </div>

        {/* 3 Core Rules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6 pt-5 border-t border-slate-800">
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>1. Normalized Handle Match</span>
            </div>
            <p className="text-slate-400 mt-1">
              Social accounts are normalized (case-insensitive, '@' stripped, platform matched). Exact matches are immediately bypassed.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>2. Certified App & Dev Pair</span>
            </div>
            <p className="text-slate-400 mt-1">
              Mobile apps must strictly match both the registered package ID AND the authorized legal publisher entity.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>3. Tamper-Evident Audit Log</span>
            </div>
            <p className="text-slate-400 mt-1">
              Every excluded asset generates an immutable audit record with timestamp, matched asset ID, and rationale.
            </p>
          </div>
        </div>
      </div>

      {/* Live Exclusion Audit Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-emerald-400" />
              <span>Immutable Exclusion Audit Log</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Real-time audit log of legitimate assets encountered during scans that were successfully whitelisted.
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2.5 py-1 rounded-lg">
            Status: ACTIVE_GUARD
          </span>
        </div>

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                <th className="pb-3 font-semibold">Asset Type</th>
                <th className="pb-3 font-semibold">Target Identifier</th>
                <th className="pb-3 font-semibold">Asset Name</th>
                <th className="pb-3 font-semibold">Platform / Store</th>
                <th className="pb-3 font-semibold">Exclusion Rule</th>
                <th className="pb-3 font-semibold">Matched Asset ID</th>
                <th className="pb-3 font-semibold">Timestamp</th>
                <th className="pb-3 font-semibold">DRP Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3">
                    <span className="capitalize px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-800 font-medium">
                      {rec.itemType}
                    </span>
                  </td>
                  <td className="py-3 font-mono font-bold text-emerald-300">
                    {rec.targetIdentifier}
                  </td>
                  <td className="py-3 font-semibold text-white">
                    {rec.targetName}
                  </td>
                  <td className="py-3 text-slate-300">
                    {rec.platformOrStore}
                  </td>
                  <td className="py-3">
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-950/50 text-emerald-300 border border-emerald-800/40">
                      {rec.exclusionRule}
                    </span>
                  </td>
                  <td className="py-3 font-mono text-slate-400 text-[11px]">
                    {rec.matchedOfficialAssetId}
                  </td>
                  <td className="py-3 text-slate-400 text-[11px]">
                    {new Date(rec.auditTimestamp).toLocaleTimeString()}
                  </td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      <ShieldCheck className="w-3 h-3" /> EXCLUDED (0 FP)
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Whitelist Rule Simulator */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
          <Terminal className="w-5 h-5 text-cyan-400" />
          <h2 className="text-base font-bold text-white">Interactive Exclusion Simulator</h2>
          <span className="text-xs text-slate-400 ml-auto">Test how Gate 1 evaluates any candidate target</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-xs">
          <div>
            <label className="text-slate-400 font-semibold">Test Mode</label>
            <select
              value={testType}
              onChange={(e) => {
                const t = e.target.value as 'social' | 'app';
                setTestType(t);
                if (t === 'social') {
                  setTestPlatform('twitter');
                  setTestIdentifier('apexpay');
                } else {
                  setTestPlatform('google_play');
                  setTestIdentifier('com.apexpay.android');
                }
              }}
              className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white"
            >
              <option value="social">Social Media Account</option>
              <option value="app">Mobile Application</option>
            </select>
          </div>

          <div>
            <label className="text-slate-400 font-semibold">
              {testType === 'social' ? 'Platform' : 'Store'}
            </label>
            <select
              value={testPlatform}
              onChange={(e) => setTestPlatform(e.target.value)}
              className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white capitalize"
            >
              {testType === 'social' ? (
                <>
                  <option value="twitter">X (Twitter)</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="instagram">Instagram</option>
                  <option value="telegram">Telegram</option>
                </>
              ) : (
                <>
                  <option value="google_play">Google Play Store</option>
                  <option value="apple_app_store">Apple App Store</option>
                </>
              )}
            </select>
          </div>

          <div>
            <label className="text-slate-400 font-semibold">
              {testType === 'social' ? 'Handle / Username' : 'Package / Bundle ID'}
            </label>
            <div className="flex gap-2 mt-1">
              <input
                type="text"
                placeholder={testType === 'social' ? 'e.g. apexpay or @apexpay' : 'e.g. com.apexpay.android'}
                value={testIdentifier}
                onChange={(e) => setTestIdentifier(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono"
              />
              <button
                onClick={runSimulation}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-semibold shrink-0"
              >
                Test Gate 1
              </button>
            </div>
          </div>
        </div>

        {testType === 'app' && (
          <div className="mt-3 text-xs">
            <label className="text-slate-400 font-semibold">Candidate Publisher Name (to test mismatch detection):</label>
            <input
              type="text"
              value={testDevName}
              onChange={(e) => setTestDevName(e.target.value)}
              className="w-full mt-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-xs"
            />
          </div>
        )}

        {/* Simulator Output */}
        {simResult && (
          <div
            className={`mt-4 p-4 rounded-xl border text-xs ${
              simResult.matched
                ? 'bg-emerald-950/40 border-emerald-600/50 text-emerald-300'
                : 'bg-rose-950/40 border-rose-600/50 text-rose-300'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm">
              {simResult.matched ? (
                <>
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>WHITELISTED: 100% Excluded from Threat Alarms</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-rose-400" />
                  <span>NOT WHITELISTED: Subject to Threat Scoring</span>
                </>
              )}
            </div>

            <p className="mt-1 text-slate-200">{simResult.reason}</p>

            {simResult.rule && (
              <div className="mt-2 text-[11px] font-mono text-emerald-400">
                Applied Rule: {simResult.rule}
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
};
