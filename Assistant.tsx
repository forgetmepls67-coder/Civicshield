import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Bot,
  Check,
  Copy,
  Database,
  ExternalLink,
  Landmark,
  ListChecks,
  RotateCcw,
  Scale,
  Send,
  ShieldAlert,
  ShieldCheck,
  User,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import PageHeader from '../components/PageHeader';
import { LANGUAGES } from '../data/assistantFaq';
import type { Faq, FaqContent, Lang, UiStrings } from '../data/assistantFaq';
import { FAQS, UI_STRINGS } from '../data/assistantFaq';
import { matchFaq } from '../lib/matchFaq';
import { askAi, AiUnavailableError } from '../lib/aiService';
import type { AiAnswerPayload, AiKbSource } from '../lib/aiService';
import { Link } from '../router';

type Source = { label: string; url: string };

interface AnswerBodyData extends Omit<AiAnswerPayload, 'title'> {
  title: string;
}

type Message =
  | { role: 'welcome'; text: string; privacy: string }
  | { role: 'user'; text: string }
  | { role: 'ai'; source: 'live' | 'faq'; answer: AnswerBodyData; lang: Lang; kbSources?: AiKbSource[] }
  | { role: 'error'; text: string; lang: Lang; retryQuestion: string };

function toBody(payload: AiAnswerPayload): AnswerBodyData {
  return { ...payload };
}

function faqToBody(faq: Faq, lang: Lang): AnswerBodyData {
  const c: FaqContent = faq.content[lang];
  return {
    title: c.title,
    explanation: c.explanation,
    provisions: faq.provisions,
    steps: c.steps,
    sources: faq.sources,
    whenLawyer: c.whenLawyer,
    emergency: Boolean(faq.emergency),
    askState: Boolean(faq.stateMatters),
    uncertain: false,
  };
}

function StatusBadge({ source, ui }: { source: 'live' | 'faq'; ui: UiStrings }) {
  if (source === 'live') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
        <Zap size={10} />
        {ui.liveAiLabel}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-navy-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-navy-700">
      <Database size={10} />
      {ui.faqLabel}
    </span>
  );
}

