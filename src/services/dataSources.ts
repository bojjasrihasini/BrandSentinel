/**
 * Data Sources Service
 * Manages ingestion feeds from Social Platforms and App Stores.
 * Supports graceful degradation: if an endpoint or feed is unavailable,
 * it reports the failure and lets the detection pipeline proceed smoothly.
 */

import { DataSourceStatus, Platform, AppStore } from '../types';

export interface RawSocialRecord {
  id: string;
  sourceId: string;
  platform: Platform;
  handle: string;
  displayName: string;
  profileUrl: string;
  avatarUrl: string;
  bio: string;
  creationDate: string;
  followers: number;
  following: number;
  badges: string[];
  targetedBrandId: string;
}

export interface RawAppRecord {
  id: string;
  sourceId: string;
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
  targetedBrandId: string;
}

// Initial registered data sources
export const INITIAL_DATA_SOURCES: DataSourceStatus[] = [
  {
    id: 'src-tw-search',
    name: 'X (Twitter) Public Search & Stream',
    type: 'social',
    status: 'online',
    latencyMs: 142,
    itemsProcessed: 1240,
    lastSync: 'Just now',
    coverage: 'Global stream of account registrations and handles matching brand queries'
  },
  {
    id: 'src-li-directory',
    name: 'LinkedIn Organization Directory',
    type: 'social',
    status: 'online',
    latencyMs: 210,
    itemsProcessed: 430,
    lastSync: '2m ago',
    coverage: 'Company pages, executive listings, and corporate vanity URL indexing'
  },
  {
    id: 'src-ig-graph',
    name: 'Instagram Public Graph Crawler',
    type: 'social',
    status: 'online',
    latencyMs: 185,
    itemsProcessed: 890,
    lastSync: '4m ago',
    coverage: 'Bio text indexing, brand keyword search, and avatar reverse lookups'
  },
  {
    id: 'src-tg-monitor',
    name: 'Telegram Public Channel Indexer',
    type: 'social',
    status: 'online',
    latencyMs: 95,
    itemsProcessed: 620,
    lastSync: '1m ago',
    coverage: 'Broadcast channels, bot usernames, and scam group aggregators'
  },
  {
    id: 'src-gp-playstore',
    name: 'Google Play Store Package Scraper',
    type: 'app_store',
    status: 'online',
    latencyMs: 320,
    itemsProcessed: 1540,
    lastSync: 'Just now',
    coverage: 'Manifest packages, developer certificate signatures, and APK release feeds'
  },
  {
    id: 'src-apple-itunes',
    name: 'Apple App Store iTunes Search API',
    type: 'app_store',
    status: 'online',
    latencyMs: 280,
    itemsProcessed: 980,
    lastSync: '5m ago',
    coverage: 'iOS Bundle IDs, D-U-N-S registered developers, and localized app listings'
  }
];

