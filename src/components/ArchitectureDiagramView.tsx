import React, { useState } from 'react';
import { 
  Layers, 
  Database, 
  ShieldCheck, 
  ShieldAlert, 
  Cpu, 
  Wifi, 
  WifiOff, 
  FileText, 
  AlertTriangle, 
  CheckCircle, 
  ArrowDown, 
  ArrowRight,
  Sparkles,
  Server,
  RefreshCw,
  GitBranch,
  Lock
} from 'lucide-react';
import { DataSourceStatus } from '../types';

interface ArchitectureDiagramViewProps {
  dataSources: DataSourceStatus[];
  onToggleSourceStatus: (id: string) => void;
  onResetSources: () => void;
}

export const ArchitectureDiagramView: React.FC<ArchitectureDiagramViewProps> = ({
  dataSources,
  onToggleSourceStatus,
  onResetSources
}) => {
  const [selectedNode, setSelectedNode] = useState<string>('gate1');

  const nodeDetails: Record<string, { title: string; subtitle: string; description: string; math: string; guarantee: string }> = {
    sources: {
      title: 'Multi-Channel Ingestion & Fault Tolerance',
      subtitle: 'Public APIs, Search Scrapers & Listing Endpoints',
      description: 'Ingests raw records across social media networks and mobile app stores. Incorporates a Circuit Breaker pattern: if any endpoint experiences rate limits (429) or service outages (503), the source is marked degraded or offline, logs an informative warning, and the pipeline continues uninterrupted.',
      math: 'FaultTolerance(S) = S_active / S_total; PipelineStatus = Success iff |S_active| ≥ 1',
      guarantee: 'Graceful degradation: single source failures never crash the analysis pipeline.'
    },
    brandProfile: {
      title: 'Brand Profile Ground Truth Baseline',
      subtitle: 'Authoritative Digital Asset Registry',
      description: 'Stores verified legal corporate entity, brand trademarks, aliases, verified social media handles, official bundle identifiers, and certified publisher names. Drives both threat detection criteria and the exclusion whitelist.',
      math: 'GroundTruth = { Entity_legal, Brand_name, Aliases[], OfficialSocial[], OfficialApps[] }',
      guarantee: 'Defines the single source of truth for legitimate digital presence.'
    },
    gate1: {
      title: 'Gate 1: Zero-FP Whitelist & Exclusion Engine',
      subtitle: 'Authoritative Pre-Scoring Filtering Layer',
      description: 'The critical DRP defense against analyst false alarms. Evaluated BEFORE any threat scoring logic. Performs normalized exact matching on handles, canonical URLs, and mobile bundle ID + developer pairings. Any match is immediately rerouted to the Immutable Exclusion Audit Log with Risk Score = 0.',
      math: 'isExcluded(candidate) = (candidate.handle == official.handle ∧ platform_match) ∨ (candidate.bundle == official.bundle ∧ candidate.dev == official.legal_dev)',
      guarantee: 'Mathematically guaranteed 0% False Positive rate on legitimate brand assets.'
    },
    lookalike: {
      title: 'Gate 2: Multi-Vector Look-alike Detection',
      subtitle: 'Homoglyphs, Typosquatting & Affix Squatting',
      description: 'Detects visually deceptive substitutions (e.g. Cyrillic "а" U+0430 for Latin "a"), Levenshtein distance 1-2 typos, and deceptive lures (e.g. "apexpay_helpdesk", "apexxpay_airdrop"). Normalizes character swaps and separates legitimate brand tokens.',
      math: 'Sim_score = max(HomoglyphCanonical(c, b), 1 - Levenshtein(c, b)/len(max), AffixSquattingScore(c))',
      guarantee: 'Catches sophisticated Unicode homoglyphs and typosquatters without flagging generic dictionary words.'
    },
    roguePublisher: {
      title: 'Gate 3: App Store Rogue Publisher Mismatch',
      subtitle: 'Developer Identity & Entity Cross-Verification',
      description: 'The primary app store threat vector. Checks if an application reusing brand names or assets is published by an entity other than the certified corporate entity registered in the Brand Profile. Flags uncertified third-party developers.',
      math: 'PublisherRisk = (NameSimilarity > 0.65 ∧ CandidateDev ≠ LegalEntityName) ? 30 : 0',
      guarantee: 'Immediately catches trojanized clones and fake companion apps published by bad actors.'
    },
    threatIntel: {
      title: 'Gate 4: Content Phishing & Scam Heuristics',
      subtitle: 'Bio Lures, Dangerous Permissions & Seed Harvesting',
      description: 'Parses social bios and mobile app descriptions for high-risk phishing indicators: "seed phrase", "12-word recovery", "instant loan without credit check", "WhatsApp support desk", and dangerous Android permissions (READ_SMS, SYSTEM_ALERT_WINDOW).',
      math: 'ContentRisk = min(25, count(PhishingKeywords) × 8) + PermissionsWeight',
      guarantee: 'Provides verbatim, explainable evidence triggers for every flagged item.'
    },
    scoring: {
      title: 'Composite Risk Scoring Matrix & Classifier',
      subtitle: '4-Vector Decomposition (0 to 100 Scale)',
      description: 'Synthesizes scores from Lookalike (35 max), Identity Mismatch (30 max), Phishing Content (25 max), and Visual/Badge Spoofing (20 max). Classifies threats into Critical (≥75), High (55-74), Medium (35-54), and Low (<35).',
      math: 'TotalRisk = min(100, Lookalike + IdentityMismatch + PhishingContent + VisualSpoofing)',
      guarantee: 'Transparent explainability with complete component breakdown.'
    },
    triage: {
      title: 'Triage & Legal Takedown Dispatch',
      subtitle: 'RFC DMCA & Store Notice Auto-Generator',
      description: 'Enables analysts to investigate with side-by-side comparisons, update workflow status, and generate pre-formatted DMCA copyright and trademark infringement complaints ready for direct submission to platform trust & safety teams.',
      math: 'TakedownPackage = GenerateNotice(EvidenceLog, MatchedGroundTruth, InfringingItem)',
      guarantee: 'Accelerates threat takedown turnaround from hours to seconds.'
    }
  };

  const activeDetail = nodeDetails[selectedNode] || nodeDetails.gate1;

  return (
    <div className="space-y-6">
      
      {/* Overview Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-6 h-6 text-cyan-400" />
              <h1 className="text-xl font-bold text-white tracking-tight">System Architecture & Pipeline Flow</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-semibold">
                Interactive Spec
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-3xl">
              Visual architectural blueprint showing data ingestion, fault tolerance graceful degradation, the Gate 1 exclusion shield (0 false positives), multi-vector threat detection gates, and triage dispatch.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Click any component below to view technical specification.</span>
          </div>
        </div>
      </div>

      {/* Fault Tolerance & Data Source Resilience Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-emerald-400" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Data Sources & Fault-Tolerance Resilience Controller
            </h2>
          </div>
          <button
            onClick={onResetSources}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" /> Reset All Online
          </button>
        </div>

        <p className="text-xs text-slate-400">
          Test graceful degradation: toggle any feed offline. The pipeline continues processing remaining feeds seamlessly and flags the unavailable source without throwing errors.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {dataSources.map((source) => {
            const isOnline = source.status === 'online';

            return (
              <div
                key={source.id}
                className={`p-3.5 rounded-xl border transition-all text-xs flex flex-col justify-between ${
                  isOnline
                    ? 'bg-slate-950/80 border-slate-800'
                    : 'bg-rose-950/20 border-rose-800/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">{source.name}</span>
                    <button
                      onClick={() => onToggleSourceStatus(source.id)}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-colors ${
                        isOnline
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/40 hover:bg-emerald-900'
                          : 'bg-rose-950 text-rose-300 border border-rose-800/40 hover:bg-rose-900'
                      }`}
                    >
                      {isOnline ? 'Online (Click to Fail)' : 'Offline (Simulated)'}
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-400 mt-1.5 leading-snug">
                    {source.coverage}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>Latency: {isOnline ? `${source.latencyMs}ms` : 'TIMEOUT'}</span>
                  <span>Processed: {source.itemsProcessed.toLocaleString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Visual Pipeline Flowchart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-cyan-400" />
          <span>Interactive End-to-End Pipeline Blueprint</span>
        </h2>

        <div className="space-y-4">
          
          {/* Row 1: Inputs & Ground Truth */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Box 1: Sources */}
            <div
              onClick={() => setSelectedNode('sources')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedNode === 'sources'
                  ? 'bg-cyan-950/40 border-cyan-500 ring-2 ring-cyan-500/30'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-wider">
                <Server className="w-4 h-4" /> Step 1: Ingestion Feeds
              </div>
              <h3 className="font-bold text-white text-sm mt-1">Multi-Channel Data Feeds</h3>
              <p className="text-xs text-slate-400 mt-1">
                Twitter/X, LinkedIn, Instagram, Telegram, Google Play & Apple App Store. Built with circuit breakers for graceful degradation.
              </p>
            </div>

            {/* Box 2: Brand Profile */}
            <div
              onClick={() => setSelectedNode('brandProfile')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedNode === 'brandProfile'
                  ? 'bg-cyan-950/40 border-cyan-500 ring-2 ring-cyan-500/30'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
                <Database className="w-4 h-4" /> Step 2: Ground Truth
              </div>
              <h3 className="font-bold text-white text-sm mt-1">Authoritative Brand Profile</h3>
              <p className="text-xs text-slate-400 mt-1">
                Certified legal entity name, official handles, bundle IDs, aliases, and executive names. Acts as detection guide & whitelist baseline.
              </p>
            </div>

          </div>

          {/* Convergence arrow */}
          <div className="flex justify-center text-cyan-400">
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </div>

          {/* Row 2: GATE 1 (Crucial Exclusion Engine) */}
          <div
            onClick={() => setSelectedNode('gate1')}
            className={`p-5 rounded-2xl border cursor-pointer transition-all relative overflow-hidden ${
              selectedNode === 'gate1'
                ? 'bg-emerald-950/50 border-emerald-500 ring-2 ring-emerald-500/40'
                : 'bg-slate-950 border-emerald-800/40 hover:border-emerald-600'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span>Gate 1: Pre-Scoring Whitelist & Exclusion Shield (Zero False Positives)</span>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 self-start sm:self-auto">
                Guaranteed 0% FP
              </span>
            </div>

            <h3 className="font-bold text-white text-base mt-2">
              Deterministic Official Asset Whitelist Verification
            </h3>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Checks candidate against official social handles and official bundle ID + certified developer pairs. 
              <strong> If Matched:</strong> Instantly bypasses threat scoring, assigns Risk Score = 0, and records immutable entry in the Exclusion Audit Log.
            </p>

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-3 border-t border-emerald-900/40">
              <div className="bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-800/40 text-emerald-200">
                <strong>MATCH:</strong> Official Account / Certified App → Rerouted to Exclusion Audit Log (0 Alarms).
              </div>
              <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-slate-300">
                <strong>NO MATCH:</strong> Proceed to Threat Detection & Heuristic Scoring Gates ↓
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center text-slate-500">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* Row 3: Detection Gates (Gates 2, 3, 4) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            
            <div
              onClick={() => setSelectedNode('lookalike')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedNode === 'lookalike'
                  ? 'bg-purple-950/40 border-purple-500 ring-2 ring-purple-500/30'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="text-purple-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Gate 2: Look-alike
              </div>
              <h4 className="font-bold text-white text-xs mt-1">Homoglyphs & Variations</h4>
              <p className="text-[11px] text-slate-400 mt-1">
                Cyrillic character swaps, Levenshtein distance, affix squatting (_support, _claim).
              </p>
            </div>

            <div
              onClick={() => setSelectedNode('roguePublisher')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedNode === 'roguePublisher'
                  ? 'bg-amber-950/40 border-amber-500 ring-2 ring-amber-500/30'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="text-amber-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> Gate 3: Rogue Publisher
              </div>
              <h4 className="font-bold text-white text-xs mt-1">Publisher & VIP Mismatch</h4>
              <p className="text-[11px] text-slate-400 mt-1">
                Apps claiming brand names under unverified developer entities & VIP impersonators.
              </p>
            </div>

            <div
              onClick={() => setSelectedNode('threatIntel')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedNode === 'threatIntel'
                  ? 'bg-rose-950/40 border-rose-500 ring-2 ring-rose-500/30'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="text-rose-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" /> Gate 4: Scam Heuristics
              </div>
              <h4 className="font-bold text-white text-xs mt-1">Phishing & Permissions</h4>
              <p className="text-[11px] text-slate-400 mt-1">
                Bio scam triggers, seed phrase lures, dangerous permissions (READ_SMS).
              </p>
            </div>

          </div>

          {/* Arrow */}
          <div className="flex justify-center text-slate-500">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* Row 4: Synthesis & Output */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div
              onClick={() => setSelectedNode('scoring')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedNode === 'scoring'
                  ? 'bg-cyan-950/40 border-cyan-500 ring-2 ring-cyan-500/30'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="text-cyan-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Cpu className="w-4 h-4" /> Step 5: Scoring Matrix
              </div>
              <h3 className="font-bold text-white text-sm mt-1">0-100 Composite Risk Engine</h3>
              <p className="text-xs text-slate-400 mt-1">
                Calculates weighted score breakdown (Lookalike, Publisher, Content, Visual) & classifies into Critical/High/Medium/Low.
              </p>
            </div>

            <div
              onClick={() => setSelectedNode('triage')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedNode === 'triage'
                  ? 'bg-purple-950/40 border-purple-500 ring-2 ring-purple-500/30'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="text-purple-400 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4" /> Step 6: Triage & Action
              </div>
              <h3 className="font-bold text-white text-sm mt-1">Legal Takedown Dispatch</h3>
              <p className="text-xs text-slate-400 mt-1">
                Generates RFC DMCA complaints, store delisting requests, and preserves case state.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* Selected Node Technical Deep Dive Card */}
      <div className="bg-slate-950 border border-cyan-800/40 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">
              Component Specification
            </span>
            <h3 className="text-lg font-bold text-white mt-0.5">{activeDetail.title}</h3>
            <p className="text-xs text-slate-400">{activeDetail.subtitle}</p>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/40 px-3 py-1 rounded-lg">
            Specification: ACTIVE
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed font-sans">
          {activeDetail.description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
            <span className="text-slate-400 font-semibold block mb-1">Mathematical / Algorithmic Formulation:</span>
            <code className="text-cyan-300 font-mono text-[11px] block bg-slate-950 p-2 rounded-lg border border-slate-800">
              {activeDetail.math}
            </code>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
            <span className="text-slate-400 font-semibold block mb-1">System Operational Guarantee:</span>
            <p className="text-emerald-300 font-medium text-[11px] bg-emerald-950/40 p-2 rounded-lg border border-emerald-800/40">
              {activeDetail.guarantee}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
