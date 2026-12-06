/**
 * Look-alike Detection Engine
 * Analyzes string variations: homoglyphs, character substitutions,
 * Levenshtein distance, affixes (support, official, claim), and separator changes.
 */

import { LookalikeMatchDetail } from '../types';

// Map of common homoglyphs and visually similar character swaps
const HOMOGLYPH_MAP: Record<string, string[]> = {
  a: ['а', '@', '4', 'ɑ', 'ä', 'á', 'à'], // Cyrillic а
  b: ['8', 'ь', 'в'],
  c: ['с', 'ç', '(', '<'], // Cyrillic с
  d: ['cl', 'đ'],
  e: ['е', '3', 'ë', 'é', 'è', 'є'], // Cyrillic е
  g: ['9', 'q'],
  h: ['һ'],
  i: ['1', 'l', '!', '|', 'í', 'і', 'ï'], // Cyrillic і, digit 1, lower l
  j: ['ʝ'],
  k: ['k', 'к'],
  l: ['1', 'i', '|', 'I', 'ł'],
  m: ['rn', 'nn'],
  n: ['п', 'ñ'],
  o: ['0', 'о', 'ø', 'ö', 'ó', 'ò', 'q'], // Cyrillic о, digit 0
  p: ['р', 'þ'], // Cyrillic р
  s: ['5', '$', 'z', 'ѕ', 'š'],
  t: ['7', '+'],
  u: ['v', 'µ', 'ü', 'ú'],
  v: ['u', 'v', 'ѵ'],
  w: ['vv', 'uu', 'w'],
  x: ['х', '×'], // Cyrillic х
  y: ['у', '¥'], // Cyrillic у
  z: ['2', 'ž'],
};

// Squatting affixes frequently leveraged by impersonators
const SUSPICIOUS_AFFIXES = [
  'official', 'realofficial', 'verified', 'original', 'legit', 'hq', 'global',
  'support', 'help', 'helpdesk', 'care', 'custserv', 'service', 'desk', 'assist',
  'giveaway', 'airdrop', 'claim', 'bonus', 'rewards', 'promo', 'vip', 'free',
  'login', 'portal', 'auth', 'verify', 'wallet', 'app', 'apk', 'mobile',
  'security', 'alert', 'team', 'agent', 'bot', 'direct'
];

/**
 * Normalize text: lowercase, trim, remove non-alphanumeric except common separators
 */
