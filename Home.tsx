import {
  ArrowRight,
  Bot,
  FileText,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Link } from '../router';

export const MODULES = [
  {
    to: '/assistant',
    icon: Bot,
    title: 'AI Legal Assistant',
    description:
      'Ask everyday legal questions in plain language and get simple, instant guidance on your rights.',
    tag: 'Coming in Stage 2',
  },
  {
    to: '/rights',
    icon: Scale,
    title: 'Know Your Rights',
    description:
      'Browse fundamental and consumer rights explained clearly, with real-life situations and next steps.',
    tag: 'Coming in Stage 2',
  },
  {
    to: '/documents',
    icon: FileText,
    title: 'Legal Document Generator',
    description:
      'Create ready-to-use complaints, RTI requests and legal notices by answering a few simple questions.',
    tag: 'Coming in Stage 3',
  },
  {
    to: '/help',
    icon: HeartHandshake,
    title: 'Find Legal Help',
    description:
      'Locate legal aid clinics, helplines and free services near you, including NALSA and state aid boards.',
    tag: 'Coming in Stage 3',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(600px 300px at 15% 20%, rgba(56,189,248,0.35), transparent 60%), radial-gradient(500px 320px at 85% 70%, rgba(44,83,145,0.5), transparent 65%)',
          }}
        />
        <div className="container-page relative py-20 sm:py-24 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-azure-200 backdrop-blur">
                <Sparkles size={14} />
                AI-Powered Legal Awareness · SDG 16
              </span>
              <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Justice Begins
                <br />
                With <span className="text-azure-300">Awareness</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-200 sm:text-lg">
                CivicShield helps every Indian citizen understand their legal rights in plain
                language and connect with free, trustworthy legal assistance — no jargon, no heavy
                fees, no confusion.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link to="/assistant" className="btn-primary">
                  <Bot size={18} />
                  Ask Legal AI
                </Link>
                <Link to="/rights" className="btn-outline-light">
                  <Scale size={18} />
                  Know Your Rights
                </Link>
                <Link to="/help" className="btn-outline-light">
                  <HeartHandshake size={18} />
                  Find Legal Help
                </Link>
              </div>
              <p className="mt-6 flex items-center gap-2 text-xs text-navy-300">
                <ShieldCheck size={14} className="text-azure-400" />
                Free to use · Built for citizens, not lawyers
              </p>
            </div>

            <div className="relative hidden justify-center lg:flex" aria-hidden="true">
              <div className="animate-float rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-azure-500/20 text-azure-300">
                    <Scale size={22} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">"My landlord kept my deposit."</p>
                    <p className="text-xs text-navy-300">Asked just now</p>
                  </div>
                </div>
                <div className="mt-5 rounded-2xl bg-navy-900/80 p-5 text-sm leading-relaxed text-navy-100">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-azure-300">
                    <Sparkles size={13} /> CivicShield explains
                  </p>
                  You may be entitled to a full refund. Security deposits are typically returnable
                  after vacating, minus genuine deductions. Start with a written demand, then a
                  consumer or rent authority complaint.
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-navy-300">
                  <ArrowRight size={13} className="text-azure-400" />
                  Suggested next step: Generate a demand letter
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-azure-500 via-azure-400 to-navy-700" />
      </section>

      {/* Stats strip */}
      <section className="border-b border-navy-100 bg-navy-50">
        <div className="container-page grid grid-cols-2 gap-6 py-10 text-center lg:grid-cols-4">
          {[
            ['Plain language', 'No legal jargon'],
            ['Free guidance', 'Built for everyone'],
            ['Rights library', 'Everyday situations'],
            ['Legal aid map', 'Help near you'],
          ].map(([title, sub]) => (
            <div key={title}>
              <p className="text-lg font-bold text-navy-900 sm:text-xl">{title}</p>
              <p className="mt-1 text-sm text-navy-500">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Five modules, one mission
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-500">
              Each module of CivicShield removes one barrier between citizens and justice.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MODULES.map(({ to, icon: Icon, title, description, tag }) => (
              <Link
                key={to}
                to={to}
                className="card group flex flex-col p-6 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-azure-50 text-azure-600 transition-colors group-hover:bg-azure-500 group-hover:text-white">
                  <Icon size={24} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-navy-900">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">{description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-azure-600">
                  {tag}
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SDG 16 */}
      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-azure-400/30 bg-azure-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-azure-300">
              <Users size={14} />
              United Nations Sustainable Development Goal 16
            </span>
            <h2 className="mt-6 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
              Peace, Justice and Strong Institutions
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-200">
              SDG 16 calls for equal access to justice for all and accountable, transparent
              institutions. Yet millions of Indians face legal problems without knowing their
              rights or where to turn — the justice gap begins with an awareness gap.
            </p>
            <p className="mt-4 text-base leading-relaxed text-navy-200">
              CivicShield is our Innovation and Design Thinking response: a free, simple platform
              that turns legal knowledge into something every citizen can hold in their pocket.
            </p>
            <Link to="/about" className="btn-outline-light mt-8">
              Read our story
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: 'Target 16.3',
                text: 'Advance the rule of law and ensure equal access to justice for all.',
              },
              {
                title: 'Target 16.6',
                text: 'Build effective, accountable and transparent institutions.',
              },
              {
                title: 'Target 16.10',
                text: 'Ensure public access to information and fundamental freedoms.',
              },
              {
                title: 'Our pledge',
                text: 'Leave no citizen behind because of language, income or distance.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-colors hover:border-azure-400/40"
              >
                <p className="flex items-center gap-2 text-sm font-bold text-azure-300">
                  <ShieldCheck size={16} />
                  {item.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-navy-200">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
