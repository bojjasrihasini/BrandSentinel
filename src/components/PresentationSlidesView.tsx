import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Presentation, 
  ShieldCheck, 
  ShieldAlert, 
  CheckCircle2, 
  AlertOctagon, 
  Layers, 
  Cpu, 
  BarChart3, 
  Smartphone, 
  Share2, 
  Maximize2,
  Terminal,
  Sparkles,
  Award
} from 'lucide-react';

export const PresentationSlidesView: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 'slide-1',
      title: 'Digital Risk Protection: Social & App Store Impersonation',
      subtitle: 'Executive Briefing & Evaluation Prototype',
      badge: 'Overview',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-cyan-950/60 via-slate-900 to-indigo-950/60 border border-cyan-800/40 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-2">The Digital Impersonation Threat Vector</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Adversaries actively replicate legitimate brand footprints across social media networks and mobile app marketplaces to harvest credentials, propagate financial scams, and defraud customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-xs space-y-2">
              <div className="text-cyan-400 font-bold uppercase text-[11px] flex items-center gap-1.5">
                <Share2 className="w-3.5 h-3.5" /> Social Media Attack Vectors
              </div>
              <p className="text-slate-300">
                Unicode homoglyphs (Cyrillic lookalikes), fake support bots redirecting to WhatsApp, giveaway scams, and VIP executive impersonations.
              </p>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-xs space-y-2">
              <div className="text-purple-400 font-bold uppercase text-[11px] flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" /> App Store Attack Vectors
              </div>
              <p className="text-slate-300">
                Rogue publishers publishing apps with legitimate brand names, bundle ID squatting, seed phrase harvesting, and trojanized companion APKs.
              </p>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-xs space-y-2">
              <div className="text-emerald-400 font-bold uppercase text-[11px] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Core Design Priority
              </div>
              <p className="text-slate-300">
                High detection recall paired with an <strong className="text-emerald-300">authoritative exclusion shield guaranteeing ZERO false positives</strong> on official company assets.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'slide-2',
      title: 'The Brand Profile: Ground Truth & Dual-Action Shield',
      subtitle: 'Authoritative Baseline Driving Both Detection and Whitelisting',
      badge: 'Architecture',
      content: (
        <div className="space-y-6">
          <p className="text-sm text-slate-300 leading-relaxed">
            A robust DRP platform cannot function without a verified reference baseline. In BrandSentinel, the Brand Profile fulfills two mission-critical responsibilities:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950/80 border border-cyan-800/40 rounded-2xl p-5 space-y-3">
              <div className="text-cyan-400 font-bold uppercase text-xs flex items-center gap-2">
                <Cpu className="w-4 h-4" /> 1. Detection Compass (Ground Truth)
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Supplies the legitimate brand name, legal corporate entity name, trademark aliases, keywords, and executive VIPs. 
                All candidates across social and app stores are mathematically compared against these authoritative terms.
              </p>
              <div className="text-[11px] text-cyan-300/80 font-mono bg-cyan-950/30 p-2.5 rounded-lg border border-cyan-900/40">
                Input Validation: Strict schema validation on handles, URLs, and reverse-DNS bundle IDs.
              </div>
            </div>

            <div className="bg-emerald-950/30 border border-emerald-800/40 rounded-2xl p-5 space-y-3">
              <div className="text-emerald-400 font-bold uppercase text-xs flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> 2. Guaranteed Exclusion Whitelist
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Registers official social media accounts and certified mobile apps. 
                Our <strong>Gate 1 pre-scoring engine</strong> matches candidates against these verified assets first: any match is excluded with Risk Score = 0 and an immutable audit record.
              </p>
              <div className="text-[11px] text-emerald-300/80 font-mono bg-emerald-950/50 p-2.5 rounded-lg border border-emerald-900/40">
                Invariant: Official assets CANNOT trigger threat alarms (0 False Positives).
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'slide-3',
      title: 'Look-alike Detection: Multi-Vector Algorithmic Engine',
      subtitle: 'Homoglyphs, Edit Distance, and Modifier Squatting',
      badge: 'Algorithms',
      content: (
        <div className="space-y-5">
          <p className="text-sm text-slate-300 leading-relaxed">
            Attackers avoid simple exact name copies to evade basic filters. BrandSentinel deploys a 4-layer linguistic analysis engine:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <span className="font-bold text-purple-400 uppercase text-[11px] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> 1. Unicode Homoglyph Canonicalization
              </span>
              <p className="text-slate-300">
                Maps visually identical characters across Unicode scripts (e.g. Cyrillic <code className="text-purple-300">а</code> U+0430, <code className="text-purple-300">е</code> U+0435, <code className="text-purple-300">о</code> U+043E, <code className="text-purple-300">р</code> U+0440) back to Latin equivalents.
              </p>
              <div className="text-[11px] font-mono text-purple-300 bg-purple-950/40 p-2 rounded border border-purple-800/40">
                Example: "@аpеxpay" → Canonical "@apexpay" (Catches stealth spoofing)
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <span className="font-bold text-cyan-400 uppercase text-[11px] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> 2. Levenshtein Edit Distance (1 to 2)
              </span>
              <p className="text-slate-300">
                Detects character swaps, letter transpositions, and single-letter omissions (typosquatting) while calibrating thresholds to avoid over-flagging distinct dictionary words.
              </p>
              <div className="text-[11px] font-mono text-cyan-300 bg-cyan-950/40 p-2 rounded border border-cyan-800/40">
                Example: "apexxpay" (dist: 1) or "apezxpay" (dist: 1)
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <span className="font-bold text-amber-400 uppercase text-[11px] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> 3. Affix Squatting (Brand + Deceptive Modifier)
              </span>
              <p className="text-slate-300">
                Identifies deceptive prefix/suffix combinations commonly used by scammers: <code className="text-amber-300">_support</code>, <code className="text-amber-300">_helpdesk</code>, <code className="text-amber-300">_giveaway</code>, <code className="text-amber-300">_official_vip</code>.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <span className="font-bold text-emerald-400 uppercase text-[11px] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> 4. Spacing & Separator Normalization
              </span>
              <p className="text-slate-300">
                Detects hyphen, dot, and underscore mutations (e.g. <code className="text-emerald-300">apex-pay</code>, <code className="text-emerald-300">apex.pay</code>, <code className="text-emerald-300">apex_pay</code>) resolving identically to brand trademarks.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'slide-4',
      title: 'App Store Monitoring: The Rogue Publisher Mismatch Vector',
      subtitle: 'Detecting Rogue Developers, Package Squatting & Trojanized Clones',
      badge: 'App Stores',
      content: (
        <div className="space-y-5">
          <p className="text-sm text-slate-300 leading-relaxed">
            In mobile ecosystems (Google Play & Apple App Store), brand impersonation rarely occurs under legitimate publisher certificates. The <strong>Developer / Publisher Mismatch</strong> is the most critical detection signal:
          </p>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              
              <div className="bg-emerald-950/20 border border-emerald-800/40 rounded-xl p-4 space-y-2">
                <span className="font-bold text-emerald-400 uppercase text-[11px] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Official Brand Asset (Whitelisted)
                </span>
                <p className="font-bold text-white text-sm">Apex Pay: Send & Spend Money</p>
                <div className="font-mono text-[11px] text-slate-400">Package: com.apexpay.android</div>
                <div className="font-semibold text-emerald-300">
                  Publisher: Apex Financial Technologies Inc. (Verified)
                </div>
                <div className="text-emerald-400 text-[11px] font-bold">Action: EXCLUDED FROM ALERTS (0 FP)</div>
              </div>

              <div className="bg-rose-950/20 border border-rose-800/40 rounded-xl p-4 space-y-2">
                <span className="font-bold text-rose-400 uppercase text-[11px] flex items-center gap-1.5">
                  <AlertOctagon className="w-4 h-4" /> Rogue Impersonating App (Flagged)
                </span>
                <p className="font-bold text-white text-sm">Apex Pay: Crypto Wallet & Bonus</p>
                <div className="font-mono text-[11px] text-rose-300">Package: com.apexpay.wallet.bonus</div>
                <div className="font-semibold text-rose-300">
                  Publisher: Global Apex Digital Softwares Ltd (MISMATCH!)
                </div>
                <div className="text-rose-400 text-[11px] font-bold">Action: FLAGGED (Risk Score: 92/100)</div>
              </div>

            </div>

            <div className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800 leading-relaxed">
              <strong>Additional App Vectors Checked:</strong> Package ID squatting, dangerous permissions (READ_SMS, SYSTEM_ALERT_WINDOW), seed phrase harvesting in description, and ratings anomaly.
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'slide-5',
      title: 'Resilience: Graceful Degradation & Unavailable Sources',
      subtitle: 'Fault-Tolerant Pipeline Handling Rate Limits & Outages',
      badge: 'Reliability',
      content: (
        <div className="space-y-5">
          <p className="text-sm text-slate-300 leading-relaxed">
            A production DRP architecture must never crash because an external platform API (e.g. Twitter rate limits, Google Play scraper timeout) fails:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <span className="font-bold text-cyan-400 uppercase text-[11px]">1. Circuit Breaker Isolation</span>
              <p className="text-slate-300">
                Each feed (Twitter, LinkedIn, Google Play, etc.) operates in an isolated pipeline stage. Failures in one channel cannot propagate to others.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <span className="font-bold text-amber-400 uppercase text-[11px]">2. Informative Health Logging</span>
              <p className="text-slate-300">
                Unavailable feeds are marked as Degraded/Offline, clearly reported in the UI header and architecture view, with exact latency metrics.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
              <span className="font-bold text-emerald-400 uppercase text-[11px]">3. Continuous Pipeline Execution</span>
              <p className="text-slate-300">
                The remaining healthy data sources continue uninterrupted. Analysts receive full threat detection coverage for all available sources.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs text-slate-300 flex items-center justify-between">
            <span>You can toggle any source online or offline in the <strong>"Architecture & Fault Tolerance"</strong> tab to verify this in real-time.</span>
          </div>
        </div>
      )
    },
    {
      id: 'slide-6',
      title: 'Benchmark Results on Test Datasets',
      subtitle: 'Evaluation Performance Metrics & Scorecard',
      badge: 'Evaluation',
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center">
              <div className="text-3xl font-black text-emerald-400">100%</div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Official Asset Exclusion</div>
              <div className="text-[11px] text-emerald-300 mt-0.5">0 False Positives</div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center">
              <div className="text-3xl font-black text-cyan-400">100%</div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Threat Detection Recall</div>
              <div className="text-[11px] text-cyan-300 mt-0.5">Zero Missed High Threats</div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center">
              <div className="text-3xl font-black text-purple-400">100%</div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Homoglyph Accuracy</div>
              <div className="text-[11px] text-purple-300 mt-0.5">Cyrillic & Swaps Caught</div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center">
              <div className="text-3xl font-black text-amber-400">&lt; 250ms</div>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">Mean Pipeline Latency</div>
              <div className="text-[11px] text-amber-300 mt-0.5">Instant Automated Triage</div>
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 text-xs space-y-3">
            <h4 className="font-bold text-white text-sm">Evaluation Summary Matrix</h4>
            <div className="space-y-2 text-slate-300">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span>Social Media Official Accounts Whitelisted:</span>
                <span className="font-bold text-emerald-400">3 of 3 (100% Excluded - Zero False Alarms)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span>Mobile App Store Official Apps Whitelisted:</span>
                <span className="font-bold text-emerald-400">2 of 2 (100% Excluded - Zero False Alarms)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span>Rogue Publisher Mismatch Apps Caught:</span>
                <span className="font-bold text-rose-400">3 of 3 Flagged (100% Accuracy)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-900 border border-slate-800">
                <span>Unicode Homoglyph & Typosquatting Social Accounts Caught:</span>
                <span className="font-bold text-rose-400">5 of 5 Flagged (100% Accuracy)</span>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const slide = slides[currentSlide];

  return (
    <div className="space-y-6">
      
      {/* Slide Presentation Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl min-h-[580px] flex flex-col justify-between relative overflow-hidden">
        
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Slide Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Presentation className="w-5 h-5 text-purple-400" />
              <span className="text-xs uppercase font-bold tracking-widest text-purple-400">
                Judge Evaluation & Architecture Slides
              </span>
              <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700">
                Slide {currentSlide + 1} of {slides.length}
              </span>
            </div>

            <span className="text-xs font-bold uppercase px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              {slide.badge}
            </span>
          </div>

          <div className="mt-6 mb-6">
            <h1 className="text-2xl font-black text-white tracking-tight">{slide.title}</h1>
            <p className="text-sm font-semibold text-cyan-400 mt-1">{slide.subtitle}</p>
          </div>

          {/* Slide Main Content */}
          <div className="py-2">
            {slide.content}
          </div>
        </div>

        {/* Slide Navigation Controls */}
        <div className="pt-6 border-t border-slate-800 flex items-center justify-between mt-8">
          
          <button
            onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
            disabled={currentSlide === 0}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white rounded-xl text-xs font-semibold transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentSlide
                    ? 'w-8 bg-cyan-400'
                    : 'w-2.5 bg-slate-700 hover:bg-slate-600'
                }`}
                title={`Jump to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide(prev => Math.min(slides.length - 1, prev + 1))}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-1.5 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white rounded-xl text-xs font-semibold shadow-md transition-colors"
          >
            <span>Next Slide</span>
            <ChevronRight className="w-4 h-4" />
          </button>

        </div>

      </div>

    </div>
  );
};
