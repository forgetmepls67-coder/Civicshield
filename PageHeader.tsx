import type { ReactNode } from 'react';
import { Link } from '../router';

export default function PageHeader({
  icon,
  title,
  subtitle,
  children,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(500px 260px at 80% 10%, rgba(56,189,248,0.3), transparent 60%)',
        }}
      />
      <div className="container-page relative py-14 sm:py-16">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-azure-300">
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <span className="mx-2 text-navy-400">/</span>
          {title}
        </p>
        <div className="mt-5 flex flex-col gap-6 sm:flex-row sm:items-center">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-azure-500/20 text-azure-300">
            {icon}
          </span>
          <div>
            <h1 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-200 sm:text-base">
              {subtitle}
            </p>
          </div>
        </div>
        {children && <div className="mt-8">{children}</div>}
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-azure-500 via-azure-400 to-navy-700" />
    </section>
  );
}
