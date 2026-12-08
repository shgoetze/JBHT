import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
} from 'recharts';
import { Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Badge } from '../components/Badge';
import {
  COMPS_UNIVERSE,
  CompCompany,
  EXCLUDED_PEERS,
  UNIT_COMP_SELECTIONS,
} from '../data/comps';

type NtmBasis = 'rolling' | 'fy27';
type DebtBasis = 'lease' | 'financial';

export const CompsPage: React.FC = () => {
  const [ntmBasis, setNtmBasis] = useState<NtmBasis>('rolling');
  const [debtBasis, setDebtBasis] = useState<DebtBasis>('lease');

  const getPe = (c: CompCompany) => (ntmBasis === 'rolling' ? c.peRollingNtm : c.peFy27E);
  const getEvEbitda = (c: CompCompany) => {
    if (ntmBasis === 'rolling') {
      return debtBasis === 'lease' ? c.evEbitdaRollingNtmLease : c.evEbitdaRollingNtmFin;
    }
    return debtBasis === 'lease' ? c.evEbitdaFy27Lease : c.evEbitdaFy27Fin;
  };
  const getNetDebtEbitda = (c: CompCompany) =>
    debtBasis === 'lease' ? c.netDebtLtmEbitdaLease : c.netDebtLtmEbitdaFin;
  const getEvB = (c: CompCompany) => (debtBasis === 'lease' ? c.evLeaseB : c.evFinB);
  const getNetDebtB = (c: CompCompany) => (debtBasis === 'lease' ? c.netDebtLeaseB : c.netDebtFinB);

  const summaryRows = useMemo(() => {
    const peers = COMPS_UNIVERSE.filter((c) => c.ticker !== 'JBHT');
    const intermodalTwo = COMPS_UNIVERSE.filter((c) => c.ticker === 'HUBG' || c.ticker === 'SNDR');
    const dedicatedTwo = COMPS_UNIVERSE.filter((c) => c.ticker === 'WERN' || c.ticker === 'R');

    const meanOf = (arr: CompCompany[], fn: (c: CompCompany) => number) =>
      arr.reduce((s, c) => s + fn(c), 0) / arr.length;

    const medianOf = (arr: CompCompany[], fn: (c: CompCompany) => number) => {
      const sorted = arr.map(fn).sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    };

    return {
      intermodalMean: {
        label: 'Top 2 Intermodal Comps (HUBG, SNDR) — Mean',
        pe: meanOf(intermodalTwo, getPe),
        evEbitda: meanOf(intermodalTwo, getEvEbitda),
        netDebtEbitda: meanOf(intermodalTwo, getNetDebtEbitda),
      },
      dedicatedMean: {
        label: 'Top 2 Dedicated Comps (WERN, R) — Mean',
        pe: meanOf(dedicatedTwo, getPe),
        evEbitda: meanOf(dedicatedTwo, getEvEbitda),
        netDebtEbitda: meanOf(dedicatedTwo, getNetDebtEbitda),
      },
      allMean: {
        label: 'All 5 Public Peers — Mean',
        pe: meanOf(peers, getPe),
        evEbitda: meanOf(peers, getEvEbitda),
        netDebtEbitda: meanOf(peers, getNetDebtEbitda),
      },
      allMedian: {
        label: 'All 5 Public Peers — Median',
        pe: medianOf(peers, getPe),
        evEbitda: medianOf(peers, getEvEbitda),
        netDebtEbitda: medianOf(peers, getNetDebtEbitda),
      },
    };
  }, [ntmBasis, debtBasis]);

  const chartData = COMPS_UNIVERSE.map((c) => ({
    ticker: c.ticker,
    isJbht: c.ticker === 'JBHT',
    pe: Number(getPe(c).toFixed(1)),
    evEbitda: Number(getEvEbitda(c).toFixed(1)),
    netDebtEbitda: Number(getNetDebtEbitda(c).toFixed(2)),
    opMargin: c.ltmOpMarginPct,
    mktCapB: c.marketCapB,
  }));

  return (
    <div className="space-y-6">
      <SectionHeader
        tag="Synchronized Dec 7, 2026 Comps & Segment Peer Selection"
        title="Comparable Companies Valuation & Core Business Unit Peers"
        subtitle="Comparing JBHT against North American Intermodal (HUBG, SNDR) and Dedicated (WERN, R) benchmarks plus KNX on P/E NTM, EV/EBITDA NTM, and Net Debt/EBITDA."
        rightSlot={
          <div className="flex flex-wrap gap-2">
            {/* NTM Basis Toggle */}
            <div className="inline-flex bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
              <button
                onClick={() => setNtmBasis('rolling')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  ntmBasis === 'rolling' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                Rolling NTM
              </button>
              <button
                onClick={() => setNtmBasis('fy27')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  ntmBasis === 'fy27' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                FY 2027E
              </button>
            </div>

            {/* Debt Basis Toggle */}
            <div className="inline-flex bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
              <button
                onClick={() => setDebtBasis('lease')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  debtBasis === 'lease' ? 'bg-blue-700 text-white' : 'text-slate-600'
                }`}
              >
                Lease-Incl. EV/Debt
              </button>
              <button
                onClick={() => setDebtBasis('financial')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  debtBasis === 'financial' ? 'bg-blue-700 text-white' : 'text-slate-600'
                }`}
              >
                Financial Debt Only
              </button>
            </div>
          </div>
        }
      />

      {/* Core Business Unit Comp Spotlights: Top 2 Intermodal & Top 2 Dedicated */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Intermodal Top 2 */}
        <div className="bg-white rounded-2xl border border-amber-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <Badge tone="amber">Intermodal (JBI) — Top 2 Comps</Badge>
              <h2 className="text-sm font-bold text-slate-900 mt-1.5">
                {UNIT_COMP_SELECTIONS.intermodal.unitName}
              </h2>
            </div>
            <span className="text-[11px] font-semibold text-slate-500 num-mono">
              {UNIT_COMP_SELECTIONS.intermodal.unitShareNote}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {UNIT_COMP_SELECTIONS.intermodal.topTwo.map((pick) => {
              const comp = COMPS_UNIVERSE.find((c) => c.ticker === pick.ticker)!;
              return (
                <div
                  key={pick.ticker}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-slate-900 num-mono">
                      {pick.ticker}
                    </span>
                    <Badge tone="amber">{pick.rank}</Badge>
                  </div>
                  <div className="text-xs font-semibold text-slate-700">{pick.name}</div>
                  <div className="text-[11px] font-medium text-blue-700">{pick.exposure}</div>
                  <div className="grid grid-cols-3 gap-1 pt-1 border-t border-slate-200 text-[11px]">
                    <div>
                      <div className="text-slate-400">P/E NTM</div>
                      <div className="font-bold num-mono text-slate-900">
                        {getPe(comp).toFixed(1)}x
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">EV/EBITDA</div>
                      <div className="font-bold num-mono text-slate-900">
                        {getEvEbitda(comp).toFixed(1)}x
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">ND/EBITDA</div>
                      <div className="font-bold num-mono text-slate-900">
                        {getNetDebtEbitda(comp).toFixed(2)}x
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{pick.rationale}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dedicated Top 2 */}
        <div className="bg-white rounded-2xl border border-blue-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <Badge tone="blue">Dedicated (DCS) — Top 2 Comps</Badge>
              <h2 className="text-sm font-bold text-slate-900 mt-1.5">
                {UNIT_COMP_SELECTIONS.dedicated.unitName}
              </h2>
            </div>
            <span className="text-[11px] font-semibold text-slate-500 num-mono">
              {UNIT_COMP_SELECTIONS.dedicated.unitShareNote}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {UNIT_COMP_SELECTIONS.dedicated.topTwo.map((pick) => {
              const comp = COMPS_UNIVERSE.find((c) => c.ticker === pick.ticker)!;
              return (
                <div
                  key={pick.ticker}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-slate-900 num-mono">
                      {pick.ticker}
                    </span>
                    <Badge tone="blue">{pick.rank}</Badge>
                  </div>
                  <div className="text-xs font-semibold text-slate-700">{pick.name}</div>
                  <div className="text-[11px] font-medium text-blue-700">{pick.exposure}</div>
                  <div className="grid grid-cols-3 gap-1 pt-1 border-t border-slate-200 text-[11px]">
                    <div>
                      <div className="text-slate-400">P/E NTM</div>
                      <div className="font-bold num-mono text-slate-900">
                        {getPe(comp).toFixed(1)}x
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">EV/EBITDA</div>
                      <div className="font-bold num-mono text-slate-900">
                        {getEvEbitda(comp).toFixed(1)}x
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400">ND/EBITDA</div>
                      <div className="font-bold num-mono text-slate-900">
                        {getNetDebtEbitda(comp).toFixed(2)}x
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{pick.rationale}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Note on why smaller units aren't needed */}
      <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 flex items-center gap-2.5 shadow-sm">
        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
        <span>{UNIT_COMP_SELECTIONS.otherUnitsNote}</span>
      </div>

      {/* Master Valuation Comps Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Synchronized Valuation Matrix ({ntmBasis === 'rolling' ? 'Rolling NTM' : 'FY 2027E'} •{' '}
              {debtBasis === 'lease' ? 'Lease-Inclusive EV/Debt' : 'Financial Debt Only'})
            </h2>
            <p className="text-xs text-slate-500">
              All share prices, market caps, and balance sheets synchronized as of Dec 7, 2026 close (Q3 2026 Form 10-Q debt/cash; HUBG Q3 2025 10-Q + 2026 8-Ks).
            </p>
          </div>
          <Badge tone="slate">Cut-off: Dec 7, 2026</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2.5 px-3 font-semibold">Company</th>
                <th className="py-2.5 px-2.5 font-semibold text-right">Price</th>
                <th className="py-2.5 px-2.5 font-semibold text-right">Mkt Cap</th>
                <th className="py-2.5 px-2.5 font-semibold text-right">Net Debt</th>
                <th className="py-2.5 px-2.5 font-semibold text-right">EV</th>
                <th className="py-2.5 px-2.5 font-semibold text-right bg-amber-50/70 text-amber-900">
                  P/E NTM
                </th>
                <th className="py-2.5 px-2.5 font-semibold text-right bg-blue-50/70 text-blue-900">
                  EV/EBITDA NTM
                </th>
                <th className="py-2.5 px-2.5 font-semibold text-right bg-slate-100 text-slate-900">
                  Net Debt / EBITDA
                </th>
                <th className="py-2.5 px-2.5 font-semibold text-right">LTM Margin</th>
                <th className="py-2.5 px-3 font-semibold">JBI / DCS Mix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {COMPS_UNIVERSE.map((c) => {
                const isJbht = c.ticker === 'JBHT';
                return (
                  <tr
                    key={c.ticker}
                    className={isJbht ? 'bg-amber-50/60 font-medium' : 'hover:bg-slate-50'}
                  >
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-slate-900 num-mono">{c.ticker}</span>
                        <Badge
                          tone={
                            isJbht
                              ? 'amber'
                              : c.unitFocus === 'Intermodal'
                              ? 'amber'
                              : c.unitFocus === 'Dedicated'
                              ? 'blue'
                              : c.unitFocus === 'Dual (JBI + DCS)'
                              ? 'purple'
                              : 'slate'
                          }
                        >
                          {c.roleTag}
                        </Badge>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{c.name}</div>
                    </td>
                    <td className="py-2.5 px-2.5 text-right num-mono text-slate-800">
                      ${c.priceDec7.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-2.5 text-right num-mono text-slate-800">
                      ${c.marketCapB.toFixed(2)}B
                    </td>
                    <td className="py-2.5 px-2.5 text-right num-mono text-slate-700">
                      ${getNetDebtB(c).toFixed(2)}B
                    </td>
                    <td className="py-2.5 px-2.5 text-right num-mono font-semibold text-slate-900">
                      ${getEvB(c).toFixed(2)}B
                    </td>
                    <td className="py-2.5 px-2.5 text-right num-mono font-bold text-amber-900 bg-amber-50/40">
                      {getPe(c).toFixed(1)}x
                    </td>
                    <td className="py-2.5 px-2.5 text-right num-mono font-bold text-blue-900 bg-blue-50/40">
                      {getEvEbitda(c).toFixed(1)}x
                    </td>
                    <td className="py-2.5 px-2.5 text-right num-mono font-bold text-slate-900 bg-slate-50">
                      {getNetDebtEbitda(c).toFixed(2)}x
                    </td>
                    <td className="py-2.5 px-2.5 text-right num-mono text-slate-700">
                      {c.ltmOpMarginPct.toFixed(2)}%
                    </td>
                    <td className="py-2.5 px-3 text-[11px] text-slate-600">
                      <div>JBI: {c.intermodalRevLabel}</div>
                      <div>DCS: {c.dedicatedRevLabel}</div>
                    </td>
                  </tr>
                );
              })}

              {/* Summary Means & Medians */}
              {[
                summaryRows.intermodalMean,
                summaryRows.dedicatedMean,
                summaryRows.allMean,
                summaryRows.allMedian,
              ].map((s, idx) => (
                <tr
                  key={s.label}
                  className={
                    idx === 3
                      ? 'bg-slate-900 text-white font-bold'
                      : 'bg-slate-50 text-slate-800 font-semibold border-t border-slate-200'
                  }
                >
                  <td colSpan={5} className="py-2.5 px-3">
                    {s.label}
                  </td>
                  <td className="py-2.5 px-2.5 text-right num-mono">{s.pe.toFixed(1)}x</td>
                  <td className="py-2.5 px-2.5 text-right num-mono">{s.evEbitda.toFixed(1)}x</td>
                  <td className="py-2.5 px-2.5 text-right num-mono">
                    {s.netDebtEbitda.toFixed(2)}x
                  </td>
                  <td colSpan={2} className="py-2.5 px-3 text-[11px] opacity-80">
                    {idx === 3 ? 'JBHT trades +52% to +86% above peer median on quality/scale' : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-start gap-2 text-[11px] text-slate-500">
          <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-slate-400" />
          <span>
            HUBG Finviz NTM P/E reflects 13.7x ($1.57 NTM EPS) vs. 10.0x StockAnalysis FY27E ($2.16) &amp; 11.1x Rolling NTM. WERN pro forma covenant Net Debt/EBITDA is 1.9x adjusting for full-year FirstFleet EBITDA (Q3 LTM includes ~8 months).
          </span>
        </div>
      </div>

      {/* 4 Synchronized Valuation Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* P/E NTM Bar Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            P/E NTM Comparison ({ntmBasis === 'rolling' ? 'Rolling NTM' : 'FY 2027E'})
          </h3>
          <p className="text-xs text-slate-500 mb-3">
            Peer Median: <strong className="num-mono">{summaryRows.allMedian.pe.toFixed(1)}x</strong> vs. JBHT{' '}
            <strong className="num-mono text-amber-700">{getPe(COMPS_UNIVERSE[0]).toFixed(1)}x</strong>
          </p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="ticker" tick={{ fontSize: 11, fill: '#334155', fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 11, fill: '#475569' }} tickFormatter={(v) => `${v}x`} />
              <Tooltip
                formatter={(v: number) => [`${v}x`, 'P/E NTM']}
                contentStyle={{ backgroundColor: '#0F172A', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
              />
              <ReferenceLine
                y={summaryRows.allMedian.pe}
                stroke="#DC2626"
                strokeDasharray="4 4"
                label={{ value: 'Peer Med', fill: '#DC2626', fontSize: 10, position: 'insideTopRight' }}
              />
              <Bar dataKey="pe" radius={[5, 5, 0, 0]} barSize={36}>
                {chartData.map((d) => (
                  <Cell key={d.ticker} fill={d.isJbht ? '#D97706' : '#1D4ED8'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* EV/EBITDA NTM Bar Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            EV / EBITDA NTM ({ntmBasis === 'rolling' ? 'Rolling NTM' : 'FY 2027E'} • {debtBasis === 'lease' ? 'Lease-Incl.' : 'Financial'})
          </h3>
          <p className="text-xs text-slate-500 mb-3">
            Peer Median: <strong className="num-mono">{summaryRows.allMedian.evEbitda.toFixed(1)}x</strong> vs. JBHT{' '}
            <strong className="num-mono text-amber-700">{getEvEbitda(COMPS_UNIVERSE[0]).toFixed(1)}x</strong>
          </p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="ticker" tick={{ fontSize: 11, fill: '#334155', fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 11, fill: '#475569' }} tickFormatter={(v) => `${v}x`} />
              <Tooltip
                formatter={(v: number) => [`${v}x`, 'EV/EBITDA NTM']}
                contentStyle={{ backgroundColor: '#0F172A', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
              />
              <ReferenceLine
                y={summaryRows.allMedian.evEbitda}
                stroke="#DC2626"
                strokeDasharray="4 4"
                label={{ value: 'Peer Med', fill: '#DC2626', fontSize: 10, position: 'insideTopRight' }}
              />
              <Bar dataKey="evEbitda" radius={[5, 5, 0, 0]} barSize={36}>
                {chartData.map((d) => (
                  <Cell key={d.ticker} fill={d.isJbht ? '#D97706' : '#0F172A'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Net Debt / EBITDA Leverage */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Net Debt / LTM EBITDA ({debtBasis === 'lease' ? 'Lease-Inclusive' : 'Financial Debt'})
          </h3>
          <p className="text-xs text-slate-500 mb-3">
            JBHT ({getNetDebtEbitda(COMPS_UNIVERSE[0]).toFixed(2)}x) &amp; SNDR (0.05x) hold fortress balance sheets vs. R &amp; WERN (&gt;2.2x).
          </p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={chartData} margin={{ top: 10, right: 15, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="ticker" tick={{ fontSize: 11, fill: '#334155', fontWeight: 600 }} />
              <YAxis tick={{ fontSize: 11, fill: '#475569' }} tickFormatter={(v) => `${v}x`} />
              <Tooltip
                formatter={(v: number) => [`${v}x`, 'Net Debt / EBITDA']}
                contentStyle={{ backgroundColor: '#0F172A', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
              />
              <ReferenceLine
                y={summaryRows.allMedian.netDebtEbitda}
                stroke="#64748B"
                strokeDasharray="4 4"
              />
              <Bar dataKey="netDebtEbitda" radius={[5, 5, 0, 0]} barSize={36}>
                {chartData.map((d) => (
                  <Cell key={d.ticker} fill={d.isJbht ? '#D97706' : d.netDebtEbitda > 2 ? '#DC2626' : '#059669'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Quality vs Valuation Scatter */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-1">
            Through-Cycle Quality vs. Multiple: LTM Op Margin (%) vs. EV/EBITDA NTM
          </h3>
          <p className="text-xs text-slate-500 mb-3">
            JBHT&apos;s 7.20% LTM operating margin (vs. 0.4%–4.2% at pure trucking/IMC peers) explains its valuation premium.
          </p>
          <ResponsiveContainer width="100%" height={240}>
            <ScatterChart margin={{ top: 10, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                type="number"
                dataKey="opMargin"
                name="LTM Op Margin"
                unit="%"
                domain={[0, 9.5]}
                tick={{ fontSize: 11, fill: '#475569' }}
              />
              <YAxis
                type="number"
                dataKey="evEbitda"
                name="EV/EBITDA NTM"
                unit="x"
                domain={[3, 14]}
                tick={{ fontSize: 11, fill: '#475569' }}
              />
              <ZAxis type="number" dataKey="mktCapB" range={[120, 650]} name="Market Cap ($B)" />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{ backgroundColor: '#0F172A', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                formatter={(val: number, name: string) => [
                  name === 'Market Cap ($B)' ? `$${val}B` : `${val}`,
                  name,
                ]}
                labelFormatter={(_label, payload) => payload?.[0]?.payload?.ticker ?? ''}
              />
              <Scatter data={chartData} fill="#1D4ED8">
                {chartData.map((d) => (
                  <Cell key={d.ticker} fill={d.isJbht ? '#D97706' : '#1D4ED8'} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Excluded Peers Rationales */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-slate-500" />
          <h3 className="text-sm font-bold text-slate-900">
            Why Other Freight Peers Were Excluded from Top-2 Intermodal &amp; Dedicated Comps
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {EXCLUDED_PEERS.map((p) => (
            <div key={p.ticker} className="rounded-xl border border-slate-200 p-3 bg-slate-50/70">
              <div className="flex items-center gap-2">
                <span className="num-mono font-bold text-xs text-slate-900">{p.ticker}</span>
                <span className="text-xs font-medium text-slate-600">{p.name}</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{p.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
