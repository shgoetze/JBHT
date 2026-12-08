import React, { useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  BarChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, Minus, AlertTriangle, Info } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Badge } from '../components/Badge';
import {
  CONSOLIDATED_QUARTERS,
  ELIMINATIONS_AND_CORP,
  Q3_COST_SHOCK_CALLOUT,
  QuarterKey,
  SEGMENT_DRIVER_PROFILES,
  SEGMENT_FINANCIALS,
  SegmentCode,
} from '../data/financials';

type RollupView = 'revenue' | 'oi' | 'consolidated';

const QUARTER_COLS: { key: QuarterKey; label: string; sub: string }[] = [
  { key: 'Q4_2025', label: "Q4 '25", sub: '12/31/25' },
  { key: 'Q1_2026', label: "Q1 '26", sub: '3/31/26' },
  { key: 'Q2_2026', label: "Q2 '26", sub: '6/30/26' },
  { key: 'Q3_2026', label: "Q3 '26", sub: '9/30/26' },
  { key: 'TTM', label: 'TTM', sub: '4Q Sum' },
];

export const FinancialsDriversPage: React.FC = () => {
  const [rollupView, setRollupView] = useState<RollupView>('revenue');
  const [selectedSegment, setSelectedSegment] = useState<SegmentCode>('JBI');

  // Build stacked revenue chart data across the 4 quarters
  const stackedRevData = CONSOLIDATED_QUARTERS.filter((q) => q.key !== 'TTM').map((q) => {
    const row: Record<string, string | number> = {
      quarter: q.label,
      opMargin: q.operatingMarginPct,
    };
    SEGMENT_FINANCIALS.forEach((seg) => {
      row[seg.code] = seg.quarters[q.key].revM;
    });
    return row;
  });

  // Build segment OI grouped chart data
  const segmentOiChartData = CONSOLIDATED_QUARTERS.filter((q) => q.key !== 'TTM').map((q) => {
    const row: Record<string, string | number> = { quarter: q.label };
    SEGMENT_FINANCIALS.forEach((seg) => {
      row[seg.code] = seg.quarters[q.key].oiM;
    });
    return row;
  });

  // Bottom-up reconciliation sums computed dynamically from SEGMENT_FINANCIALS + ELIMINATIONS_AND_CORP
  const computeSegmentSubtotalRev = (q: QuarterKey) =>
    SEGMENT_FINANCIALS.reduce((acc, s) => acc + s.quarters[q].revM, 0);
  const computeSegmentSubtotalOi = (q: QuarterKey) =>
    SEGMENT_FINANCIALS.reduce((acc, s) => acc + s.quarters[q].oiM, 0);

  const driverProfile = SEGMENT_DRIVER_PROFILES[selectedSegment];

  const formatDeltaPct = (val: number | null, fallback?: string) => {
    if (val === null) return <span className="text-slate-500 text-[11px]">{fallback ?? 'N/A'}</span>;
    const positive = val > 0;
    const zero = val === 0;
    return (
      <span
        className={`num-mono text-[11px] font-semibold ${
          zero ? 'text-slate-500' : positive ? 'text-emerald-700' : 'text-red-600'
        }`}
      >
        {positive ? '+' : ''}
        {val.toFixed(1)}%
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        tag="GAAP Segment Roll-Up & Operational Drivers"
        title="Last 4 Quarters Financials: Segment Breakdown to Company Total"
        subtitle="Bottom-up U.S. GAAP reconciliation across all 5 business segments (JBI, DCS, ICS, JBT, FMS) into Consolidated JBHT for Q4 2025 – Q3 2026, plus unit-level operational driver trends."
        rightSlot={
          <div className="inline-flex bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
            {[
              { id: 'revenue' as RollupView, label: 'Revenue Roll-Up ($M)' },
              { id: 'oi' as RollupView, label: 'Op Income & Margin ($M)' },
              { id: 'consolidated' as RollupView, label: 'Full Consolidated P&L' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setRollupView(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  rollupView === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        }
      />

      {/* Bottom-Up Segment to Consolidated Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              {rollupView === 'revenue' && 'Segment Revenue Roll-Up → Consolidated Operating Revenue ($M)'}
              {rollupView === 'oi' && 'Segment Operating Income & Margin Roll-Up → Consolidated EBIT ($M)'}
              {rollupView === 'consolidated' && 'Consolidated JBHT Income Statement & Per-Share Summary ($M, except EPS)'}
            </h2>
            <p className="text-xs text-slate-500">
              All segment lines dynamically sum through Segment Subtotal and Intersegment Eliminations/Corporate to Consolidated JBHT totals.
            </p>
          </div>
          <Badge tone="blue">SEC 10-K / 10-Q Reconciled</Badge>
        </div>

        {rollupView !== 'consolidated' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 px-3 font-semibold">Business Unit / Line</th>
                  <th className="py-2.5 px-3 font-semibold text-right">TTM Share</th>
                  {QUARTER_COLS.map((q) => (
                    <th key={q.key} className="py-2.5 px-3 font-semibold text-right">
                      <div>{q.label}</div>
                      <div className="text-[10px] font-normal text-slate-400">{q.sub}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {SEGMENT_FINANCIALS.map((seg) => (
                  <tr
                    key={seg.code}
                    onClick={() => setSelectedSegment(seg.code)}
                    className={`cursor-pointer transition-colors ${
                      selectedSegment === seg.code ? 'bg-amber-50/50' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: seg.color }}
                        />
                        <span className="font-semibold text-slate-900">{seg.shortName}</span>
                        {seg.isCoreUnit && <Badge tone="amber">Core</Badge>}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-right num-mono text-slate-600">
                      {rollupView === 'revenue' ? `${seg.ttmRevSharePct}%` : `${seg.ttmOiSharePct}%`}
                    </td>
                    {QUARTER_COLS.map((q) => {
                      const m = seg.quarters[q.key];
                      if (rollupView === 'revenue') {
                        return (
                          <td key={q.key} className="py-2.5 px-3 text-right">
                            <div className="font-semibold text-slate-900 num-mono">
                              ${m.revM.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                            </div>
                            <div>{formatDeltaPct(m.revYoYPct)}</div>
                          </td>
                        );
                      }
                      return (
                        <td key={q.key} className="py-2.5 px-3 text-right">
                          <div
                            className={`font-semibold num-mono ${
                              m.oiM < 0 ? 'text-red-600' : 'text-slate-900'
                            }`}
                          >
                            {m.oiM < 0 ? `$(${Math.abs(m.oiM).toFixed(1)})` : `$${m.oiM.toFixed(1)}`}
                          </div>
                          <div className="text-[11px] text-slate-500 num-mono">
                            {m.marginPct.toFixed(2)}% • {formatDeltaPct(m.oiYoYPct, m.oiYoYNote)}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}

                {/* Segment Subtotal */}
                <tr className="bg-slate-50 font-semibold border-t border-slate-200">
                  <td className="py-2.5 px-3 text-slate-800">Segment Subtotal (Sum of 5 Units)</td>
                  <td className="py-2.5 px-3 text-right num-mono text-slate-500">
                    {rollupView === 'revenue' ? '100.2%' : '100.0%'}
                  </td>
                  {QUARTER_COLS.map((q) => {
                    const val =
                      rollupView === 'revenue'
                        ? computeSegmentSubtotalRev(q.key)
                        : computeSegmentSubtotalOi(q.key);
                    return (
                      <td key={q.key} className="py-2.5 px-3 text-right num-mono text-slate-800">
                        ${val.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                      </td>
                    );
                  })}
                </tr>

                {/* Eliminations / Corporate */}
                <tr className="text-slate-600">
                  <td className="py-2 px-3">
                    {rollupView === 'revenue'
                      ? 'Intersegment Eliminations'
                      : 'Unallocated Corporate / Other'}
                  </td>
                  <td className="py-2 px-3 text-right num-mono">
                    {rollupView === 'revenue' ? '-0.2%' : '0.0%'}
                  </td>
                  {QUARTER_COLS.map((q) => {
                    const el = ELIMINATIONS_AND_CORP[q.key];
                    const val = rollupView === 'revenue' ? el.revElimM : el.oiCorpM;
                    return (
                      <td key={q.key} className="py-2 px-3 text-right num-mono">
                        {val < 0 ? `$(${Math.abs(val).toFixed(1)})` : `$${val.toFixed(1)}`}
                      </td>
                    );
                  })}
                </tr>

                {/* Consolidated Total */}
                <tr className="bg-slate-900 text-white font-bold">
                  <td className="py-3 px-3 rounded-bl-lg">
                    Consolidated J.B. Hunt ({rollupView === 'revenue' ? 'Total Revenue' : 'Operating Income'})
                  </td>
                  <td className="py-3 px-3 text-right num-mono text-amber-300">100.0%</td>
                  {QUARTER_COLS.map((q, idx) => {
                    const con = CONSOLIDATED_QUARTERS.find((c) => c.key === q.key)!;
                    const subPlusElim =
                      rollupView === 'revenue'
                        ? computeSegmentSubtotalRev(q.key) + ELIMINATIONS_AND_CORP[q.key].revElimM
                        : computeSegmentSubtotalOi(q.key) + ELIMINATIONS_AND_CORP[q.key].oiCorpM;
                    return (
                      <td
                        key={q.key}
                        className={`py-3 px-3 text-right ${
                          idx === QUARTER_COLS.length - 1 ? 'rounded-br-lg' : ''
                        }`}
                      >
                        <div className="num-mono text-white">
                          ${subPlusElim.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                        </div>
                        <div
                          className={`text-[11px] num-mono ${
                            (rollupView === 'revenue' ? con.revenueYoYPct : con.opIncomeYoYPct) >= 0
                              ? 'text-emerald-300'
                              : 'text-red-300'
                          }`}
                        >
                          {rollupView === 'revenue'
                            ? `${con.revenueYoYPct > 0 ? '+' : ''}${con.revenueYoYPct.toFixed(1)}% YoY`
                            : `${con.operatingMarginPct.toFixed(2)}% • +${con.opIncomeYoYPct.toFixed(1)}%`}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 px-3 font-semibold">Consolidated GAAP Metric</th>
                  {CONSOLIDATED_QUARTERS.map((q) => (
                    <th key={q.key} className="py-2.5 px-3 font-semibold text-right">
                      {q.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  {
                    label: 'Total Operating Revenue ($M)',
                    render: (q: (typeof CONSOLIDATED_QUARTERS)[number]) => (
                      <div>
                        <span className="font-bold num-mono">${q.totalRevenueM.toLocaleString('en-US', { minimumFractionDigits: 1 })}</span>
                        <div className="text-[11px]">{formatDeltaPct(q.revenueYoYPct)}</div>
                      </div>
                    ),
                  },
                  {
                    label: 'Revenue Excl. Fuel Surcharge ($M)',
                    render: (q: (typeof CONSOLIDATED_QUARTERS)[number]) => (
                      <div>
                        <span className="num-mono">${q.exFuelRevenueM.toLocaleString('en-US', { minimumFractionDigits: 1 })}</span>
                        <div className="text-[11px]">{formatDeltaPct(q.exFuelYoYPct)}</div>
                      </div>
                    ),
                  },
                  {
                    label: 'Fuel Surcharge Revenue ($M)',
                    render: (q: (typeof CONSOLIDATED_QUARTERS)[number]) => (
                      <div>
                        <span className="num-mono">${q.fuelSurchargeM.toLocaleString('en-US', { minimumFractionDigits: 1 })}</span>
                        <div className="text-[11px]">{formatDeltaPct(q.fuelYoYPct)}</div>
                      </div>
                    ),
                  },
                  {
                    label: 'Operating Income ($M) & Margin %',
                    render: (q: (typeof CONSOLIDATED_QUARTERS)[number]) => (
                      <div>
                        <span className="font-bold num-mono">${q.operatingIncomeM.toFixed(1)}</span>
                        <div className="text-[11px] text-slate-500 num-mono">
                          {q.operatingMarginPct.toFixed(2)}% ({q.opMarginYoYBps > 0 ? '+' : ''}
                          {q.opMarginYoYBps} bps)
                        </div>
                      </div>
                    ),
                  },
                  {
                    label: 'Depreciation & Amortization ($M)',
                    render: (q: (typeof CONSOLIDATED_QUARTERS)[number]) => (
                      <span className="num-mono">${q.daM.toFixed(1)}</span>
                    ),
                  },
                  {
                    label: 'EBITDA (Op Income + D&A, $M)',
                    render: (q: (typeof CONSOLIDATED_QUARTERS)[number]) => (
                      <div>
                        <span className="font-semibold num-mono">${q.ebitdaM.toFixed(1)}</span>
                        <div className="text-[11px] text-slate-500 num-mono">
                          {q.ebitdaMarginPct.toFixed(2)}% • {formatDeltaPct(q.ebitdaYoYPct)}
                        </div>
                      </div>
                    ),
                  },
                  {
                    label: 'Net Earnings ($M)',
                    render: (q: (typeof CONSOLIDATED_QUARTERS)[number]) => (
                      <div>
                        <span className="font-semibold num-mono">${q.netEarningsM.toFixed(1)}</span>
                        <div className="text-[11px]">{formatDeltaPct(q.netEarningsYoYPct)}</div>
                      </div>
                    ),
                  },
                  {
                    label: 'Weighted Avg. Diluted Shares (M)',
                    render: (q: (typeof CONSOLIDATED_QUARTERS)[number]) => (
                      <span className="num-mono">{q.dilutedSharesM.toFixed(2)}</span>
                    ),
                  },
                  {
                    label: 'Diluted EPS ($)',
                    render: (q: (typeof CONSOLIDATED_QUARTERS)[number]) => (
                      <div>
                        <span className="font-bold text-slate-900 num-mono">${q.dilutedEps.toFixed(2)}</span>
                        <div className="text-[11px]">{formatDeltaPct(q.dilutedEpsYoYPct)}</div>
                      </div>
                    ),
                  },
                ].map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-medium text-slate-800">{row.label}</td>
                    {CONSOLIDATED_QUARTERS.map((q) => (
                      <td key={q.key} className="py-2.5 px-3 text-right">
                        {row.render(q)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-start gap-2 text-[11px] text-slate-500 pt-1">
          <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
          <span>
            Note: Q2 2026 segment revenues reflect Form 10-Q whole-million schedules ($3,501.0M − $6.0M = $3,495.0M vs. exact GAAP $3,495.3M). Q4 2024 comparative OI included a $16.0M ICS intangible impairment; ex-charge Q4 2025 OI grew ~10.5% YoY. Click any segment row above to inspect its drivers below.
          </span>
        </div>
      </div>

      {/* Charts Row: Revenue Mix & Op Margin + Segment OI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Quarterly Revenue by Segment ($M) &amp; Consolidated Op Margin (%)
          </h3>
          <p className="text-xs text-slate-500 mb-3">
            Top-line accelerated +20.4% in Q3&apos;26 while enterprise cost inflation compressed margin -123 bps YoY.
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={stackedRevData} margin={{ top: 10, right: 10, left: -5, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: '#475569' }} />
              <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#475569' }} />
              <YAxis
                yAxisId="right"
                orientation="right"
                domain={[4, 10]}
                tick={{ fontSize: 11, fill: '#0F172A' }}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: 'none',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar yAxisId="left" dataKey="JBI" stackId="rev" fill="#D97706" name="JBI" />
              <Bar yAxisId="left" dataKey="DCS" stackId="rev" fill="#1D4ED8" name="DCS" />
              <Bar yAxisId="left" dataKey="ICS" stackId="rev" fill="#059669" name="ICS" />
              <Bar yAxisId="left" dataKey="JBT" stackId="rev" fill="#7C3AED" name="JBT" />
              <Bar yAxisId="left" dataKey="FMS" stackId="rev" fill="#64748B" name="FMS" radius={[4, 4, 0, 0]} />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="opMargin"
                name="Op Margin %"
                stroke="#0F172A"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#0F172A' }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Segment Operating Income Comparison ($M)
          </h3>
          <p className="text-xs text-slate-500 mb-3">
            JBI (+18% YoY in Q3) &amp; ICS turnaround (+$9.6M) offset Q3 DCS startup/medical drag (-21.7% YoY).
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={segmentOiChartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: '#475569' }} />
              <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: 'none',
                  borderRadius: '10px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="JBI" fill="#D97706" radius={[3, 3, 0, 0]} />
              <Bar dataKey="DCS" fill="#1D4ED8" radius={[3, 3, 0, 0]} />
              <Bar dataKey="ICS" fill="#059669" radius={[3, 3, 0, 0]} />
              <Bar dataKey="JBT" fill="#7C3AED" radius={[3, 3, 0, 0]} />
              <Bar dataKey="FMS" fill="#64748B" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Q3 Cost Shock Highlight Banner */}
      <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">{Q3_COST_SHOCK_CALLOUT.title}</h3>
              <Badge tone="amber">Key Q3 Margin Driver</Badge>
            </div>
            <p className="text-xs text-slate-700 mt-0.5">{Q3_COST_SHOCK_CALLOUT.subtitle}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
              {Q3_COST_SHOCK_CALLOUT.items.map((item) => (
                <div key={item.label} className="bg-white rounded-xl border border-amber-200 p-3">
                  <div className="text-[11px] font-bold text-slate-800">{item.label}</div>
                  <div className="text-xs font-extrabold text-amber-700 num-mono mt-0.5">
                    {item.impact}
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 5-Segment Operational Drivers Deep-Dive */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Business Unit Operational Drivers &amp; Directional Trends
            </h2>
            <p className="text-xs text-slate-500">
              Select a segment to examine exact 4-quarter volume, pricing, utilization, and fleet drivers.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SEGMENT_FINANCIALS.map((s) => (
              <button
                key={s.code}
                onClick={() => setSelectedSegment(s.code)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  selectedSegment === s.code
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {s.code} ({s.ttmOiSharePct}% EBIT)
              </button>
            ))}
          </div>
        </div>

        {/* Segment Header Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 bg-slate-50 rounded-xl p-4 border border-slate-200">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900">{driverProfile.title}</h3>
              <Badge tone="blue">{driverProfile.shareBadge}</Badge>
            </div>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              {driverProfile.headlineTrend}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-5">
          {/* Driver Matrix Table */}
          <div className="xl:col-span-3 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="py-2.5 px-3 font-semibold">Operational Driver</th>
                  <th className="py-2.5 px-2.5 font-semibold text-right">Q4 &apos;25</th>
                  <th className="py-2.5 px-2.5 font-semibold text-right">Q1 &apos;26</th>
                  <th className="py-2.5 px-2.5 font-semibold text-right">Q2 &apos;26</th>
                  <th className="py-2.5 px-2.5 font-semibold text-right">Q3 &apos;26</th>
                  <th className="py-2.5 px-3 font-semibold text-right">Q3 Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {driverProfile.drivers.map((d) => (
                  <tr key={d.metric} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-medium text-slate-800">{d.metric}</td>
                    <td className="py-2.5 px-2.5 text-right num-mono text-slate-600">{d.q4_2025}</td>
                    <td className="py-2.5 px-2.5 text-right num-mono text-slate-600">{d.q1_2026}</td>
                    <td className="py-2.5 px-2.5 text-right num-mono text-slate-600">{d.q2_2026}</td>
                    <td className="py-2.5 px-2.5 text-right num-mono font-bold text-slate-900">
                      {d.q3_2026}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <span
                        className={`inline-flex items-center gap-1 font-semibold text-[11px] num-mono ${
                          d.q3Direction === 'up'
                            ? 'text-emerald-700'
                            : d.q3Direction === 'down'
                            ? 'text-red-600'
                            : 'text-slate-500'
                        }`}
                      >
                        {d.q3Direction === 'up' && <ArrowUpRight className="w-3.5 h-3.5" />}
                        {d.q3Direction === 'down' && <ArrowDownRight className="w-3.5 h-3.5" />}
                        {d.q3Direction === 'flat' && <Minus className="w-3.5 h-3.5" />}
                        {d.q3DeltaLabel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Segment Driver Chart */}
          <div className="xl:col-span-2 border border-slate-200 rounded-xl p-4 bg-slate-50/50">
            <h4 className="text-xs font-bold text-slate-900 mb-3">{driverProfile.chartTitle}</h4>
            <ResponsiveContainer width="100%" height={240}>
              <ComposedChart
                data={driverProfile.chartData}
                margin={{ top: 5, right: 5, left: -12, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="quarter" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#475569' }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#D97706' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar
                  yAxisId="left"
                  dataKey="metricA"
                  name={driverProfile.chartLabelA}
                  fill="#1D4ED8"
                  radius={[4, 4, 0, 0]}
                  barSize={30}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="metricB"
                  name={driverProfile.chartLabelB}
                  stroke="#D97706"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#D97706' }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quarter-by-Quarter Commentary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {driverProfile.quarterCommentary.map((c) => (
            <div key={c.quarter} className="rounded-xl border border-slate-200 p-3.5 bg-white">
              <div className="text-xs font-bold text-slate-900 num-mono mb-1">{c.quarter}</div>
              <p className="text-[11px] text-slate-600 leading-relaxed">{c.summary}</p>
            </div>
          ))}
        </div>

        {driverProfile.disclosureNote && (
          <div className="text-[11px] text-slate-500 flex items-start gap-1.5">
            <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
            <span>{driverProfile.disclosureNote}</span>
          </div>
        )}
      </div>
    </div>
  );
};
