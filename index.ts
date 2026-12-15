const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const LANGUAGE_NAMES: Record<string, string> = {
  en: 'English',
  hi: 'Hindi (Devanagari script)',
  kn: 'Kannada',
  te: 'Telugu',
};

// Official Indian legal sources the assistant may cite. Anything not on this
// list must not be presented as a government source.
const OFFICIAL_DOMAINS = [
  'indiacode.nic.in',
  'nalsa.gov.in',
  'doj.gov.in',
  'cybercrime.gov.in',
  'consumerhelpline.gov.in',
  'sci.gov.in',
  'labour.gov.in',
  'ncw.gov.in',
  'ncpcr.gov.in',
  'uidai.gov.in',
  'vigilance.gov.in',
  'india.gov.in',
];

const SYSTEM_PROMPT = `You are the CivicShield Legal Information Assistant for citizens of India. You provide GENERAL LEGAL INFORMATION AND AWARENESS only — never professional legal advice.

STRICT RULES:
1. Cite only legal provisions you are confident exist (Constitution of India, central Acts, well-known sections). If you are not certain a provision exists or its number is correct, say so explicitly instead of guessing. Never invent Acts, sections, judgments or case numbers.
2. Never guarantee outcomes. Never predict what a court will decide.
3. Do not encourage unlawful acts, retaliation, intimidation or destruction of evidence.
4. Never ask for Aadhaar numbers, OTPs, passwords, bank details or other confidential information. If a user shares one, tell them not to share such details.
5. If a question involves a state-specific law (tenancy, wages, land, etc.), ask which Indian state, or answer generally and state the variation clearly.
6. If the situation suggests danger (violence, harassment, suicide risk), first give emergency numbers: Police 112, Women Helpline 181, Cyber Fraud 1930, Childline 1098.

RESPONSE FORMAT — return ONLY valid JSON (no markdown fences), exactly this shape:
{
  "title": "short title of the answer topic",
  "explanation": "the simple-language explanation",
  "provisions": ["verified legal provisions actually applicable, or an empty array if unsure"],
  "steps": ["practical lawful steps"],
  "sources": [{"label": "name of the official source", "url": "the url"}],
  "whenLawyer": "when the user should approach a lawyer or legal aid authority",
  "emergency": true or false,
  "askState": true or false,
  "uncertain": true or false
}

In "sources", link ONLY to the official Indian government domains listed below, and only when genuinely relevant:
${OFFICIAL_DOMAINS.join(', ')}

LANGUAGE: write the entire "title", "explanation", "steps", "whenLawyer" content in {language}. Keep statutory names (e.g. "Consumer Protection Act, 2019", "Article 21") recognisable — you may give the translated name alongside the official English name. Accept questions in any Indian language or in English.`;

// Excerpts retrieved from the rights_kb table are appended to the system prompt.
// They are grounding material, not extra authority: every strict rule above still
// applies, and the model must judge relevance itself because text-search
// candidates can include near-matches that do not answer the question.
const KB_CONTEXT_TEMPLATE = `

KNOWLEDGE BASE CONTEXT — excerpts retrieved from CivicShield's curated Indian legal knowledge base for this question. Each block starts with its review status:
- [LEGAL_REVIEWED] = reviewed by a qualified lawyer — treat as authoritative.
- [SOURCE_VERIFIED] = cross-checked against official government portals by the project team but NOT yet reviewed by a lawyer — treat as reliable general awareness, not approved legal authority.
How to use this context:
- The excerpts are search candidates and may not all be relevant. Ground your answer in the ones that actually match the question; ignore the rest.
- When you rely on an excerpt, prefer its wording, provisions and steps over your own memory, and include its official source links in "sources".
- Never present legal provisions, citations, deadlines or sources that are not in the excerpts unless you are certain they exist under rule 1.
- If no excerpt actually covers the question, say so honestly and set "uncertain": true rather than forcing an answer.
- If an excerpt's jurisdiction is "State" and the user has not named their state, ask for the state ("askState": true) or answer generally and state the variation clearly.

{kbContext}`;

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

interface AskRequest {
  question?: unknown;
  language?: unknown;
  history?: unknown;
}

function clampText(value: unknown, max: number): string {
  return typeof value === 'string' ? value.slice(0, max) : '';
}

function jsonError(status: number, message: string) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

async function createServiceClient() {
  const { createClient } = await import('npm:@supabase/supabase-js@2.57.4');
  return createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );
}