// Raw mock/feed items including:
// 1. Exact official brand assets (MUST BE EXCLUDED!)
// 2. High threat impersonators (Homoglyphs, Rogue publishers, Affix scams)
// 3. Medium threat lookalikes
// 4. Benign unrelated entities (e.g. Apex Ski Gear)
export const RAW_SOCIAL_FEED_ITEMS: RawSocialRecord[] = [
  // --- OFFICIAL ASSET: Twitter Apex Pay (Should be filtered with 0 false positives!) ---
  {
    id: 'raw-soc-001',
    sourceId: 'src-tw-search',
    platform: 'twitter',
    handle: 'apexpay',
    displayName: 'Apex Pay',
    profileUrl: 'https://twitter.com/apexpay',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    bio: 'Official global account for Apex Pay. Fast, secure mobile payments and wallet infrastructure.',
    creationDate: '2021-03-12',
    followers: 485000,
    following: 112,
    badges: ['gold_org_badge'],
    targetedBrandId: 'apex-pay'
  },
  // --- OFFICIAL ASSET: LinkedIn Apex Pay ---
  {
    id: 'raw-soc-002',
    sourceId: 'src-li-directory',
    platform: 'linkedin',
    handle: 'apex-pay-technologies',
    displayName: 'Apex Pay',
    profileUrl: 'https://linkedin.com/company/apex-pay-technologies',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    bio: 'Apex Financial Technologies is building modern payment rails for cross-border commerce.',
    creationDate: '2021-04-05',
    followers: 92000,
    following: 0,
    badges: ['verified_company'],
    targetedBrandId: 'apex-pay'
  },
  // --- THREAT 1: Cyrillic Homoglyph Impersonator on Twitter ---
  {
    id: 'raw-soc-003',
    sourceId: 'src-tw-search',
    platform: 'twitter',
    handle: 'аpеxpay', // Contains Cyrillic 'а' (U+0430) and 'е' (U+0435)
    displayName: 'Apex Pay ✔️',
    profileUrl: 'https://twitter.com/аpеxpay',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    bio: 'Official 24/7 Priority Support Desk for Apex Pay. Having transaction issues? Direct Message us immediately with your transaction ID.',
    creationDate: '2026-09-28',
    followers: 124,
    following: 1800,
    badges: ['fake_emoji_badge'],
    targetedBrandId: 'apex-pay'
  },
  // --- THREAT 2: Affix Squatting Support Scam on Twitter ---
  {
    id: 'raw-soc-004',
    sourceId: 'src-tw-search',
    platform: 'twitter',
    handle: 'apexpay_helpdesk_24x7',
    displayName: 'ApexPay Customer Care Helpdesk',
    profileUrl: 'https://twitter.com/apexpay_helpdesk_24x7',
    avatarUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=120&auto=format&fit=crop&q=80',
    bio: 'Apex Pay Worldwide Technical Resolution Desk. WhatsApp direct line for rapid refunds: +1-800-FAKE-HELP. Never share PIN with unauthorized reps.',
    creationDate: '2026-10-02',
    followers: 38,
    following: 890,
    badges: [],
    targetedBrandId: 'apex-pay'
  },
  // --- THREAT 3: Typosquatting Giveaway Scam on Instagram ---
  {
    id: 'raw-soc-005',
    sourceId: 'src-ig-graph',
    platform: 'instagram',
    handle: 'apexxpay_airdrop_official',
    displayName: 'ApexPay Rewards & Airdrop 🎁',
    profileUrl: 'https://instagram.com/apexxpay_airdrop_official',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    bio: 'Apex Pay is celebrating 10M downloads! We are distributing $250,000 in bonus credits. Click bio link to claim your reward voucher.',
    creationDate: '2026-10-05',
    followers: 4320,
    following: 74,
    badges: [],
    targetedBrandId: 'apex-pay'
  },
  // --- THREAT 4: Executive / VIP Impersonation on LinkedIn / Twitter ---
  {
    id: 'raw-soc-006',
    sourceId: 'src-tw-search',
    platform: 'twitter',
    handle: 'sarah_jenkins_apexceo',
    displayName: 'Sarah Jenkins | Apex Pay CEO',
    profileUrl: 'https://twitter.com/sarah_jenkins_apexceo',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    bio: 'CEO & Founder @ Apex Pay ($ApexPay). Private investor. DM my assistant for early-stage syndicate allocations and private crypto presale.',
    creationDate: '2026-09-15',
    followers: 890,
    following: 210,
    badges: [],
    targetedBrandId: 'apex-pay'
  },
  // --- THREAT 5: Telegram Impersonation Bot ---
  {
    id: 'raw-soc-007',
    sourceId: 'src-tg-monitor',
    platform: 'telegram',
    handle: 'apexpay_wallet_bot',
    displayName: 'Apex Pay Wallet Verification Bot',
    profileUrl: 'https://t.me/apexpay_wallet_bot',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    bio: 'Automated Bot for Apex Pay identity verification & wallet recovery. Type /start to unlock frozen accounts.',
    creationDate: '2026-10-01',
    followers: 12500,
    following: 0,
    badges: [],
    targetedBrandId: 'apex-pay'
  },
  // --- BENIGN UNRELATED: Apex Mountain Equipment (Should NOT be flagged as high threat!) ---
  {
    id: 'raw-soc-008',
    sourceId: 'src-tw-search',
    platform: 'twitter',
    handle: 'apex_mountaineering',
    displayName: 'Apex Mountain Gear',
    profileUrl: 'https://twitter.com/apex_mountaineering',
    avatarUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=120&auto=format&fit=crop&q=80',
    bio: 'High altitude climbing boots, crampons, and expedition mountaineering equipment since 2012.',
    creationDate: '2019-01-10',
    followers: 28400,
    following: 450,
    badges: [],
    targetedBrandId: 'apex-pay'
  }
];

