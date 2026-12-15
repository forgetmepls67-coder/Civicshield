import { Compass, HeartHandshake, Target, Users } from 'lucide-react';
import { Link } from '../router';
import PageHeader from '../components/PageHeader';
import { MODULES } from './Home';

export default function About() {
  return (
    <>
      <PageHeader
        icon={<Compass size={28} />}
        title="About CivicShield"
        subtitle="An Innovation and Design Thinking academic project building equal access to justice for every Indian citizen."
      />

      <section className="container-page py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
              Why we built CivicShield
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-600">
              Every day, millions of Indians face legal problems — an unpaid salary, a withheld
              deposit, an unfair charge — without knowing that the law already protects them.
              Justice in India is not only slow and expensive; for many, it is simply
              unreachable.
            </p>
            <p className="mt-4 text-base leading-relaxed text-navy-600">
              CivicShield began as an Innovation and Design Thinking project with one question:
              <em> what if every citizen could understand their rights in their own words, for
              free, in under a minute?</em> The answer is a platform that speaks plain language,
              not legal jargon — designed with and for economically weaker communities.
            </p>
            <p className="mt-4 text-base leading-relaxed text-navy-600">
              We are building CivicShield in stages. This first release delivers the complete
              experience foundation; the AI assistant, full rights library, document generator and
              aid map arrive in the stages ahead.
            </p>
          </div>

          <div className="space-y-5">
            <div className="card flex gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-azure-50 text-azure-600">
                <Target size={22} />
              </span>
              <div>
                <h3 className="text-base font-semibold text-navy-900">Our Mission</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-500">
                  Make legal awareness instant, free and understandable for every Indian citizen,
                  regardless of income, education or language.
                </p>
              </div>
            </div>
            <div className="card flex gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-azure-50 text-azure-600">
                <Users size={22} />
              </span>
              <div>
                <h3 className="text-base font-semibold text-navy-900">Who It Serves</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-500">
                  Citizens who cannot afford lawyers — workers, tenants, consumers, women,
                  students and families navigating the system for the first time.
                </p>
              </div>
            </div>
            <div className="card flex gap-4 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-azure-50 text-azure-600">
                <HeartHandshake size={22} />
              </span>
              <div>
                <h3 className="text-base font-semibold text-navy-900">Aligned with SDG 16</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-500">
                  CivicShield directly supports UN Sustainable Development Goal 16 — Peace,
                  Justice and Strong Institutions — by closing the awareness gap before justice.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-navy-100 bg-navy-50 p-8 sm:p-10">
          <h2 className="font-serif text-2xl font-bold tracking-tight text-navy-900">
            The roadmap
          </h2>
          <ol className="mt-8 space-y-6">
            {[
              {
                stage: 'Stage 1 — Current',
                title: 'Experience Foundation',
                text: 'Complete visual identity, homepage, navigation and every module page with sample content. Live now.',
                live: true,
              },
              {
                stage: 'Stage 2',
                title: 'AI Assistant & Rights Library',
                text: 'A live AI legal assistant answering questions in plain language, and a complete, searchable rights library.',
              },
              {
                stage: 'Stage 3',
                title: 'Documents & Legal Aid Map',
                text: 'Guided document generation with downloads, plus an interactive map of free legal services near the user.',
              },
            ].map((item, i) => (
              <li key={item.stage} className="flex gap-5">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    item.live ? 'bg-azure-500 text-white' : 'border-2 border-navy-200 bg-white text-navy-500'
                  }`}
                >
                  {i + 1}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-azure-600">
                    {item.stage}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-navy-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-navy-500">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MODULES.map(({ to, icon: Icon, title, description }) => (
            <Link key={to} to={to} className="card group p-6 hover:-translate-y-1 hover:shadow-card-hover">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-azure-50 text-azure-600 transition-colors group-hover:bg-azure-500 group-hover:text-white">
                <Icon size={20} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-navy-900">{title}</h3>
              <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-navy-500">
                {description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
