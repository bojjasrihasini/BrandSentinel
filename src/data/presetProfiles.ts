import { BrandProfile } from '../types';

export const PRESET_PROFILES: BrandProfile[] = [
  {
    id: 'apex-pay',
    brandName: 'Apex Pay',
    legalEntityName: 'Apex Financial Technologies Inc.',
    aliases: ['Apex Pay', 'ApexPay', 'Apex', 'ApexPay Global', 'Apex Wallet'],
    primaryDomain: 'apexpay.com',
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
    keywords: ['wallet', 'payments', 'crypto', 'instant transfer', 'debit card', 'banking'],
    executiveNames: ['Sarah Jenkins (CEO)', 'Marcus Vance (CTO)', 'Elena Rostova (Chief Security Officer)'],
    lastUpdated: '2026-10-09T18:00:00Z',
    officialSocialAccounts: [
      {
        id: 'soc-apex-tw',
        platform: 'twitter',
        handle: 'apexpay',
        displayName: 'Apex Pay',
        url: 'https://twitter.com/apexpay',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        verified: true,
        followerCount: 485000,
        officialNotes: 'Official primary Twitter/X account with Gold Organization Verification'
      },
      {
        id: 'soc-apex-li',
        platform: 'linkedin',
        handle: 'apex-pay-technologies',
        displayName: 'Apex Pay',
        url: 'https://linkedin.com/company/apex-pay-technologies',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        verified: true,
        followerCount: 92000,
        officialNotes: 'Corporate LinkedIn organization page'
      },
      {
        id: 'soc-apex-ig',
        platform: 'instagram',
        handle: 'apexpay',
        displayName: 'Apex Pay Official',
        url: 'https://instagram.com/apexpay',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        verified: true,
        followerCount: 215000,
        officialNotes: 'Verified Instagram presence for consumer announcements'
      },
      {
        id: 'soc-apex-tg',
        platform: 'telegram',
        handle: 'apexpay_announcements',
        displayName: 'Apex Pay Official Announcements',
        url: 'https://t.me/apexpay_announcements',
        avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        verified: true,
        followerCount: 64000,
        officialNotes: 'Broadcast-only Telegram channel; no direct messaging customer support'
      }
    ],
    officialMobileApps: [
      {
        id: 'app-apex-gp',
        store: 'google_play',
        appName: 'Apex Pay: Send & Spend Money',
        bundleIdOrPackage: 'com.apexpay.android',
        officialDeveloperName: 'Apex Financial Technologies Inc.',
        officialDeveloperId: 'pub-89218392183',
        iconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        storeUrl: 'https://play.google.com/store/apps/details?id=com.apexpay.android',
        category: 'Finance',
        officialNotes: 'Official Android flagship application published by certified developer entity'
      },
      {
        id: 'app-apex-ios',
        store: 'apple_app_store',
        appName: 'Apex Pay: Mobile Wallet & Cards',
        bundleIdOrPackage: 'com.apexpay.ios',
        officialDeveloperName: 'Apex Financial Technologies Inc.',
        officialDeveloperId: 'dev_apple_apex_9921',
        iconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
        storeUrl: 'https://apps.apple.com/app/apex-pay-mobile-wallet/id1549821890',
        category: 'Finance',
        officialNotes: 'Official Apple App Store release under Apex Financial Technologies D-U-N-S'
      }
    ]
  },
  {
    id: 'novacloud-systems',
    brandName: 'NovaCloud',
    legalEntityName: 'NovaCloud Systems Corporation',
    aliases: ['NovaCloud', 'Nova Cloud', 'NovaCloud Systems', 'NovaDevOps'],
    primaryDomain: 'novacloud.io',
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
    keywords: ['cloud', 'devops', 'kubernetes', 'infrastructure', 'identity'],
    executiveNames: ['David Chen (CEO)', 'Rachel Foster (VP Eng)'],
    lastUpdated: '2026-10-08T12:00:00Z',
    officialSocialAccounts: [
      {
        id: 'soc-nova-tw',
        platform: 'twitter',
        handle: 'novacloud_io',
        displayName: 'NovaCloud',
        url: 'https://twitter.com/novacloud_io',
        avatarUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=120&auto=format&fit=crop&q=80',
        verified: true,
        followerCount: 78000,
        officialNotes: 'Official Twitter handle'
      },
      {
        id: 'soc-nova-li',
        platform: 'linkedin',
        handle: 'novacloud-systems',
        displayName: 'NovaCloud Systems',
        url: 'https://linkedin.com/company/novacloud-systems',
        avatarUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=120&auto=format&fit=crop&q=80',
        verified: true,
        followerCount: 145000,
        officialNotes: 'Verified company profile'
      }
    ],
    officialMobileApps: [
      {
        id: 'app-nova-gp',
        store: 'google_play',
        appName: 'NovaCloud MFA & Admin Console',
        bundleIdOrPackage: 'io.novacloud.console',
        officialDeveloperName: 'NovaCloud Systems Corporation',
        officialDeveloperId: 'pub-novacloud-org',
        iconUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=120&auto=format&fit=crop&q=80',
        storeUrl: 'https://play.google.com/store/apps/details?id=io.novacloud.console',
        category: 'Business Tools'
      }
    ]
  }
];
