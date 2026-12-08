import React, { useMemo, useState } from 'react';
import {
  Mic,
  AlertOctagon,
  Sparkles,
  Repeat,
  FileText,
  ExternalLink,
  Calendar,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Badge } from '../components/Badge';
import {
  CONFERENCES_2026,
  FORM_8K_AUDIT_2026,
  NARRATIVE_ARC_STAGES,
} from '../data/conferences';
import { PageId } from '../types';

interface ConferencesPageProps {
  onNavigate: (page: PageId) => void;
}

export const ConferencesPage: React.FC<ConferencesPageProps> = ({ onNavigate }) => {
  const [quarterFilter, setQuarterFilter] = useState<string>('All');
  const [impactFilter, setImpactFilter] = useState<'All' | 'HighOnly'>('All');
  const [execFilter, setExecFilter] = useState<string>('All');

  const filteredConferences = useMemo(() => {
    return CONFERENCES_2026.filter((c) => {
      if (quarterFilter !== 'All' && c.quarter !== quarterFilter) return false;
      if (impactFilter === 'HighOnly' && c.impactLevel === 'Baseline') return false;
      if (execFilter !== 'All' && !c.executives.some((ex) => ex.includes(execFilter))) return false;
      return true;
    });
  }, [quarterFilter, impactFilter, execFilter]);

  const laguna = CONFERENCES_2026.find((c) => c.id === 'ms-laguna-sep-2026')!;

  return (
    <div className="space-y-6">
      <SectionHeader
        tag="2026 Institutional Conference Audit (12 Verified Appearances)"
        title="J.B. Hunt Recent Investor Conferences: Revelations & Reiterations"
        subtitle="Full-year 2026 audit of J.B. Hunt appearances across Goldman Sachs, Stephens, Baird, Morgan Stanley Laguna, Deutsche Bank, Wells Fargo, Wolfe, BofA, JPM, Raymond James, Barclays & Evercore ISI."
        rightSlot={
          <button
            onClick={() => onNavigate('regfd')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:bg-slate-50 shadow-sm"
          >
            View Reg FD Mechanics <ExternalLink className="w-3.5 h-3.5 text-amber-600" />
          </button>
        }
      />

      {/* 4-Stage 2026 Narrative Evolution Strip */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-sm font-bold text-slate-900">
            2026 Management Narrative Arc: From $100M Cost-Out to 2027 Margin Repair
          </h2>
          <Badge tone="emerald">Cost-Out: $100M → $130M → $135M+ Achieved</Badge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {NARRATIVE_ARC_STAGES.map((st, idx) => (
            <div
              key={st.stage}
              className={`rounded-xl border p-3.5 ${
                idx === 2
                  ? 'border-red-200 bg-red-50/40'
                  : idx === 3
                  ? 'border-emerald-200 bg-emerald-50/40'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-slate-500 num-mono">{st.months}</span>
                <Badge tone={idx === 2 ? 'crimson' : idx === 3 ? 'emerald' : 'amber'}>
                  {st.costTarget}
                </Badge>
              </div>
              <div className="text-xs font-bold text-slate-900 mt-1.5">{st.stage}</div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{st.theme}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Market-Moving Event: Sep 15 Morgan Stanley Laguna */}
      <div className="rounded-2xl bg-[#0F172A] text-white p-5 sm:p-6 shadow-md border border-red-900/50 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-red-400" />
            <Badge tone="crimson">Featured Market-Moving Event • Sep 15, 2026</Badge>
            <span className="text-xs text-amber-300 font-semibold">{laguna.location}</span>
          </div>
          <span className="text-xs text-slate-300 num-mono">
            Stock Reaction: ~9%–13% Sell-Off (Sep 16)
          </span>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white">
            {laguna.conferenceName} — Rare Intra-Quarter Q3 Profit Warning
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Speakers: {laguna.executives.join(' • ')} | Host: {laguna.hostBank} ({laguna.analyst}) | Channel:{' '}
            <span className="text-amber-300 font-semibold">{laguna.disclosureChannel}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-3.5">
            <div className="text-[11px] uppercase tracking-wider text-red-300 font-bold">
              Q3 EPS Guidance Cut
            </div>
            <div className="text-xl font-extrabold num-mono text-white mt-1">-5% to -10% QoQ</div>
            <p className="text-[11px] text-slate-300 mt-1">
              Implied ~$1.72–$1.81 vs. Q2 $1.91 (actual Q3 printed $1.82 at top of warned band).
            </p>
          </div>
          <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-3.5">
            <div className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">
              Driver Recruiting + Diesel Shock
            </div>
            <div className="text-xl font-extrabold num-mono text-white mt-1">~$25M + $10M+</div>
            <p className="text-[11px] text-slate-300 mt-1">
              Frontloaded driver onboarding + &quot;abnormal&quot; wholesale diesel spread compression + medical claims.
            </p>
          </div>
          <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-3.5">
            <div className="text-[11px] uppercase tracking-wider text-blue-300 font-bold">
              Reg FD Channel Mechanics
            </div>
            <div className="text-xl font-extrabold text-white mt-1">No Form 8-K</div>
            <p className="text-[11px] text-slate-300 mt-1">
              Delivered orally on an advance-noticed (Sep 10) after-hours open webcast; zero Sep 2026 Form 8-K filings.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-500 mr-1">Quarter:</span>
          {['All', "Q4 '26", "Q3 '26", "Q2 '26", "Q1 '26"].map((q) => (
            <button
              key={q}
              onClick={() => setQuarterFilter(q)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                quarterFilter === q
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={execFilter}
            onChange={(e) => setExecFilter(e.target.value)}
            className="text-xs rounded-xl border border-slate-200 px-3 py-1.5 bg-slate-50 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
          >
            <option value="All">All Presenting Executives</option>
            <option value="Brad Delco">Brad Delco (CFO)</option>
            <option value="Darren Field">Darren Field (Pres. Intermodal)</option>
            <option value="Spencer Frazier">Spencer Frazier (EVP Sales)</option>
            <option value="Brad Hicks">Brad Hicks (Pres. Dedicated)</option>
            <option value="Shelley Simpson">Shelley Simpson (CEO)</option>
          </select>

          <button
            onClick={() => setImpactFilter(impactFilter === 'All' ? 'HighOnly' : 'All')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              impactFilter === 'HighOnly'
                ? 'bg-amber-50 text-amber-800 border-amber-300'
                : 'bg-slate-50 text-slate-600 border-slate-200'
            }`}
          >
            {impactFilter === 'HighOnly' ? 'Showing High / Market-Moving Only' : 'Show All 12 Events'}
          </button>
        </div>
      </div>

      {/* Conference Cards Feed */}
      <div className="space-y-4">
        {filteredConferences.map((conf) => (
          <div
            key={conf.id}
            className={`bg-white rounded-2xl border p-5 shadow-sm space-y-4 ${
              conf.impactLevel === 'Market-Moving'
                ? 'border-red-300 ring-1 ring-red-100'
                : 'border-slate-200'
            }`}
          >
            {/* Card Header */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 num-mono">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" />
                    {conf.date}
                  </span>
                  <Badge tone="slate">{conf.quarter}</Badge>
                  <Badge
                    tone={
                      conf.impactLevel === 'Market-Moving'
                        ? 'crimson'
                        : conf.impactLevel === 'High'
                        ? 'amber'
                        : 'blue'
                    }
                  >
                    {conf.impactLevel}
                  </Badge>
                  <Badge tone="slate">{conf.disclosureChannel}</Badge>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-1.5 flex items-center gap-2">
                  <Mic className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  {conf.conferenceName}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Host: <strong className="text-slate-700">{conf.hostBank}</strong> ({conf.analyst}) •{' '}
                  {conf.location} • Speakers:{' '}
                  <span className="text-slate-700 font-medium">{conf.executives.join(', ')}</span>
                </p>
              </div>
            </div>

            {/* Headline */}
            <div className="text-xs font-semibold text-slate-800 bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-200">
              {conf.headline}
            </div>

            {/* Big Revelations vs Key Reiterations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  Big Revelations / New Disclosures
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {conf.revelations.map((rev) => (
                    <li key={rev} className="flex items-start gap-2 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 flex-shrink-0" />
                      <span>{rev}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50/30 p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-900">
                  <Repeat className="w-3.5 h-3.5 text-blue-600" />
                  Key Reiterations
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {conf.reiterations.map((reit) => (
                    <li key={reit} className="flex items-start gap-2 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                      <span>{reit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Market Takeaway */}
            <div className="text-xs text-slate-600 pt-1">
              <strong className="text-slate-900">Market &amp; Analyst Takeaway:</strong>{' '}
              {conf.marketTakeaway}
            </div>
          </div>
        ))}
      </div>

      {/* 2026 SEC Form 8-K Audit Log */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-slate-700" />
          <h3 className="text-sm font-bold text-slate-900">
            2026 SEC Form 8-K Filing Log (CIK 0000728535) — Conference &amp; Reg FD Verification
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2 px-3 font-semibold">Filing Date</th>
                <th className="py-2 px-3 font-semibold">Form 8-K Item(s)</th>
                <th className="py-2 px-3 font-semibold">Disclosure Subject</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {FORM_8K_AUDIT_2026.map((row) => (
                <tr
                  key={row.date}
                  className={row.items === 'NONE FILED' ? 'bg-amber-50/60 font-medium' : ''}
                >
                  <td className="py-2.5 px-3 num-mono font-semibold text-slate-900">{row.date}</td>
                  <td className="py-2.5 px-3">
                    <Badge tone={row.items === 'NONE FILED' ? 'crimson' : 'blue'}>
                      {row.items}
                    </Badge>
                  </td>
                  <td className="py-2.5 px-3 text-slate-700">{row.subject}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500">
          Verified absence of JBHT presentations at UBS Global Industrials &amp; TD Cowen Transportation conferences in calendar 2026.
        </p>
      </div>
    </div>
  );
};
