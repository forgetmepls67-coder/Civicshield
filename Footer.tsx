import { Landmark, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from '../router';
import ShieldLogo from './ShieldLogo';
import { NAV_LINKS } from './Navbar';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <ShieldLogo size={36} />
              <span className="text-lg font-bold text-white">
                Civic<span className="text-azure-300">Shield</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-200">
              An AI-powered legal awareness platform helping every Indian citizen understand their
              rights and access affordable legal assistance.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-azure-300">
              Modules
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.slice(1, 5).map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-navy-200 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-azure-300">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-navy-200 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-navy-200 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/rights" className="text-navy-200 transition-colors hover:text-white">
                  Know Your Rights
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-navy-200 transition-colors hover:text-white">
                  Find Legal Help
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-azure-300">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-navy-200">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-azure-400" />
                <span>
                  Innovation &amp; Design Thinking Project,
                  <br />
                  India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-azure-400" />
                <span>hello@civicshield.example</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Landmark size={16} className="shrink-0 text-azure-400" />
                <span>Aligned with UN SDG 16</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-navy-300 sm:flex-row">
          <p>© {year} CivicShield. An academic prototype for awareness purposes only.</p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-azure-400" />
            Justice Begins With Awareness
          </p>
        </div>
      </div>
    </footer>
  );
}
