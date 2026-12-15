import { HeartHandshake, MapPin, Phone, Search } from 'lucide-react';
import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import PlaceholderNotice from '../components/PlaceholderNotice';

const HELP = [
  {
    name: 'NALSA — National Legal Services Authority',
    type: 'National Body',
    detail:
      'Free legal aid to eligible citizens across India. Helpline 15100 operates on all days.',
    contact: 'Helpline: 15100 · nalsa.gov.in',
  },
  {
    name: 'State Legal Services Authority (SLSA)',
    type: 'State Level',
    detail:
      'Every state has a legal services authority providing free lawyers, lok adalats and counselling.',
    contact: 'Find your state office at nalsa.gov.in',
  },
  {
    name: 'District Legal Services Authority (DLSA)',
    type: 'District Level',
    detail:
      'Located in every district court complex. Walk in for free legal advice and aid applications.',
    contact: 'Visit your district court',
  },
  {
    name: 'Consumer Helpline — Jago Grahak Jago',
    type: 'Consumer',
    detail:
      'National consumer helpline for complaints about products and services. Register at consumerhelpline.gov.in or call 1915.',
    contact: 'Helpline: 1915',
  },
  {
    name: 'National Commission for Women',
    type: 'Women’s Rights',
    detail:
      'Assistance for women facing harassment, violence or discrimination. Complaints accepted online.',
    contact: 'Helpline: 7827170170',
  },
  {
    name: 'Childline India',
    type: 'Children',
    detail:
      '24x7 free helpline for children in distress — abuse, missing, child labour and more.',
    contact: 'Helpline: 1098',
  },
];

export default function Help() {
  const [query, setQuery] = useState('');
  const visible = HELP.filter(
    (h) =>
      h.name.toLowerCase().includes(query.toLowerCase()) ||
      h.type.toLowerCase().includes(query.toLowerCase()) ||
      h.detail.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <PageHeader
        icon={<HeartHandshake size={28} />}
        title="Find Legal Help"
        subtitle="Free and affordable legal aid services across India — helplines, authorities and clinics you can trust."
      />

      <section className="container-page py-10 sm:py-14">
        <PlaceholderNotice module="The interactive legal aid map" />

        <div className="relative mt-8 max-w-xl">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, city, or type of help..."
            className="h-12 w-full rounded-xl border border-navy-200 bg-white pl-11 pr-4 text-sm text-navy-900 placeholder:text-navy-400 shadow-card focus:border-azure-400 focus:outline-none focus:ring-2 focus:ring-azure-100"
          />
        </div>

        {visible.length === 0 ? (
          <p className="mt-10 text-center text-sm text-navy-500">
            No services match "{query}". Try a different word, like "consumer" or "women".
          </p>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((h) => (
              <article key={h.name} className="card p-6 hover:-translate-y-1 hover:shadow-card-hover">
                <span className="rounded-full bg-azure-50 px-3 py-1 text-xs font-semibold text-azure-700">
                  {h.type}
                </span>
                <h2 className="mt-4 text-base font-semibold leading-snug text-navy-900">{h.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{h.detail}</p>
                <p className="mt-4 flex items-start gap-2 border-t border-navy-100 pt-3 text-sm font-medium text-navy-700">
                  <Phone size={15} className="mt-0.5 shrink-0 text-azure-600" />
                  {h.contact}
                </p>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-navy-100 bg-navy-50 p-8 text-center">
          <MapPin size={28} className="text-azure-600" />
          <h2 className="text-lg font-semibold text-navy-900">Interactive map coming in Stage 3</h2>
          <p className="max-w-md text-sm leading-relaxed text-navy-500">
            The next stage adds a live map showing legal aid clinics, police stations and consumer
            forums closest to your location.
          </p>
        </div>
      </section>
    </>
  );
}
