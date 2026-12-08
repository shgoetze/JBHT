import React from 'react';
import { Badge, BadgeTone } from './Badge';

interface KpiCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: BadgeTone;
  subtext?: string;
  accent?: 'gold' | 'blue' | 'emerald' | 'crimson' | 'none';
}

const ACCENT_BORDER: Record<NonNullable<KpiCardProps['accent']>, string> = {
  gold: 'border-t-2 border-t-amber-500',
  blue: 'border-t-2 border-t-blue-600',
  emerald: 'border-t-2 border-t-emerald-600',
  crimson: 'border-t-2 border-t-red-600',
  none: '',
};

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  delta,
  deltaTone = 'slate',
  subtext,
  accent = 'none',
}) => {
  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-shadow ${ACCENT_BORDER[accent]}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </span>
        {delta && <Badge tone={deltaTone}>{delta}</Badge>}
      </div>
      <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 num-mono">
        {value}
      </div>
      {subtext && <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">{subtext}</p>}
    </div>
  );
};
