import { FileText, Plus } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PlaceholderNotice from '../components/PlaceholderNotice';

const DOCS = [
  {
    name: 'Consumer Complaint',
    description:
      'Complain about a defective product, overcharging or poor service to the Consumer Commission.',
  },
  {
    name: 'RTI Application',
    description:
      'Ask any government office for information under the Right to Information Act, 2005.',
  },
  {
    name: 'Legal Notice (Deposit Refund)',
    description:
      'Demand return of your security deposit from a landlord or an employer in writing.',
  },
  {
    name: 'Salary Complaint',
    description:
      'Report unpaid or delayed wages to the labour commissioner with all required details.',
  },
  {
    name: 'Police Complaint (FIR)',
    description:
      'Draft a clear written complaint to file at your local police station.',
  },
  {
    name: 'Maintenance Application',
    description:
      'Apply for maintenance for a wife, child or dependent parent before the magistrate.',
  },
];

export default function Documents() {
  return (
    <>
      <PageHeader
        icon={<FileText size={28} />}
        title="Legal Document Generator"
        subtitle="Answer a few simple questions and download a ready-to-use legal document — no lawyer's language needed."
      />

      <section className="container-page py-10 sm:py-14">
        <PlaceholderNotice module="The document generator" />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DOCS.map((doc) => (
            <article key={doc.name} className="card group p-6 hover:-translate-y-1 hover:shadow-card-hover">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-azure-50 text-azure-600 transition-colors group-hover:bg-azure-500 group-hover:text-white">
                <FileText size={22} />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-navy-900">{doc.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-500">{doc.description}</p>
              <button
                type="button"
                disabled
                className="mt-5 inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-navy-200 px-3.5 py-2 text-sm font-semibold text-navy-400"
                title="Available in Stage 3"
              >
                <Plus size={15} />
                Start form (Stage 3)
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
