import React, { useState } from 'react';
import { 
  X, 
  ShieldAlert, 
  ShieldCheck, 
  AlertOctagon, 
  AlertTriangle, 
  ExternalLink, 
  Copy, 
  Check, 
  FileText, 
  Building, 
  Terminal, 
  Sparkles,
  ArrowRight,
  Clock,
  Send
} from 'lucide-react';
import { DetectionItem, BrandProfile, TriageStatus } from '../types';

interface ThreatDetailModalProps {
  threat: DetectionItem;
  currentProfile: BrandProfile;
  onClose: () => void;
  onUpdateStatus: (id: string, status: TriageStatus) => void;
}

export const ThreatDetailModal: React.FC<ThreatDetailModalProps> = ({
  threat,
  currentProfile,
  onClose,
  onUpdateStatus
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'comparison' | 'takedown'>('overview');
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<TriageStatus>(threat.triageStatus);

  const isSocial = threat.type === 'social';

  // Find matching official asset for side-by-side comparison
  const matchedOfficialSocial = isSocial
    ? currentProfile.officialSocialAccounts.find(a => a.platform === threat.platform) || currentProfile.officialSocialAccounts[0]
    : null;

  const matchedOfficialApp = !isSocial
    ? currentProfile.officialMobileApps.find(a => a.store === threat.store) || currentProfile.officialMobileApps[0]
    : null;

  // Generate automated RFC/DMCA/Store takedown request notice
  const generateTakedownNotice = () => {
    const timestamp = new Date().toISOString();
    if (isSocial) {
      return `FORMAL NOTICE OF BRAND IMPERSONATION & TRADEMARK INFRINGEMENT

Date: ${timestamp}
To: Trust & Safety / Legal Operations at ${threat.platform.toUpperCase()}
From: Brand Protection Unit, ${currentProfile.legalEntityName}
Reference Incident ID: DRP-SOC-${threat.id}

1. TARGET INFRINGING ASSET
- Platform: ${threat.platform.toUpperCase()}
- Impersonating Handle: @${threat.handle}
- Display Name: "${threat.displayName}"
- Profile URL: ${threat.profileUrl}
- Threat Classification: ${threat.threatCategory}
- Risk Score: ${threat.riskScore}/100 (Severity: ${threat.severity.toUpperCase()})

2. LEGITIMATE TRADEMARK OWNER & OFFICIAL ASSET
- Legal Entity: ${currentProfile.legalEntityName}
- Brand Name / Trademark: "${currentProfile.brandName}" (Aliases: ${currentProfile.aliases.join(', ')})
- Authorized Official Handle: @${matchedOfficialSocial?.handle || currentProfile.officialSocialAccounts[0]?.handle}
- Official Website: https://${currentProfile.primaryDomain}

3. EVIDENCE OF IMPERSONATION & HARMFUL ACTIVITY
${threat.flaggedReasons.map((r, i) => `[${i + 1}] ${r}`).join('\n')}

Lookalike Techniques Detected:
${threat.lookalikeDetails.map(d => `- Technique: ${d.technique.toUpperCase()} | Score: ${Math.round(d.similarityScore * 100)}% | Details: ${d.explanation}`).join('\n')}

4. DEMAND FOR REMOVAL
The subject profile is deceiving consumers by adopting our registered trade dress, logo, and brand markers to perpetrate deceptive activities. We hereby request the immediate suspension of this account pursuant to platform Terms of Service.

Authorized Signature:
Brand Risk Intelligence Operations
${currentProfile.legalEntityName}
Email: legal-takedown@${currentProfile.primaryDomain}`;
    } else {
      return `INTELLECTUAL PROPERTY & MALICIOUS APPLICATION TAKEDOWN REQUEST

Date: ${timestamp}
To: ${threat.store === 'google_play' ? 'Google Play App Review & Legal Support' : 'Apple App Store Legal & Trademark Enforcement'}
From: Intellectual Property & Security Counsel, ${currentProfile.legalEntityName}
Reference Incident ID: DRP-APP-${threat.id}

1. TARGET INFRINGING APPLICATION
- Store: ${threat.store === 'google_play' ? 'Google Play Store' : 'Apple App Store'}
- Application Title: "${threat.appName}"
- Package / Bundle Identifier: ${threat.bundleIdOrPackage}
- Listed Unauthorized Developer: "${threat.developerName}" (ID: ${threat.developerId})
- Store URL: ${threat.storeUrl}
- Threat Classification: ${threat.threatCategory}
- Risk Score: ${threat.riskScore}/100 (Severity: ${threat.severity.toUpperCase()})

2. AUTHORIZED BRAND IDENTITY & GROUND TRUTH
- Registered Corporate Entity: ${currentProfile.legalEntityName}
- Authorized Flagship App: "${matchedOfficialApp?.appName}"
- Legitimate Package Identifier: ${matchedOfficialApp?.bundleIdOrPackage}
- Certified Publisher Name: "${matchedOfficialApp?.officialDeveloperName}"

3. SUMMARY OF INFRINGEMENT
${threat.flaggedReasons.map((r, i) => `[${i + 1}] ${r}`).join('\n')}

The rogue developer "${threat.developerName}" has no license, affiliation, or authorization to publish software utilizing the "${currentProfile.brandName}" brand mark.

4. ACTION REQUESTED
Immediate delisting and termination of the infringing application binary from store indexing.

Authorized Signature:
Digital Risk Protection Director
${currentProfile.legalEntityName}`;
    }
  };

  const handleCopyNotice = () => {
    navigator.clipboard.writeText(generateTakedownNotice());
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2500);
  };

  const handleStatusChange = (newStatus: TriageStatus) => {
    setSelectedStatus(newStatus);
    onUpdateStatus(threat.id, newStatus);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Top Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border ${
              threat.severity === 'critical' ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' :
              threat.severity === 'high' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
              'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
            }`}>
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-tight">
                  {isSocial ? `@${threat.handle}` : threat.appName}
                </h2>
                <span className="text-xs font-bold uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {isSocial ? threat.platform : (threat.store === 'google_play' ? 'Google Play' : 'Apple App Store')}
                </span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  threat.severity === 'critical' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                  threat.severity === 'high' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                  'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                }`}>
                  Risk Score: {threat.riskScore}/100 ({threat.severity.toUpperCase()})
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Incident ID: {threat.id} • Category: <strong className="text-white">{threat.threatCategory}</strong>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center justify-between px-6 pt-3 border-b border-slate-800 bg-slate-900 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-2.5 font-semibold px-2 border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-cyan-400 text-cyan-300'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Threat Breakdown & Evidence
            </button>
            <button
              onClick={() => setActiveTab('comparison')}
              className={`pb-2.5 font-semibold px-2 border-b-2 transition-colors ${
                activeTab === 'comparison'
                  ? 'border-cyan-400 text-cyan-300'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              Side-by-Side Official Comparison
            </button>
            <button
              onClick={() => setActiveTab('takedown')}
              className={`pb-2.5 font-semibold px-2 border-b-2 transition-colors flex items-center gap-1.5 ${
                activeTab === 'takedown'
                  ? 'border-purple-400 text-purple-300'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Takedown Dispatch Package</span>
            </button>
          </div>

          {/* Quick Triage Status Selector */}
          <div className="flex items-center gap-2 pb-2">
            <span className="text-slate-400 font-semibold">Triage State:</span>
            <select
              value={selectedStatus}
              onChange={(e) => handleStatusChange(e.target.value as TriageStatus)}
              className="bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-cyan-500 font-medium"
            >
              <option value="active">Active Threat</option>
              <option value="investigating">Investigating</option>
              <option value="takedown_requested">Takedown Requested</option>
              <option value="resolved">Resolved / Delisted</option>
              <option value="dismissed">Dismissed (False Positive)</option>
            </select>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs flex-1">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* 4-Vector Score Breakdown */}
              <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-sm">Composite Risk Score Decomposition (0-100)</h3>
                  <span className="font-mono text-cyan-400 font-bold text-sm">{threat.riskScore} / 100</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                    <div className="flex justify-between text-slate-400">
                      <span>Lookalike Name</span>
                      <strong className="text-cyan-300">{threat.scoreBreakdown.lookalikeScore} / 35</strong>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full mt-2 overflow-hidden">
                      <div
                        className="bg-cyan-500 h-full rounded-full"
                        style={{ width: `${(threat.scoreBreakdown.lookalikeScore / 35) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                    <div className="flex justify-between text-slate-400">
                      <span>Rogue Identity / Publisher</span>
                      <strong className="text-amber-300">{threat.scoreBreakdown.identityMismatchScore} / 30</strong>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full mt-2 overflow-hidden">
                      <div
                        className="bg-amber-500 h-full rounded-full"
                        style={{ width: `${(threat.scoreBreakdown.identityMismatchScore / 30) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                    <div className="flex justify-between text-slate-400">
                      <span>Phishing / Scam Content</span>
                      <strong className="text-rose-300">{threat.scoreBreakdown.contentRiskScore} / 25</strong>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full mt-2 overflow-hidden">
                      <div
                        className="bg-rose-500 h-full rounded-full"
                        style={{ width: `${(threat.scoreBreakdown.contentRiskScore / 25) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                    <div className="flex justify-between text-slate-400">
                      <span>Visual / Permissions</span>
                      <strong className="text-purple-300">{threat.scoreBreakdown.visualSimilarityScore} / 20</strong>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full mt-2 overflow-hidden">
                      <div
                        className="bg-purple-500 h-full rounded-full"
                        style={{ width: `${(threat.scoreBreakdown.visualSimilarityScore / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Look-alike Analysis Details */}
              {threat.lookalikeDetails.length > 0 && (
                <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <h3 className="font-bold text-white text-sm">Algorithmic Look-alike Technique Diagnostics</h3>
                  </div>

                  <div className="space-y-2">
                    {threat.lookalikeDetails.map((detail, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white uppercase text-[11px] px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-800/40">
                              {detail.technique}
                            </span>
                            <span className="text-slate-300">{detail.explanation}</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="text-xs font-mono text-cyan-300 font-bold">
                            {Math.round(detail.similarityScore * 100)}% Similarity
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Verbatim Explainable Triggers */}
              <div className="bg-rose-950/20 border border-rose-900/30 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-rose-300 font-bold">
                  <AlertOctagon className="w-4 h-4" />
                  <span>Explainable Threat Evidence Log ({threat.flaggedReasons.length} triggers):</span>
                </div>
                <div className="space-y-2 pt-1">
                  {threat.flaggedReasons.map((reason, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-950/60 border border-rose-950/80 rounded-xl p-3 text-slate-200 leading-relaxed font-sans"
                    >
                      • {reason}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: SIDE-BY-SIDE COMPARISON */}
          {activeTab === 'comparison' && (
            <div className="space-y-4">
              <p className="text-slate-400">
                Direct comparative inspection between the flagged candidate and your organization's certified ground truth asset.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Official Asset Column */}
                <div className="bg-emerald-950/20 border border-emerald-900/50 rounded-2xl p-4 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-emerald-900/40">
                    <span className="font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                      <ShieldCheck className="w-4 h-4" /> Official Brand Asset (Whitelisted)
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/40">
                      Ground Truth
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={isSocial ? matchedOfficialSocial?.avatarUrl : matchedOfficialApp?.iconUrl}
                      alt="Official"
                      className="w-14 h-14 rounded-2xl object-cover ring-2 ring-emerald-500/40 shrink-0"
                    />
                    <div>
                      <div className="font-bold text-white text-base">
                        {isSocial ? matchedOfficialSocial?.displayName : matchedOfficialApp?.appName}
                      </div>
                      <div className="font-mono text-xs text-emerald-300">
                        {isSocial ? `@${matchedOfficialSocial?.handle}` : matchedOfficialApp?.bundleIdOrPackage}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-slate-400">Certified Publisher / Owner:</span>
                      <p className="font-semibold text-white">{currentProfile.legalEntityName}</p>
                    </div>

                    <div>
                      <span className="text-slate-400">Domain Verification:</span>
                      <p className="font-semibold text-cyan-300">https://{currentProfile.primaryDomain}</p>
                    </div>

                    <div>
                      <span className="text-slate-400">Official Profile Notes:</span>
                      <p className="text-slate-300 italic bg-slate-950/60 p-2.5 rounded-xl border border-slate-900">
                        {isSocial ? matchedOfficialSocial?.officialNotes : matchedOfficialApp?.officialNotes}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Flagged Threat Column */}
                <div className="bg-rose-950/20 border border-rose-900/50 rounded-2xl p-4 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-rose-900/40">
                    <span className="font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                      <AlertOctagon className="w-4 h-4" /> Impersonating Candidate (Flagged)
                    </span>
                    <span className="text-[11px] font-semibold text-rose-300 bg-rose-950/80 px-2 py-0.5 rounded border border-rose-800/40">
                      Score: {threat.riskScore}/100
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={isSocial ? threat.avatarUrl : threat.iconUrl}
                      alt="Threat"
                      className="w-14 h-14 rounded-2xl object-cover ring-2 ring-rose-500/40 shrink-0"
                    />
                    <div>
                      <div className="font-bold text-white text-base">
                        {isSocial ? threat.displayName : threat.appName}
                      </div>
                      <div className="font-mono text-xs text-rose-300">
                        {isSocial ? `@${threat.handle}` : threat.bundleIdOrPackage}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-slate-400">Listed Publisher / Developer:</span>
                      <p className="font-semibold text-rose-300">
                        {isSocial ? 'Unauthorized Individual Profile' : threat.developerName}
                      </p>
                    </div>

                    <div>
                      <span className="text-slate-400">Threat Vectors:</span>
                      <p className="font-semibold text-white">{threat.threatCategory}</p>
                    </div>

                    <div>
                      <span className="text-slate-400">Candidate Bio / Description Snippet:</span>
                      <p className="text-slate-300 italic bg-slate-950/60 p-2.5 rounded-xl border border-slate-900">
                        "{isSocial ? threat.bio : threat.descriptionSnippet}"
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: TAKEDOWN DISPATCH */}
          {activeTab === 'takedown' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-sm">Automated Takedown Request Notice</h3>
                  <p className="text-slate-400 text-xs">
                    Pre-formatted RFC & platform-compliant DMCA notice ready to be copied and submitted to platform legal teams.
                  </p>
                </div>
                <button
                  onClick={handleCopyNotice}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
                >
                  {copiedNotice ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedNotice ? 'Copied to Clipboard!' : 'Copy Notice Text'}</span>
                </button>
              </div>

              <textarea
                readOnly
                value={generateTakedownNotice()}
                className="w-full h-80 bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-[11px] text-slate-300 leading-relaxed focus:outline-none focus:border-purple-500 select-all"
              />
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            <span>Detected: {new Date(threat.detectedAt).toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-medium"
            >
              Close
            </button>
            <button
              onClick={() => {
                handleStatusChange('takedown_requested');
                onClose();
              }}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-semibold shadow-md shadow-rose-600/20"
            >
              Dispatch Takedown ({threat.triageStatus === 'takedown_requested' ? 'Already Queued' : 'Queue Takedown'})
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