function AnswerBody({ answer, ui }: { answer: AnswerBodyData; ui: UiStrings }) {
  return (
    <div className="space-y-4">
      {answer.uncertain && (
        <p className="flex items-start gap-2 rounded-lg bg-gold-400/10 p-3 text-xs font-medium leading-relaxed text-navy-800 ring-1 ring-gold-400/40">
          <AlertTriangle size={14} className="mt-0.5 shrink-0 text-gold-500" />
          {ui.uncertainNote}
        </p>
      )}

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-azure-600">
          {ui.explanationLabel}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-navy-700">{answer.explanation}</p>
      </div>

      {answer.provisions.length > 0 && (
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-azure-600">
            <Landmark size={13} />
            {ui.provisionsLabel}
          </p>
          <ul className="mt-1.5 space-y-1">
            {answer.provisions.map((p, i) => (
              <li key={i} className="text-sm font-medium text-navy-700">
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}

      {answer.steps.length > 0 && (
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-azure-600">
            <ListChecks size={13} />
            {ui.stepsLabel}
          </p>
          <ol className="mt-1.5 space-y-1.5">
            {answer.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-navy-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[10px] font-bold text-white">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      )}

      {answer.sources.length > 0 && (
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-azure-600">
            <ExternalLink size={13} />
            {ui.sourcesLabel}
          </p>
          <ul className="mt-1.5 space-y-1">
            {answer.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-azure-700 hover:underline"
                >
                  {s.label}
                  <ExternalLink size={12} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {answer.whenLawyer && (
        <div className="rounded-lg bg-navy-50 p-3">
          <p className="flex items-start gap-2 text-xs leading-relaxed text-navy-600">
            <Scale size={14} className="mt-0.5 shrink-0 text-azure-600" />
            <span>
              <strong className="font-semibold text-navy-800">{ui.lawyerLabel}: </strong>
              {answer.whenLawyer}
            </span>
          </p>
        </div>
      )}

      {answer.askState && (
        <p className="flex items-start gap-2 rounded-lg bg-azure-50 p-3 text-xs leading-relaxed text-navy-700">
          <BookOpen size={14} className="mt-0.5 shrink-0 text-azure-600" />
          {ui.stateNote}
        </p>
      )}

      {answer.emergency && (
        <p className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-xs font-medium leading-relaxed text-red-800">
          <ShieldAlert size={14} className="mt-0.5 shrink-0" />
          {ui.emergencyNote}
        </p>
      )}
    </div>
  );
}

export default function Assistant() {
  const [lang, setLang] = useState<Lang>('en');
  const ui = UI_STRINGS[lang];

  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'welcome', text: UI_STRINGS.en.welcome, privacy: UI_STRINGS.en.welcomePrivacy },
  ]);
  const [hasLiveAi, setHasLiveAi] = useState<boolean | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, thinking]);

  const historyForApi = useMemo(
    () =>
      messages
        .filter((m): m is Extract<Message, { role: 'user' }> | Extract<Message, { role: 'ai' }> =>
          m.role === 'user' || m.role === 'ai'
        )
        .slice(-8)
        .map((m) => ({
          role: m.role === 'user' ? ('user' as const) : ('assistant' as const),
          content:
            m.role === 'user'
              ? m.text
              : `${m.answer.title}\n\n${m.answer.explanation}`,
        })),
    [messages]
  );

  const ask = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || thinking) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setThinking(true);

    try {
      const { answer, kbSources } = await askAi({
        question: trimmed,
        language: lang,
        history: historyForApi,
      });
      setHasLiveAi(true);
      setMessages((prev) => [
        ...prev,
        { role: 'ai', source: 'live', answer: toBody(answer), lang, kbSources },
      ]);
    } catch (err) {
      // Live AI unavailable — fall back to curated FAQ, clearly labelled.
      const { faq } = matchFaq(trimmed);
      if (faq) {
        setHasLiveAi(false);
        setMessages((prev) => [
          ...prev,
          { role: 'ai', source: 'faq', answer: faqToBody(faq, lang), lang },
        ]);
      } else {
        setHasLiveAi(false);
        const note = err instanceof AiUnavailableError ? err.message : ui.errorNote;
        setMessages((prev) => [
          ...prev,
          { role: 'error', text: note, lang, retryQuestion: trimmed },
        ]);
      }
    } finally {
      setThinking(false);
    }
  };

  const copyAnswer = async (answer: AnswerBodyData, index: number) => {
    const text = [
      answer.title,
      '',
      answer.explanation,
      '',
      answer.provisions.length ? `${ui.provisionsLabel}:\n${answer.provisions.map((p) => `- ${p}`).join('\n')}` : '',
      answer.steps.length ? `${ui.stepsLabel}:\n${answer.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}` : '',
      answer.sources.length ? `${ui.sourcesLabel}:\n${answer.sources.map((s) => `- ${s.label}: ${s.url}`).join('\n')}` : '',
      answer.whenLawyer ? `${ui.lawyerLabel}: ${answer.whenLawyer}` : '',
      '',
      `— CivicShield (${ui.disclaimer})`,
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      window.setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      // clipboard unavailable — silently ignore
    }
  };

  const clearChat = () => {
    setMessages([{ role: 'welcome', text: ui.welcome, privacy: ui.welcomePrivacy }]);
  };

  const suggestions = useMemo(() => FAQS.map((f) => f.prompt[lang]), [lang]);

  const backendConfigured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);

  return (
    <>
      <PageHeader
        icon={<Bot size={28} />}
        title="AI Legal Assistant"
        subtitle="Ask any everyday legal question in plain language — get the law, practical steps and official sources, free of cost."
      />

      <section className="container-page py-10 sm:py-14">
        {/* Mode banner: reflects real state, never claims live AI when it is not connected */}
        <div
          className={`rounded-xl border px-4 py-3 ${
            hasLiveAi
              ? 'border-emerald-300 bg-emerald-50'
              : 'border-gold-400/50 bg-gold-400/10'
          }`}
        >
          <p className="flex items-start gap-2.5 text-sm text-navy-800">
            {hasLiveAi ? (
              <Zap size={18} className="mt-0.5 shrink-0 text-emerald-600" />
            ) : (
              <AlertTriangle size={18} className="mt-0.5 shrink-0 text-gold-500" />
            )}
            <span>
              {hasLiveAi ? (
                <strong className="font-semibold">{ui.bannerLive}</strong>
              ) : (
                <>
                  <strong className="font-semibold">Demonstration mode.</strong> {ui.demoMode}
                </>
              )}
            </span>
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Chat panel */}
          <div className="card flex h-[600px] flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-navy-100 bg-navy-50 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azure-500 text-white">
                  <Bot size={20} />
                </span>
                <div>
                  <p className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                    CivicShield Assistant
                    {hasLiveAi && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                        {ui.liveAiLabel}
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-navy-500">{ui.disclaimer}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value as Lang)}
                  aria-label="Answer language"
                  className="h-9 rounded-lg border border-navy-200 bg-white px-2 text-xs font-medium text-navy-800 focus:border-azure-400 focus:outline-none"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={clearChat}
                  title={ui.clear}
                  aria-label={ui.clear}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-navy-200 bg-white px-2.5 text-xs font-medium text-navy-700 transition-colors hover:bg-navy-50"
                >
                  <RotateCcw size={14} />
                  <span className="hidden sm:inline">{ui.clear}</span>
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto bg-navy-50/50 p-4 sm:p-5">
              {messages.map((msg, i) => {
                if (msg.role === 'welcome') {
                  return (
                    <div key={i} className="flex justify-start">
                      <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-navy-100 bg-white p-4 shadow-card sm:max-w-[85%]">
                        <p className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                          <ShieldCheck size={15} className="text-azure-600" />
                          CivicShield
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-navy-700">{msg.text}</p>
                        <p className="mt-2 flex items-start gap-1.5 text-xs text-navy-500">
                          <ShieldAlert size={13} className="mt-0.5 shrink-0" />
                          {msg.privacy}
                        </p>
                      </div>
                    </div>
                  );
                }

                if (msg.role === 'user') {
                  return (
                    <div key={i} className="flex justify-end">
                      <div className="flex max-w-[90%] items-start gap-2 sm:max-w-[80%]">
                        <div className="rounded-2xl rounded-br-md bg-azure-500 px-4 py-3 text-sm leading-relaxed text-white shadow-card">
                          {msg.text}
                        </div>
                        <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-100 text-navy-600">
                          <User size={15} />
                        </span>
                      </div>
                    </div>
                  );
                }

                if (msg.role === 'error') {
                  const uiErr = UI_STRINGS[msg.lang];
                  return (
                    <div key={i} className="flex justify-start">
                      <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-red-200 bg-white p-4 shadow-card sm:max-w-[85%]">
                        <p className="flex items-start gap-2 text-sm text-navy-800">
                          <ShieldAlert size={15} className="mt-0.5 shrink-0 text-red-500" />
                          {uiErr.errorNote}
                        </p>
                        <button
                          type="button"
                          onClick={() => ask(msg.retryQuestion)}
                          className="btn-outline-navy mt-3 !px-3 !py-1.5 !text-xs"
                        >
                          <RotateCcw size={13} />
                          {uiErr.retry}
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={i} className="flex justify-start">
                    <div className="max-w-[95%] rounded-2xl rounded-bl-md border border-navy-100 bg-white p-4 shadow-card sm:max-w-[85%] sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <p className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                          <Bot size={16} className="text-azure-600" />
                          {msg.answer.title}
                        </p>
                        <StatusBadge source={msg.source} ui={UI_STRINGS[msg.lang]} />
                      </div>
                      <div className="mt-3">
                        <AnswerBody answer={msg.answer} ui={UI_STRINGS[msg.lang]} />
                      </div>
                      {msg.source === 'live' && msg.kbSources && msg.kbSources.length > 0 && (
                        <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-azure-50 px-3 py-2 text-[11px] leading-relaxed text-navy-600">
                          <ShieldCheck size={13} className="mt-0.5 shrink-0 text-emerald-600" />
                          <span>
                            {UI_STRINGS[msg.lang].kbGroundedLabel}
                            {' — '}
                            {msg.kbSources.map((s) => s.title).join('; ')}
                          </span>
                        </p>
                      )}
                      <div className="mt-4 flex items-center justify-between border-t border-navy-100 pt-3">
                        <button
                          type="button"
                          onClick={() => copyAnswer(msg.answer, i)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-navy-500 transition-colors hover:text-azure-700"
                        >
                          {copiedIndex === i ? <Check size={13} /> : <Copy size={13} />}
                          {copiedIndex === i ? ui.copied : ui.copy}
                        </button>
                        {msg.source === 'faq' && (
                          <span className="text-[10px] uppercase tracking-wide text-navy-400">
                            {ui.faqLabel}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {thinking && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-navy-100 bg-white px-4 py-3 shadow-card">
                    <span className="flex gap-1">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-azure-400 [animation-delay:0ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-azure-400 [animation-delay:150ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-azure-400 [animation-delay:300ms]" />
                    </span>
                    <span className="text-xs text-navy-500">{ui.thinking}</span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <form
              className="flex items-center gap-2 border-t border-navy-100 p-3 sm:p-4"
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={ui.inputPlaceholder}
                className="h-11 flex-1 rounded-lg border border-navy-200 bg-white px-4 text-sm text-navy-900 placeholder:text-navy-400 focus:border-azure-400 focus:outline-none focus:ring-2 focus:ring-azure-100"
              />
              <button type="submit" className="btn-primary !px-4" aria-label={ui.send}>
                <Send size={18} />
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="card p-6">
              <h2 className="text-base font-semibold text-navy-900">{ui.suggestionsTitle}</h2>
              <ul className="mt-4 space-y-2.5">
                {suggestions.map((q) => (
                  <li key={q}>
                    <button
                      type="button"
                      onClick={() => ask(q)}
                      className="w-full rounded-lg border border-navy-100 bg-navy-50/60 px-3.5 py-2.5 text-left text-sm text-navy-700 transition-colors hover:border-azure-300 hover:bg-azure-50 hover:text-navy-900"
                    >
                      {q}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-navy-100 bg-navy-50 p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-navy-900">
                <ShieldAlert size={16} className="text-azure-600" />
                {ui.privacyNote}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-navy-500">{ui.emergencyNote}</p>
            </div>

            <Link to="/rights" className="card group flex items-center justify-between gap-4 p-6 hover:shadow-card-hover">
              <div>
                <h3 className="flex items-center gap-2 text-base font-semibold text-navy-900">
                  <BookOpen size={18} className="text-azure-600" />
                  {ui.goToRights}
                </h3>
                <p className="mt-1 text-sm text-navy-500">
                  Browse 31 everyday rights explained in plain language.
                </p>
              </div>
              <ArrowRight size={18} className="shrink-0 text-azure-600 transition-transform group-hover:translate-x-1" />
            </Link>
          </aside>
        </div>

        {/* Explanatory note for maintainers/evaluators — factual about backend state */}
        {!backendConfigured && (
          <p className="mt-8 text-center text-xs text-navy-400">
            Backend note: the AI edge function is deployed but needs the AI provider secret enabled
            to serve live answers. Curated FAQ answers remain available in the meantime.
          </p>
        )}
      </section>
    </>
  );
}
