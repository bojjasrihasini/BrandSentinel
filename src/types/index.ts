export type Platform = 'twitter' | 'linkedin' | 'instagram' | 'telegram' | 'youtube' | 'facebook';
export type AppStore = 'google_play' | 'apple_app_store';

export interface OfficialSocialAccount {
  id: string;
  platform: Platform;
  handle: string; // e.g. "apexpay" or "@apexpay"
  displayName: string;
  url: string;
  avatarUrl: string;
  verified: boolean;
  followerCount: number;
  officialNotes?: string;
}

export interface OfficialMobileApp {
  id: string;
  store: AppStore;
  appName: string;
  bundleIdOrPackage: string; // e.g. "com.apexpay.app"
  officialDeveloperName: string; // e.g. "Apex Technologies Inc."
  officialDeveloperId: string;
  iconUrl: string;
  storeUrl: string;
  category: string;
  officialNotes?: string;
}

export interface BrandProfile {
  id: string;
  brandName: string;
  legalEntityName: string;
  aliases: string[]; // e.g. ["Apex", "Apex Pay", "ApexPay Global"]
  primaryDomain: string; // e.g. "apexpay.com"
  logoUrl: string;
  keywords: string[]; // e.g. ["wallet", "payments", "cards", "transfer"]
  executiveNames: string[]; // e.g. ["Sarah Jenkins (CEO)", "Marcus Vance (CTO)"]
  officialSocialAccounts: OfficialSocialAccount[];
  officialMobileApps: OfficialMobileApp[];
  lastUpdated: string;
}

export type ThreatSeverity = 'critical' | 'high' | 'medium' | 'low';
export type TriageStatus = 'active' | 'investigating' | 'takedown_requested' | 'resolved' | 'dismissed';

export interface LookalikeMatchDetail {
  matchedTerm: string;
  similarityScore: number; // 0 to 1
  technique: 'homoglyph' | 'typosquatting' | 'affix_squatting' | 'character_swap' | 'spacing_alteration' | 'exact_or_alias';
  explanation: string;
}

export interface ScoreBreakdown {
  lookalikeScore: number; // 0 to 35
  identityMismatchScore: number; // 0 to 30 (e.g. rogue developer, non-verified VIP)
  visualSimilarityScore: number; // 0 to 20 (logo theft, badge spoofing)
  contentRiskScore: number; // 0 to 25 (phishing phrases, crypto lures, whatsapp redirects)
  totalScore: number; // 0 to 100
}

export interface SocialDetection {
  id: string;
  type: 'social';
  platform: Platform;
  handle: string;
  displayName: string;
  profileUrl: string;
  avatarUrl: string;
  bio: string;
  creationDate: string;
  followers: number;
  following: number;
  badges: string[]; // e.g. ['spoofed_verification_emoji', 'no_badge']
  
  // DRP assessment
  isOfficialExcluded: boolean;
  exclusionReason?: string;
  severity: ThreatSeverity;
  riskScore: number; // 0 - 100
  scoreBreakdown: ScoreBreakdown;
  threatCategory: 'Executive Impersonation' | 'Customer Support Scam' | 'Brand Page Clone' | 'Giveaway Scam' | 'Unauthorized Trademark Reuse';
  flaggedReasons: string[];
  lookalikeDetails: LookalikeMatchDetail[];
  triageStatus: TriageStatus;
  detectedAt: string;
  sourceId: string;
  notes?: string;
}

export interface AppStoreDetection {
  id: string;
  type: 'app_store';
  store: AppStore;
  appName: string;
  bundleIdOrPackage: string;
  developerName: string;
  developerId: string;
  iconUrl: string;
  storeUrl: string;
  rating: number;
  downloads: string;
  descriptionSnippet: string;
  permissionsWarning?: string;
  
  // DRP assessment
  isOfficialExcluded: boolean;
  exclusionReason?: string;
  severity: ThreatSeverity;
  riskScore: number; // 0 - 100
  scoreBreakdown: ScoreBreakdown;
  threatCategory: 'Rogue Publisher Squatting' | 'Trojanized Brand Clone' | 'Fake Wallet / Phishing App' | 'Trademark Infringement' | 'Malicious Tool Wrapper';
  flaggedReasons: string[];
  lookalikeDetails: LookalikeMatchDetail[];
  triageStatus: TriageStatus;
  detectedAt: string;
  sourceId: string;
  notes?: string;
}

export type DetectionItem = SocialDetection | AppStoreDetection;

export interface ExclusionAuditRecord {
  id: string;
  itemType: 'social' | 'app_store';
  targetIdentifier: string; // e.g. @apexpay or com.apexpay.app
  targetName: string;
  platformOrStore: string;
  matchedOfficialAssetId: string;
  exclusionRule: 'EXACT_HANDLE_MATCH' | 'EXACT_PACKAGE_DEVELOPER_MATCH' | 'CANONICAL_URL_MATCH';
  auditTimestamp: string;
  guaranteedZeroFalsePositive: boolean;
}

export interface DataSourceStatus {
  id: string;
  name: string;
  type: 'social' | 'app_store';
  status: 'online' | 'degraded' | 'offline';
  latencyMs: number;
  itemsProcessed: number;
  lastSync: string;
  errorMessage?: string;
  coverage: string;
}
