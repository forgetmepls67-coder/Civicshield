import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle2,
  ListChecks,
  Search,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import {
  OFFICIAL_SOURCES,
  RIGHTS_CATEGORIES,
} from '../data/rights';
import type { Right, RightsCategory } from '../data/rights';
import { Link, useRouter } from '../router';

const CATEGORY_COUNTS = Object.fromEntries(
  RIGHTS_CATEGORIES.map((c) => [c.slug, c.rights.length])
);

const DISCLAIMER =
  'This page shares general legal information for awareness, not professional legal advice. Laws, rules and procedures change and can vary by state. For a specific legal problem, consult a lawyer or your District Legal Services Authority.';

function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-xl border border-navy-200 bg-navy-50 ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      <p className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-600">
        <AlertCircle size={18} className="mt-0.5 shrink-0 text-azure-600" />
        {DISCLAIMER}
      </p>
    </div>
  );
}

/* ---------------------------------- Library ---------------------------------- */

type SearchHit = {
  category: RightsCategory;
  right: Right;
};

function searchRights(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const hits: SearchHit[] = [];
  for (const category of RIGHTS_CATEGORIES) {
    for (const right of category.rights) {
      const haystack = [
        right.title,
        right.plain,
        right.applies,
        right.law.join(' '),
        category.name,
      ]
        .join(' ')
        .toLowerCase();
      if (haystack.includes(q)) {
        hits.push({ category, right });
      }
    }
  }
  return hits;
}

