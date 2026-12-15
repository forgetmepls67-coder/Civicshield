import { FAQS } from '../data/assistantFaq';
import type { Faq } from '../data/assistantFaq';

export interface MatchResult {
  faq: Faq | null;
  score: number;
}

const STOP_WORDS = new Set([
  'the', 'a', 'an', 'is', 'are', 'am', 'do', 'does', 'did', 'i', 'my', 'me',
  'can', 'what', 'how', 'to', 'of', 'in', 'on', 'for', 'if', 'it', 'and',
  'not', 'get', 'should', 'would', 'with', 'about', 'there', 'was', 'were',
  'be', 'been', 'have', 'has', 'will', 'from', 'at', 'as', 'that', 'this',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    // Keep Devanagari, Kannada and Telugu word characters too
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

export function matchFaq(question: string): MatchResult {
  const tokens = tokenize(question);
  if (tokens.length === 0) return { faq: null, score: 0 };

  let best: Faq | null = null;
  let bestScore = 0;

  for (const faq of FAQS) {
    let score = 0;
    for (const kw of faq.strongKeywords) {
      if (question.toLowerCase().includes(kw) || tokens.some((t) => t === kw)) {
        score += 3;
      }
    }
    for (const kw of faq.weakKeywords) {
      if (question.toLowerCase().includes(kw) || tokens.some((t) => t === kw || kw.startsWith(t) && t.length > 3)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }

  // Require at least one strong hit or two weak hits to consider it a match.
  if (best && bestScore >= 2) {
    return { faq: best, score: bestScore };
  }
  return { faq: null, score: 0 };
}