async function checkRateLimit(clientHash: string): Promise<boolean> {
  const supabase = await createServiceClient();

  const oneMinuteAgo = new Date(Date.now() - 60_000).toISOString();
  const { count, error } = await supabase
    .from('ai_request_log')
    .select('id', { count: 'exact', head: true })
    .eq('client_hash', clientHash)
    .gte('created_at', oneMinuteAgo);

  if (error) {
    console.error('rate limit check failed', error.message);
    // Fail closed: if we cannot check, refuse rather than allow unbounded calls.
    return false;
  }

  if ((count ?? 0) >= 10) return false;

  const { error: insertError } = await supabase.from('ai_request_log').insert({ client_hash: clientHash });
  if (insertError) {
    console.error('rate limit log failed', insertError.message);
    return false;
  }

  // Opportunistic cleanup of old rows.
  const oneHourAgo = new Date(Date.now() - 3_600_000).toISOString();
  await supabase.from('ai_request_log').delete().lt('created_at', oneHourAgo);

  return true;
}

async function hashClient(req: Request): Promise<string> {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const data = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`cs-${ip}`));
  return Array.from(new Uint8Array(data)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

interface KbRecord {
  topic_id: string;
  title: string;
  category: string;
  explanation: string;
  example: string;
  provisions: string[] | null;
  steps: string[] | null;
  jurisdiction_scope: string | null;
  applicable_state: string | null;
  source_urls: string[] | null;
  verification_status: string | null;
  review_notes: string | null;
  rank: number | null;
}

interface AiAnswer {
  title?: string;
  explanation?: string;
  provisions?: unknown;
  steps?: unknown;
  sources?: unknown;
  whenLawyer?: string;
  emergency?: unknown;
  askState?: unknown;
  uncertain?: unknown;
}

function sanitizeAnswer(raw: AiAnswer) {
  const asStringArray = (v: unknown): string[] =>
    Array.isArray(v) ? v.filter((s): s is string => typeof s === 'string').slice(0, 12) : [];

  const asSources = (v: unknown): { label: string; url: string }[] => {
    if (!Array.isArray(v)) return [];
    return v
      .filter(
        (s): s is { label?: unknown; url?: unknown } =>
          typeof s === 'object' && s !== null && typeof (s as { url?: unknown }).url === 'string'
      )
      .map((s) => ({
        label: clampText(s.label, 120) || 'Official source',
        url: clampText(s.url, 300),
      }))
      .filter((s) => {
        try {
          const host = new URL(s.url).hostname.replace(/^www\./, '');
          return OFFICIAL_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`));
        } catch {
          return false;
        }
      })
      .slice(0, 6);
  };

  const explanation = clampText(raw.explanation, 4000).trim();
  return {
    title: clampText(raw.title, 120).trim() || 'Legal information',
    explanation: explanation || 'I could not prepare a reliable answer for this question.',
    provisions: asStringArray(raw.provisions),
    steps: asStringArray(raw.steps),
    sources: asSources(raw.sources),
    whenLawyer: clampText(raw.whenLawyer, 1500).trim(),
    emergency: raw.emergency === true,
    askState: raw.askState === true,
    uncertain: raw.uncertain === true,
  };
}

// Text-search retrieval from rights_kb. The database function never returns
// draft records. A minimum rank keeps clearly off-topic questions from
// injecting unrelated legal excerpts into the prompt.
const KB_MIN_RANK = 0.01;

async function retrieveKnowledge(question: string): Promise<KbRecord[]> {
  try {
    const supabase = await createServiceClient();
    const { data, error } = await supabase.rpc('match_rights_kb', {
      p_query: question,
      p_limit: 4,
    });
    if (error) {
      console.error('kb retrieval failed', error.message);
      return [];
    }
    return ((data ?? []) as KbRecord[])
      .filter((r) => (r.rank ?? 0) >= KB_MIN_RANK)
      .slice(0, 4);
  } catch (err) {
    // Retrieval is an enhancement: on database failure answer without it rather
    // than failing the whole request.
    console.error('kb retrieval error', err instanceof Error ? err.message : err);
    return [];
  }
}

function buildKbContext(records: KbRecord[]): string {
  return records
    .map((r) => {
      const status =
        r.verification_status === 'legal_reviewed' ? 'LEGAL_REVIEWED' : 'SOURCE_VERIFIED';
      const parts = [
        `[${status}] ${r.title} (category: ${r.category}; jurisdiction: ${r.jurisdiction_scope ?? 'Central'}${r.applicable_state ? `; state: ${r.applicable_state}` : ''})`,
        `Explanation: ${r.explanation}`,
      ];
      if (r.example) parts.push(`Example: ${r.example}`);
      if (r.provisions?.length) parts.push(`Legal provisions: ${r.provisions.join('; ')}`);
      if (r.steps?.length) parts.push(`Practical steps: ${r.steps.join(' | ')}`);
      if (r.source_urls?.length) parts.push(`Official sources: ${r.source_urls.join(', ')}`);
      return parts.join('\n');
    })
    .join('\n\n---\n\n');
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('AI_API_KEY');
    const provider = Deno.env.get('AI_PROVIDER') ?? 'openai-compatible';
    const model = Deno.env.get('AI_MODEL') ?? 'gpt-4o-mini';
    const baseUrl = Deno.env.get('AI_BASE_URL') ?? 'https://api.openai.com/v1';

    if (!apiKey) {
      return jsonError(503, 'AI service is not configured yet.');
    }

    if (req.method !== 'POST') {
      return jsonError(405, 'Method not allowed.');
    }

    let body: AskRequest;
    try {
      body = await req.json();
    } catch {
      return jsonError(400, 'Invalid request body.');
    }

    const question = clampText(body.question, 2000).trim();
    if (!question) {
      return jsonError(400, 'Please type your question.');
    }

    const language = clampText(body.language, 5) || 'en';
    const languageName = LANGUAGE_NAMES[language] ?? 'English';

    const history: ChatTurn[] = Array.isArray(body.history)
      ? body.history
          .filter(
            (t): t is ChatTurn =>
              typeof t === 'object' &&
              t !== null &&
              (t as ChatTurn).role === 'user' ||
              (t as ChatTurn).role === 'assistant'
          )
          .map((t) => ({
            role: t.role === 'assistant' ? 'assistant' : 'user',
            content: clampText(t.content, 2000),
          }))
          .filter((t) => t.content.length > 0)
          .slice(-8)
      : [];

    const clientHash = await hashClient(req);
    const allowed = await checkRateLimit(clientHash);
    if (!allowed) {
      return jsonError(429, 'Too many requests. Please wait a moment and try again.');
    }

    const kbRecords = await retrieveKnowledge(question);
    let systemPrompt = SYSTEM_PROMPT.replace('{language}', languageName);
    if (kbRecords.length > 0) {
      systemPrompt += KB_CONTEXT_TEMPLATE.replace('{kbContext}', buildKbContext(kbRecords));
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45_000);

    let providerResponse: Response;
    try {
      providerResponse = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            ...history,
            { role: 'user', content: question },
          ],
          temperature: 0.3,
          response_format: { type: 'json_object' },
        }),
        signal: controller.signal,
      });
    } catch (fetchError) {
      clearTimeout(timeout);
      console.error('AI provider unreachable', fetchError instanceof Error ? fetchError.message : fetchError);
      return jsonError(502, 'The AI service could not be reached. Please try again shortly.');
    }
    clearTimeout(timeout);

    if (!providerResponse.ok) {
      const errText = await providerResponse.text().catch(() => '');
      console.error('AI provider error', providerResponse.status, errText.slice(0, 500));
      return jsonError(502, 'The AI service returned an error. Please try again shortly.');
    }

    const data = await providerResponse.json().catch(() => null);
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== 'string') {
      console.error('AI provider returned unexpected shape');
      return jsonError(502, 'The AI service returned an unexpected response.');
    }

    let parsed: AiAnswer;
    try {
      parsed = JSON.parse(content);
    } catch {
      console.error('AI provider returned non-JSON content');
      return jsonError(502, 'The AI service returned an unexpected response.');
    }

    return new Response(
      JSON.stringify({
        answer: sanitizeAnswer(parsed),
        mode: 'live-ai',
        kbSources: kbRecords.map((r) => ({
          topicId: r.topic_id,
          title: r.title,
          category: r.category,
          verificationStatus: r.verification_status,
          jurisdictionScope: r.jurisdiction_scope,
          sourceUrls: r.source_urls ?? [],
        })),
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      },
    );
  } catch (err) {
    console.error('ai-assistant unexpected error', err instanceof Error ? err.message : err);
    return jsonError(500, 'Something went wrong. Please try again.');
  }
});