export default function Rights() {
  const [query, setQuery] = useState('');
  const hits = useMemo(() => searchRights(query), [query]);
  const searching = query.trim().length > 0;

  return (
    <>
      <PageHeader
        icon={<BookOpen size={28} />}
        title="Know Your Rights"
        subtitle="Everyday rights explained in plain language — what the law gives you, when it applies, and what you can do."
      />

      <section className="container-page py-10 sm:py-14">
        {/* Search */}
        <div className="relative mx-auto max-w-2xl">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rights and legal topics — try 'deposit', 'harassment', 'OTP'..."
            aria-label="Search rights and legal topics"
            className="h-12 w-full rounded-xl border border-navy-200 bg-white py-3.5 pl-11 pr-11 text-sm text-navy-900 placeholder:text-navy-400 shadow-card focus:border-azure-400 focus:outline-none focus:ring-2 focus:ring-azure-100"
          />
          {searching && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-navy-400 transition-colors hover:bg-navy-50 hover:text-navy-700"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {searching ? (
          <div className="mx-auto mt-8 max-w-3xl">
            <p className="text-sm font-medium text-navy-700" aria-live="polite">
              {hits.length > 0
                ? `${hits.length} result${hits.length === 1 ? '' : 's'} for "${query.trim()}"`
                : `No results for "${query.trim()}"`}
            </p>
            {hits.length === 0 && (
              <div className="card mt-4 p-6 text-center">
                <p className="text-sm text-navy-500">
                  Try another word — like "salary", "landlord", "police", "FIR" or "online".
                </p>
                <Link to="/assistant" className="btn-primary mt-5">
                  <Bot size={18} />
                  Ask the AI Legal Assistant
                </Link>
              </div>
            )}
            <ul className="mt-4 space-y-3">
              {hits.map(({ category, right }) => (
                <li key={`${category.slug}-${right.id}`}>
                  <Link
                    to={`/rights/${category.slug}#${right.id}`}
                    className="card block p-5 hover:-translate-y-0.5 hover:shadow-card-hover"
                  >
                    <span className="rounded-full bg-azure-50 px-3 py-1 text-xs font-semibold text-azure-700">
                      {category.name}
                    </span>
                    <h2 className="mt-3 text-base font-semibold text-navy-900">{right.title}</h2>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-navy-500">
                      {right.plain}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            {/* Category cards */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {RIGHTS_CATEGORIES.map(({ slug, name, icon: Icon, tagline }) => (
                <Link
                  key={slug}
                  to={`/rights/${slug}`}
                  className="card group flex flex-col p-6 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-azure-50 text-azure-600 transition-colors group-hover:bg-azure-500 group-hover:text-white">
                    <Icon size={24} />
                  </span>
                  <h2 className="mt-5 text-lg font-semibold text-navy-900">{name}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">{tagline}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-azure-600">
                    Explore {CATEGORY_COUNTS[slug]} topics
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-10">
              <Disclaimer />
            </div>

            <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl bg-navy-950 p-8 text-center text-white sm:flex-row sm:justify-between sm:text-left">
              <div>
                <h2 className="text-lg font-semibold">Did not find what you were looking for?</h2>
                <p className="mt-1 text-sm text-navy-200">
                  Ask the AI Legal Assistant in your own words — it answers in plain language.
                </p>
              </div>
              <Link to="/assistant" className="btn-primary shrink-0">
                <Bot size={18} />
                Ask Legal AI
              </Link>
            </div>
          </>
        )}
      </section>
    </>
  );
}

/* ------------------------------- Category page ------------------------------- */

function RightCard({ right }: { right: Right }) {
  return (
    <article id={right.id} className="card scroll-mt-24 p-6 sm:p-8">
      <h2 className="font-serif text-xl font-bold tracking-tight text-navy-900 sm:text-2xl">
        {right.title}
      </h2>

      <div className="mt-5">
        <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-azure-700">
          <BookOpen size={14} />
          In simple words
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-600 sm:text-base">{right.plain}</p>
      </div>

      <div className="mt-5 rounded-xl bg-azure-50 p-4 sm:p-5">
        <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-azure-700">
          <CheckCircle2 size={14} />
          When does this apply?
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-700">{right.applies}</p>
      </div>

      <div className="mt-5">
        <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-azure-700">
          <ListChecks size={14} />
          What can I do?
        </h3>
        <ol className="mt-3 space-y-2.5">
          {right.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-navy-600">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[11px] font-bold text-white">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6 border-t border-navy-100 pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-400">
          Legal basis
        </h3>
        <ul className="mt-2 space-y-1.5">
          {right.law.map((ref) => (
            <li key={ref} className="text-sm font-medium text-navy-700">
              {ref}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function RightsCategoryPage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const category = RIGHTS_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return (
      <section className="container-page flex flex-col items-center py-24 text-center">
        <h1 className="font-serif text-2xl font-bold text-navy-900">Category not found</h1>
        <p className="mt-2 max-w-sm text-sm text-navy-500">
          The rights category you are looking for does not exist.
        </p>
        <button type="button" onClick={() => navigate('/rights')} className="btn-primary mt-8">
          <ArrowLeft size={18} />
          Back to Rights Library
        </button>
      </section>
    );
  }

  return (
    <>
      <PageHeader
        icon={<category.icon size={28} />}
        title={category.name}
        subtitle={category.tagline}
      >
        <button
          type="button"
          onClick={() => navigate('/rights')}
          className="btn-outline-light"
        >
          <ArrowLeft size={16} />
          Back to Rights Library
        </button>
      </PageHeader>

      <section className="container-page py-10 sm:py-14">
        <div className="mx-auto max-w-3xl space-y-6">
          {category.rights.map((right) => (
            <RightCard key={right.id} right={right} />
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl space-y-6">
          <Disclaimer />

          <div className="card p-6">
            <h2 className="text-base font-semibold text-navy-900">Official sources</h2>
            <ul className="mt-3 space-y-2">
              {OFFICIAL_SOURCES.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-azure-700 hover:text-azure-600 hover:underline"
                  >
                    {source.label}
                    <ArrowRight size={13} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-2xl bg-navy-950 p-8 text-center text-white sm:flex-row sm:justify-between sm:text-left">
            <div>
              <h2 className="text-lg font-semibold">Still have questions?</h2>
              <p className="mt-1 text-sm text-navy-200">
                Ask the AI Legal Assistant — it explains any of these topics in your own words.
              </p>
            </div>
            <Link to="/assistant" className="btn-primary shrink-0">
              <Bot size={18} />
              Ask Legal AI
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
