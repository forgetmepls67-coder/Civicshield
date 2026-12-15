import type { Lang } from '../data/assistantFaq';

export type AiMode = 'live-ai' | 'faq';

export interface AiKbSource {
  topicId: string;
  title: string;
  category: string;
  verificationStatus: string | null;
  jurisdictionScope: string | null;
  sourceUrls: string[];
}

export interface AiAnswerPayload {
  title: string;
  explanation: string;
  provisions: string[];
  steps: string[];
  sources: { label: string; url: string }[];
  whenLawyer: string;
  emergency: boolean;
  askState: boolean;
  uncertain: boolean;
}

export interface AiTurn {
  role: 'user' | 'assistant';
  content: string;
}

export class AiUnavailableError extends Error {}

/**
 * Calls the CivicShield backend (Supabase Edge Function) which talks to the
 * configured AI provider. API keys never appear in frontend code — the browser
 * only ever talks to our own edge function with the public anon key.
 */
export async function askAi(options: {
  question: string;
  language: Lang;
  history: AiTurn[];
  signal?: AbortSignal;
}): Promise<{ answer: AiAnswerPayload; mode: 'live-ai'; kbSources: AiKbSource[] }> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

  if (!supabaseUrl || !anonKey) {
    throw new AiUnavailableError('Backend is not configured in this environment.');
  }

  const endpoint = `${supabaseUrl}/functions/v1/ai-assistant`;
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${anonKey}`,
        apikey: anonKey,
      },
      body: JSON.stringify({
        question: options.question,
        language: options.language,
        history: options.history,
      }),
      signal: options.signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new AiUnavailableError('Could not reach the AI service.');
  }

  if (!response.ok) {
    let message = 'The AI service returned an error.';
    try {
      const body = await response.json();
      if (typeof body?.error === 'string') message = body.error;
    } catch {
      // keep default message
    }
    throw new AiUnavailableError(message);
  }

  const data = await response.json().catch(() => null);
  const answer = data?.answer;
  if (
    !answer ||
    typeof answer.explanation !== 'string' ||
    !Array.isArray(answer.steps)
  ) {
    throw new AiUnavailableError('The AI service returned an unexpected response.');
  }

  return {
    answer: {
      title: typeof answer.title === 'string' ? answer.title : 'Legal information',
      explanation: answer.explanation,
      provisions: answer.provisions.filter((s: unknown): s is string => typeof s === 'string'),
      steps: answer.steps.filter((s: unknown): s is string => typeof s === 'string'),
      sources: Array.isArray(answer.sources)
        ? answer.sources.filter(
            (s: unknown): s is { label: string; url: string } =>
              typeof s === 'object' &&
              s !== null &&
              typeof (s as { label?: unknown }).label === 'string' &&
              typeof (s as { url?: unknown }).url === 'string'
          )
        : [],
      whenLawyer: typeof answer.whenLawyer === 'string' ? answer.whenLawyer : '',
      emergency: answer.emergency === true,
      askState: answer.askState === true,
      uncertain: answer.uncertain === true,
    },
    mode: 'live-ai',
    kbSources: Array.isArray(data?.kbSources)
      ? (data.kbSources as unknown[])
          .filter(
            (s): s is Record<string, unknown> =>
              typeof s === 'object' && s !== null && typeof (s as { topicId?: unknown }).topicId === 'string'
          )
          .map((s) => ({
            topicId: s.topicId as string,
            title: typeof s.title === 'string' ? s.title : '',
            category: typeof s.category === 'string' ? s.category : '',
            verificationStatus: typeof s.verificationStatus === 'string' ? s.verificationStatus : null,
            jurisdictionScope: typeof s.jurisdictionScope === 'string' ? s.jurisdictionScope : null,
            sourceUrls: Array.isArray(s.sourceUrls)
              ? (s.sourceUrls as unknown[]).filter((u): u is string => typeof u === 'string')
              : [],
          }))
      : [],
  };
}