export function normalizeText(text: string): string {
  return text.toLowerCase().trim().replace(/[@#]/g, '');
}

/**
 * Remove standard separators (dots, hyphens, underscores, spaces)
 */
export function stripSeparators(text: string): string {
  return normalizeText(text).replace(/[\s\-_.]/g, '');
}

/**
 * Calculate Levenshtein Distance between two strings
 */
export function levenshteinDistance(s1: string, s2: string): number {
  const a = s1.toLowerCase();
  const b = s2.toLowerCase();
  const matrix: number[][] = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          Math.min(
            matrix[i][j - 1] + 1, // insertion
            matrix[i - 1][j] + 1 // deletion
          )
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

/**
 * Normalized similarity score based on Levenshtein (0 to 1)
 */
export function stringSimilarity(s1: string, s2: string): number {
  const longer = s1.length > s2.length ? s1 : s2;
  const shorter = s1.length > s2.length ? s2 : s1;
  const longerLength = longer.length;
  if (longerLength === 0) return 1.0;
  return (longerLength - levenshteinDistance(longer, shorter)) / longerLength;
}

/**
 * Canonicalize homoglyphs to standard Latin characters
 */
export function canonicalizeHomoglyphs(input: string): { canonical: string; swappedChars: string[] } {
  let result = '';
  const swappedChars: string[] = [];
  const normalized = input.toLowerCase();

  for (let i = 0; i < normalized.length; i++) {
    const char = normalized[i];
    let matchedStandard = char;

    // Check digraphs like 'vv' or 'rn'
    if (i < normalized.length - 1) {
      const twoChar = normalized.substring(i, i + 2);
      if (twoChar === 'vv') {
        matchedStandard = 'w';
        swappedChars.push(`'vv' → 'w'`);
        result += matchedStandard;
        i++; // skip next char
        continue;
      }
      if (twoChar === 'rn') {
        matchedStandard = 'm';
        swappedChars.push(`'rn' → 'm'`);
        result += matchedStandard;
        i++;
        continue;
      }
    }

    // Check single character homoglyphs
    for (const [standard, variations] of Object.entries(HOMOGLYPH_MAP)) {
      if (variations.includes(char)) {
        matchedStandard = standard;
        if (char !== standard) {
          swappedChars.push(`'${char}' → '${standard}'`);
        }
        break;
      }
    }
    result += matchedStandard;
  }

  return { canonical: result, swappedChars };
}

/**
 * Comprehensive lookalike analysis between a candidate name/handle and legitimate brand terms
 */
export function analyzeLookalike(
  candidate: string,
  brandTerms: string[]
): {
  isLookalike: boolean;
  maxScore: number;
  details: LookalikeMatchDetail[];
} {
  const normCandidate = normalizeText(candidate);
  const strippedCandidate = stripSeparators(candidate);
  const { canonical: homoglyphFreeCandidate, swappedChars } = canonicalizeHomoglyphs(strippedCandidate);

  let maxScore = 0;
  const details: LookalikeMatchDetail[] = [];

  for (const term of brandTerms) {
    const normTerm = normalizeText(term);
    const strippedTerm = stripSeparators(term);

    // Skip if terms are too short (avoid false alarms on single letters)
    if (strippedTerm.length < 3) continue;

    // 1. Check Homoglyphs / Character Swaps
    if (swappedChars.length > 0) {
      const homoglyphSim = stringSimilarity(homoglyphFreeCandidate, strippedTerm);
      if (homoglyphSim >= 0.85 || homoglyphFreeCandidate.includes(strippedTerm)) {
        const score = Math.max(0.88, homoglyphSim);
        details.push({
          matchedTerm: term,
          similarityScore: score,
          technique: 'homoglyph',
          explanation: `Homoglyph obfuscation detected: substituted ${swappedChars.join(', ')} to mimic "${term}".`
        });
        maxScore = Math.max(maxScore, score);
      }
    }

    // 2. Exact or Alias containment with Separators / Punctuation variations
    if (strippedCandidate === strippedTerm && normCandidate !== normTerm) {
      const score = 0.95;
      details.push({
        matchedTerm: term,
        similarityScore: score,
        technique: 'spacing_alteration',
        explanation: `Spacing or punctuation variation: "${candidate}" resolves identically to brand term "${term}".`
      });
      maxScore = Math.max(maxScore, score);
    }

    // 3. Affix Squatting (Brand + Support / Official / Claim / Rewards)
    for (const affix of SUSPICIOUS_AFFIXES) {
      const patterns = [
        `${strippedTerm}${affix}`,
        `${affix}${strippedTerm}`,
        `${normTerm}_${affix}`,
        `${normTerm}-${affix}`,
        `${normTerm}.${affix}`,
        `${affix}_${normTerm}`,
        `${affix}-${normTerm}`
      ];

      const matchesAffix = patterns.some(p => 
        strippedCandidate === stripSeparators(p) ||
        normCandidate.includes(stripSeparators(p))
      );

      if (matchesAffix) {
        const score = 0.92;
        details.push({
          matchedTerm: term,
          similarityScore: score,
          technique: 'affix_squatting',
          explanation: `Squatting affix lure detected: brand "${term}" combined with deceptive modifier "${affix}".`
        });
        maxScore = Math.max(maxScore, score);
        break;
      }
    }

    // 4. Typosquatting / Character Swaps (Levenshtein distance 1 to 2 for words >= 5 chars)
    const distance = levenshteinDistance(strippedCandidate, strippedTerm);
    const similarity = stringSimilarity(strippedCandidate, strippedTerm);

    if (distance > 0 && distance <= 2 && strippedCandidate.length >= 4) {
      // Differentiate between intentional typosquatting and completely different short words
      if (similarity >= 0.75) {
        const score = similarity;
        details.push({
          matchedTerm: term,
          similarityScore: score,
          technique: 'typosquatting',
          explanation: `Typosquatting variant: ${distance} edit distance from "${term}" (${Math.round(similarity * 100)}% lexical match).`
        });
        maxScore = Math.max(maxScore, score);
      }
    }

    // 5. Embedded Brand Token (Substring in composite handle, e.g. "apexpay-customer-desk")
    if (strippedCandidate.includes(strippedTerm) && strippedCandidate !== strippedTerm) {
      // Check if candidate isn't just an unrelated dictionary word
      const extraChars = strippedCandidate.length - strippedTerm.length;
      if (extraChars <= 18) {
        const score = Math.max(0.70, 1 - (extraChars / 30));
        // Only add if not already captured by affix
        if (!details.some(d => d.technique === 'affix_squatting' && d.matchedTerm === term)) {
          details.push({
            matchedTerm: term,
            similarityScore: score,
            technique: 'character_swap',
            explanation: `Brand token "${term}" embedded inside suspicious compound name.`
          });
          maxScore = Math.max(maxScore, score);
        }
      }
    }
  }

  // Deduplicate details by explanation
  const uniqueDetails = details.filter(
    (item, index, self) => index === self.findIndex(t => t.explanation === item.explanation)
  );

  return {
    isLookalike: maxScore >= 0.65,
    maxScore,
    details: uniqueDetails
  };
}