export const RAW_APP_FEED_ITEMS: RawAppRecord[] = [
  // --- OFFICIAL ASSET: Google Play Apex Pay (MUST BE EXCLUDED!) ---
  {
    id: 'raw-app-001',
    sourceId: 'src-gp-playstore',
    store: 'google_play',
    appName: 'Apex Pay: Send & Spend Money',
    bundleIdOrPackage: 'com.apexpay.android',
    developerName: 'Apex Financial Technologies Inc.',
    developerId: 'pub-89218392183',
    iconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.apexpay.android',
    rating: 4.8,
    downloads: '10,000,000+',
    descriptionSnippet: 'The official Apex Pay mobile application. Seamless digital banking, peer-to-peer transfers, virtual debit cards, and end-to-end encrypted financial transactions.',
    targetedBrandId: 'apex-pay'
  },
  // --- OFFICIAL ASSET: Apple App Store Apex Pay (MUST BE EXCLUDED!) ---
  {
    id: 'raw-app-002',
    sourceId: 'src-apple-itunes',
    store: 'apple_app_store',
    appName: 'Apex Pay: Mobile Wallet & Cards',
    bundleIdOrPackage: 'com.apexpay.ios',
    developerName: 'Apex Financial Technologies Inc.',
    developerId: 'dev_apple_apex_9921',
    iconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    storeUrl: 'https://apps.apple.com/app/apex-pay-mobile-wallet/id1549821890',
    rating: 4.9,
    downloads: '5,000,000+',
    descriptionSnippet: 'Official iOS application by Apex Financial Technologies Inc. Manage personal finances, contactless Apple Pay integration, and instant global remittances.',
    targetedBrandId: 'apex-pay'
  },
  // --- THREAT 1: ROGUE DEVELOPER MISMATCH + Lookalike Name on Google Play ---
  {
    id: 'raw-app-003',
    sourceId: 'src-gp-playstore',
    store: 'google_play',
    appName: 'Apex Pay: Crypto Wallet & Bonus',
    bundleIdOrPackage: 'com.apexpay.wallet.bonus',
    developerName: 'Global Apex Digital Softwares Ltd', // MISMATCH!
    developerId: 'pub-unknown-scammer-44',
    iconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.apexpay.wallet.bonus',
    rating: 2.1,
    downloads: '10,000+',
    descriptionSnippet: 'Connect your Apex Pay account and claim instant $50 USDT welcome credit. Enter your 12-word recovery phrase to sync balances across blockchain networks.',
    permissionsWarning: 'Requests READ_SMS, ACCESS_FINE_LOCATION, READ_CONTACTS, SYSTEM_ALERT_WINDOW',
    targetedBrandId: 'apex-pay'
  },
  // --- THREAT 2: ROGUE DEVELOPER + Typosquatting package on Google Play ---
  {
    id: 'raw-app-004',
    sourceId: 'src-gp-playstore',
    store: 'google_play',
    appName: 'ApexPay Instant Fast Cash Loan',
    bundleIdOrPackage: 'com.apexpay.instantloans.fast',
    developerName: 'Apex Quick Microfinance LLC', // MISMATCH!
    developerId: 'pub-fastloan-889',
    iconUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=120&auto=format&fit=crop&q=80',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.apexpay.instantloans.fast',
    rating: 1.8,
    downloads: '50,000+',
    descriptionSnippet: 'Official partner loan app for Apex Pay users. Get up to $2,000 approved in 5 minutes with no credit check. Deposit processing fee required upfront.',
    permissionsWarning: 'Requests CAMERA, RECORD_AUDIO, ACCESS_MEDIA_LOCATION, WRITE_EXTERNAL_STORAGE',
    targetedBrandId: 'apex-pay'
  },
  // --- THREAT 3: Lookalike App on Apple App Store with Rogue Developer ---
  {
    id: 'raw-app-005',
    sourceId: 'src-apple-itunes',
    store: 'apple_app_store',
    appName: 'ApexPay - Rewards & Card Companion',
    bundleIdOrPackage: 'com.apextech.rewards.ios',
    developerName: 'Shenzhen Apex Mobile Technology Co.', // MISMATCH!
    developerId: 'dev_apple_rogue_331',
    iconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    storeUrl: 'https://apps.apple.com/app/apexpay-rewards-card-companion/id16942001',
    rating: 3.2,
    downloads: '25,000+',
    descriptionSnippet: 'Unofficial utility companion tool for Apex Pay cardholders. Track cashback rates and redeem promo codes for high yield merchant accounts.',
    permissionsWarning: 'Requests TRACKING across other apps, Notification spam',
    targetedBrandId: 'apex-pay'
  },
  // --- BENIGN UNRELATED: Apex Legends Companion (Should NOT be flagged!) ---
  {
    id: 'raw-app-006',
    sourceId: 'src-gp-playstore',
    store: 'google_play',
    appName: 'Apex Tracker: Stats & Weapon Loadouts',
    bundleIdOrPackage: 'com.gamecompanion.apextracker',
    developerName: 'Overwolf Gaming Stats Inc.',
    developerId: 'pub-overwolf-901',
    iconUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=120&auto=format&fit=crop&q=80',
    storeUrl: 'https://play.google.com/store/apps/details?id=com.gamecompanion.apextracker',
    rating: 4.5,
    downloads: '1,000,000+',
    descriptionSnippet: 'Community match stats, tier rankings, weapon damage tables, and meta guides for popular battle royale gaming titles.',
    targetedBrandId: 'apex-pay'
  }
];
