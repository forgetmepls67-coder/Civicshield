import { useState } from 'react';
import { Menu, Scale, X } from 'lucide-react';
import { Link, useRouter } from '../router';
import ShieldLogo from './ShieldLogo';

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'AI Legal Assistant', to: '/assistant' },
  { label: 'Know Your Rights', to: '/rights' },
  { label: 'Legal Document Generator', to: '/documents' },
  { label: 'Find Legal Help', to: '/help' },
  { label: 'About Us', to: '/about' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { path } = useRouter();

  const isActive = (to: string) => path === to;

  return (
    <header className="sticky top-0 z-50 border-b border-navy-100 bg-white/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <ShieldLogo size={38} />
          <span className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-navy-900">
              Civic<span className="text-azure-600">Shield</span>
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-navy-400">
              Justice for every citizen
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.to)
                  ? 'bg-navy-50 text-azure-700'
                  : 'text-navy-700 hover:bg-navy-50 hover:text-navy-900'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link to="/assistant" className="btn-primary !px-4 !py-2.5">
            <Scale size={16} />
            Get Help
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-100 text-navy-800 transition-colors hover:bg-navy-50 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-navy-100 bg-white lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'bg-navy-50 text-azure-700'
                    : 'text-navy-700 hover:bg-navy-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/assistant" onClick={() => setOpen(false)} className="btn-primary mt-2">
              <Scale size={16} />
              Get Help
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
