import { AlertTriangle } from 'lucide-react';

export default function PlaceholderNotice({ module }: { module: string }) {
  return (
    <div className="rounded-xl border border-gold-400/40 bg-gold-400/10 px-4 py-3">
      <p className="flex items-start gap-2.5 text-sm text-navy-800">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-gold-500" />
        <span>
          <strong className="font-semibold">{module}</strong> is part of the next development
          stage. This page currently shows the planned experience with sample content.
        </span>
      </p>
    </div>
  );
}
