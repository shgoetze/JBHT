import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ReferenceLine,
} from 'recharts';
import { ArrowRight, Info, Users, Target, TrendingUp } from 'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { SectionHeader } from '../components/SectionHeader';
import { Badge } from '../components/Badge';
import {
  ANALYST_SENTIMENT,
  ESTIMATE_SUMMARIES,
  HISTORICAL_AND_FORWARD_EPS,
} from '../data/consensus';
import { SEGMENT_FINANCIALS } from '../data/financials';
import { JBHT_CORE } from '../data/jbhtCore';
import { PageId } from '../types';

interface OverviewConsensusPageProps {
  onNavigate: (page: PageId) => void;
}

export const OverviewConsensusPage: React.FC<OverviewConsensusPageProps> = ({ onNavigate }) => {
  const [ntmMode, setNtmMode] = useState<'ntm_blended' | 'ntm_4q'>('ntm_blended');

  const q4Block = ESTIMATE_SUMMARIES.q4_2026;
  const ntmBlock = ESTIMATE_SUMMARIES[ntmMode];
  const fy26Block = ESTIMATE_SUMMARIES.fy_2026;
  const fy27Block = ESTIMATE_SUMMARIES.fy_2027;

  const rangeBlocks = [q4Block, ntmBlock, fy26Block, fy27Block];

  const segmentOiDonut = SEGMENT_FINANCIALS.map((s) => ({
    name: s.shortName,
    code: s.code,
    value: Number(Math.max(s.quarters.TTM.oiM, 0).toFixed(1)),
    sharePct: s.ttmOiSharePct,
    color: s.color,
  }));

  const pt = ANALYST_SENTIMENT.priceTargets;
  const ptSpan = pt.high - pt.low;
  const currentPctPos = ((pt.current - pt.low) / ptSpan) * 100;
  const meanPctPos = ((pt.meanConsensus - pt.low) / ptSpan) * 100;

  return (
    <div className="space-y-6">
      <SectionHeader
        tag="Executive Summary & Consensus EPS"
        title="J.B. Hunt Transport Services (NASDAQ: JBHT)"
        subtitle="Consolidated 4-quarter snapshot, next-quarter (Q4 2026E) and NTM Wall Street consensus EPS estimates with analyst high/low dispersion, and segment profit mix as of December 8, 2026."
        rightSlot={
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs shadow-sm">
            <span className="text-slate-500 font-medium">Coverage Panel:</span>
            <span className="font-bold text-slate-900 num-mono">23 Analysts</span>
            <Badge tone="emerald">Moderate Buy</Badge>
          </div>
        }
      />

      {/* Top 4-KPI Consolidated Snapshot */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label="TTM Consolidated Revenue"
          value="$13.33B"
          delta="+10.6% YoY"
          deltaTone="emerald"
          accent="gold"
          subtext="Q4'25–Q3'26 exact: $13,325.2M ($11,228.4M ex-fuel, +6.1% YoY)"
        />
        <KpiCard
          label="TTM Operating Income & Margin"
          value="$960.1M"
          delta="7.20% (+35 bps)"
          deltaTone="emerald"
          accent="blue"
          subtext="JBI + DCS generate $918.4M (95.7% of total TTM operating profit)"
        />
        <KpiCard
          label="TTM EBITDA & Diluted EPS"
          value="$1.68B / $7.12"
          delta="+23.4% EPS YoY"
          deltaTone="emerald"
          accent="emerald"
          subtext="TTM EBITDA margin 12.63% ($1,682.8M); Q3'26 EPS $1.82 (+3.4% YoY)"
        />
        <KpiCard
          label="Enterprise Value & Leverage"
          value="$23.00B"
          delta="0.86x Net Debt/EBITDA"
          deltaTone="slate"
          accent="none"
          subtext="Lease-inclusive EV ($22.67B ex-op leases); 0.67x financial Net Debt/EBITDA"
        />
      </div>

      {/* Wall Street Consensus EPS Centerpiece: Q4 2026E & NTM */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-600" />
              <h2 className="text-base font-bold text-slate-900">
                Wall Street Consensus EPS Estimates — Next Quarter &amp; NTM
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Includes consensus mean, analyst high/low spread, and covering analyst count across Q4 2026E, NTM, FY 2026E, and FY 2027E.
            </p>
          </div>

          {/* NTM Basis Toggle */}
          <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 self-start">
            <button
              onClick={() => setNtmMode('ntm_blended')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                ntmMode === 'ntm_blended'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Calendar-Blended NTM ($9.69)
            </button>
            <button
              onClick={() => setNtmMode('ntm_4q')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                ntmMode === 'ntm_4q'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              4Q Sum NTM ($8.98)
            </button>
          </div>
        </div>

        {/* Highlight Cards: Next Quarter (Q4 2026E) and NTM */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Next Quarter Card */}
          <div className="rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50/60 to-white p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Badge tone="amber">Next Quarter • Q4 2026E</Badge>
                <div className="text-xs text-slate-500 mt-1">{q4Block.sublabel}</div>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                <Users className="w-3.5 h-3.5 text-amber-600" />
                <span className="num-mono">{q4Block.analystCount} Analysts</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-white rounded-lg border border-slate-200 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Consensus EPS
                </div>
                <div className="text-2xl font-extrabold text-slate-900 num-mono mt-1">
                  ${q4Block.consensusEps.toFixed(2)}
                </div>
                <div className="text-[11px] text-emerald-700 font-medium mt-0.5">
                  {q4Block.yoyGrowthLabel}
                </div>
              </div>
              <div className="bg-white rounded-lg border border-slate-200 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Highest Estimate
                </div>
                <div className="text-2xl font-bold text-emerald-700 num-mono mt-1">
                  ${q4Block.highEps.toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">+6.9% above mean</div>
              </div>
              <div className="bg-white rounded-lg border border-slate-200 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-red-700">
                  Lowest Estimate
                </div>
                <div className="text-2xl font-bold text-red-600 num-mono mt-1">
                  ${q4Block.lowEps.toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">-5.4% below mean</div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 bg-white/80 rounded-lg px-3 py-2 border border-amber-100">
              <span>
                Consensus Revenue: <strong className="num-mono">${q4Block.revenueConsensusB}B</strong>{' '}
                ({q4Block.revenueRangeB})
              </span>
              <span className="text-slate-500">9M Actual $5.22 + $2.03 = $7.25 FY26E</span>
            </div>
          </div>

          {/* NTM Card */}
          <div className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50/60 to-white p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Badge tone="blue">{ntmBlock.label}</Badge>
                <div className="text-xs text-slate-500 mt-1">{ntmBlock.sublabel}</div>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg">
                <Users className="w-3.5 h-3.5 text-blue-600" />
                <span className="num-mono">{ntmBlock.analystCount} Analysts</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-white rounded-lg border border-slate-200 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  NTM Consensus
                </div>
                <div className="text-2xl font-extrabold text-slate-900 num-mono mt-1">
                  ${ntmBlock.consensusEps.toFixed(2)}
                </div>
                <div className="text-[11px] text-blue-700 font-semibold mt-0.5 num-mono">
                  {ntmBlock.impliedPeAt23123.toFixed(1)}x P/E (@ $231.23)
                </div>
              </div>
              <div className="bg-white rounded-lg border border-slate-200 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Highest Estimate
                </div>
                <div className="text-2xl font-bold text-emerald-700 num-mono mt-1">
                  ${ntmBlock.highEps.toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 num-mono">
                  {(JBHT_CORE.priceDec7 / ntmBlock.highEps).toFixed(1)}x implied P/E
                </div>
              </div>
              <div className="bg-white rounded-lg border border-slate-200 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-red-700">
                  Lowest Estimate
                </div>
                <div className="text-2xl font-bold text-red-600 num-mono mt-1">
                  ${ntmBlock.lowEps.toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 num-mono">
                  {(JBHT_CORE.priceDec7 / ntmBlock.lowEps).toFixed(1)}x implied P/E
                </div>
              </div>
            </div>

            <div className="mt-3 text-[11px] text-slate-600 bg-white/80 rounded-lg px-3 py-2 border border-blue-100 leading-relaxed">
              {ntmBlock.methodologyNote}
            </div>
          </div>
        </div>

        {/* Full-Horizon Estimate Dispersion Table + Range Bars */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 font-semibold">Estimate Horizon</th>
                <th className="py-2.5 px-3 font-semibold text-right">Consensus</th>
                <th className="py-2.5 px-3 font-semibold text-right">Low</th>
                <th className="py-2.5 px-3 font-semibold text-right">High</th>
                <th className="py-2.5 px-3 font-semibold w-52">Analyst Dispersion Band</th>
                <th className="py-2.5 px-3 font-semibold text-right"># Analysts</th>
                <th className="py-2.5 px-3 font-semibold text-right">Implied P/E</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rangeBlocks.map((b) => {
                const span = b.highEps - b.lowEps;
                const meanOffset = span > 0 ? ((b.consensusEps - b.lowEps) / span) * 100 : 50;
                return (
                  <tr key={b.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-slate-900">{b.label}</div>
                      <div className="text-[11px] text-slate-500">{b.yoyGrowthLabel}</div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-bold text-slate-900 num-mono">
                      ${b.consensusEps.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-red-600 font-medium num-mono">
                      ${b.lowEps.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-emerald-700 font-medium num-mono">
                      ${b.highEps.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="relative h-2.5 rounded-full bg-slate-200 overflow-visible">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-red-200 via-amber-200 to-emerald-200" />
                        <div
                          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-white shadow"
                          style={{ left: `${meanOffset}%` }}
                          title={`Mean: $${b.consensusEps.toFixed(2)}`}
                        />
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-semibold text-slate-700 num-mono">
                      {b.analystCount}
                    </td>
                    <td className="py-2.5 px-3 text-right font-semibold text-blue-700 num-mono">
                      {b.impliedPeAt23123.toFixed(1)}x
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts Row: Quarterly EPS Progression + Segment Profit Mix */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Quarterly EPS Trajectory: Reported Actuals vs. Forward Consensus
              </h3>
              <p className="text-xs text-slate-500">
                Q4&apos;25A – Q3&apos;26A GAAP Diluted EPS vs. Q4&apos;26E – Q4&apos;27E Street quarterly estimates &amp; revenue ($B)
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-900 inline-block" /> Actual EPS
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-500 inline-block" /> Consensus Est.
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-0.5 bg-blue-600 inline-block" /> Revenue ($B)
              </span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={290}>
            <ComposedChart
              data={HISTORICAL_AND_FORWARD_EPS}
              margin={{ top: 10, right: 16, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="shortLabel" tick={{ fontSize: 11, fill: '#475569' }} />
              <YAxis
                yAxisId="left"
                tick={{ fontSize: 11, fill: '#475569' }}
                tickFormatter={(v) => `$${v.toFixed(1)}`}
                domain={[0, 3.2]}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fontSize: 11, fill: '#1D4ED8' }}
                tickFormatter={(v) => `$${v.toFixed(1)}B`}
                domain={[2.0, 4.5]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: 'none',
                  borderRadius: '10px',
                  color: '#F8FAFC',
                  fontSize: '12px',
                }}
                formatter={(value: number, name: string) => [
                  name === 'Revenue ($B)' ? `$${value.toFixed(2)}B` : `$${value.toFixed(2)}`,
                  name,
                ]}
              />
              <ReferenceLine
                yAxisId="left"
                x="Q3'26A"
                stroke="#94A3B8"
                strokeDasharray="4 4"
              />
              <Bar yAxisId="left" dataKey="eps" name="Diluted EPS" radius={[5, 5, 0, 0]} barSize={28}>
                {HISTORICAL_AND_FORWARD_EPS.map((entry) => (
                  <Cell
                    key={entry.shortLabel}
                    fill={entry.isActual ? '#0F172A' : '#D97706'}
                  />
                ))}
              </Bar>
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="revenueB"
                name="Revenue ($B)"
                stroke="#1D4ED8"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: '#1D4ED8' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
          <div className="mt-2 flex items-start gap-1.5 text-[11px] text-slate-500">
            <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
            <span>
              MarketBeat&apos;s quarterly FY27E sub-panel ($1.70+$2.13+$2.75+$2.75 = $9.33) sits $0.52 below the full 23-analyst FY27E mean ($9.85).
            </span>
          </div>
        </div>

        {/* Segment Profit Contribution Donut */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">TTM Operating Income Mix</h3>
            <p className="text-xs text-slate-500">
              JBI + DCS drive <strong className="text-slate-800">95.7%</strong> of TTM EBIT ($918.4M of $960.1M)
            </p>
          </div>

          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={segmentOiDonut}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={80}
                paddingAngle={2}
              >
                {segmentOiDonut.map((entry) => (
                  <Cell key={entry.code} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val: number) => [`$${val.toFixed(1)}M`, 'TTM Op Income']}
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-1.5 text-xs">
            {segmentOiDonut.map((s) => (
              <div key={s.code} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-700">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: s.color }}
                  />
                  {s.name}
                </span>
                <span className="num-mono font-semibold text-slate-900">
                  ${s.value}M <span className="text-slate-400 font-normal">({s.sharePct}%)</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analyst Ratings & Price Target Range + Quick Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Ratings & Price Targets */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Sell-Side Ratings &amp; 12-Month Price Target Range
              </h3>
            </div>
            <Badge tone="emerald">{ANALYST_SENTIMENT.consensusRating}</Badge>
          </div>

          {/* Stacked Rating Bar */}
          <div>
            <div className="flex h-6 rounded-lg overflow-hidden border border-slate-200">
              {ANALYST_SENTIMENT.breakdown.map((b) => (
                <div
                  key={b.label}
                  style={{ width: `${b.pct}%`, backgroundColor: b.color }}
                  className="flex items-center justify-center text-[11px] font-bold text-white num-mono"
                  title={`${b.label}: ${b.count} (${b.pct}%)`}
                >
                  {b.count}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-between gap-2 mt-2 text-xs text-slate-600">
              {ANALYST_SENTIMENT.breakdown.map((b) => (
                <span key={b.label} className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: b.color }}
                  />
                  {b.label}: <strong className="num-mono">{b.count}</strong> ({b.pct}%)
                </span>
              ))}
            </div>
          </div>

          {/* Price Target Thermometer */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">
                Low PT: <strong className="text-red-600 num-mono">${pt.low}</strong>
              </span>
              <span className="text-slate-800 font-semibold">
                Mean PT: <strong className="text-emerald-700 num-mono">${pt.meanConsensus}</strong> (+{pt.meanUpsidePct}%)
              </span>
              <span className="text-slate-500">
                High PT: <strong className="text-emerald-700 num-mono">${pt.high}</strong>
              </span>
            </div>
            <div className="relative h-3 rounded-full bg-slate-100 border border-slate-200 mt-3 mb-2">
              <div
                className="absolute top-0 bottom-0 left-0 rounded-full bg-gradient-to-r from-red-300 via-amber-300 to-emerald-400"
                style={{ width: '100%' }}
              />
              {/* Current Price Pin */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-slate-900 border-2 border-white shadow"
                style={{ left: `${currentPctPos}%` }}
                title={`Current Dec 7 Close: $${pt.current}`}
              />
              {/* Mean PT Pin */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-emerald-700 border-2 border-white shadow"
                style={{ left: `${meanPctPos}%` }}
                title={`Consensus Mean PT: $${pt.meanConsensus}`}
              />
            </div>
            <div className="text-[11px] text-slate-500">
              Current close (<span className="num-mono font-semibold text-slate-800">$231.23</span>) vs. aggregator mean targets: {pt.sourceRangeLabel}.
            </div>
          </div>
        </div>

        {/* Quick Navigation Cards */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-3">Jump to Research Modules</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                {
                  id: 'financials' as PageId,
                  title: '4Q Financials & Drivers',
                  desc: 'Segment-to-company roll-up & 5-unit operational KPIs',
                },
                {
                  id: 'ownership' as PageId,
                  title: '13F Fast vs. Slow Money',
                  desc: '93.2M share base, 7.37% Fast Money vs. 61.9% Slow Money',
                },
                {
                  id: 'comps' as PageId,
                  title: 'Peer Valuation Comps',
                  desc: 'HUBG/SNDR (Intermodal) & WERN/R (Dedicated)',
                },
                {
                  id: 'conferences' as PageId,
                  title: '2026 Conferences & Reg FD',
                  desc: 'Sep 15 Laguna shock, $135M+ cost-out & 17 CFR 243',
                },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className="text-left p-3 rounded-xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 transition-all group"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                    <span>{link.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 transition-colors" />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">{link.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
