import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { Search, ArrowUpDown, Info, Layers } from 'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { SectionHeader } from '../components/SectionHeader';
import { Badge, BadgeTone } from '../components/Badge';
import {
  CAPITAL_STACK_CHART,
  FAST_VS_SLOW_DONUT,
  HOLDERS_13F,
  HolderCategory,
  InstitutionalHolder13F,
  OWNERSHIP_SUMMARY,
  Q3_INSTITUTIONAL_FLOWS,
} from '../data/ownership';

type FilterMode = 'all' | 'fast' | 'slow-passive' | 'slow-active' | 'hybrid';
type SortField = 'shares' | 'valDec7M' | 'qoqChangeShares';

export const Ownership13FPage: React.FC = () => {
  const [combineParents, setCombineParents] = useState(true);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('shares');
  const [sortAsc, setSortAsc] = useState(false);

  const displayedHolders = useMemo(() => {
    let list: InstitutionalHolder13F[] = [...HOLDERS_13F];

    if (combineParents) {
      const grouped = new Map<string, InstitutionalHolder13F[]>();
      const singles: InstitutionalHolder13F[] = [];
      for (const h of list) {
        if (h.parentGroup) {
          const arr = grouped.get(h.parentGroup) ?? [];
          arr.push(h);
          grouped.set(h.parentGroup, arr);
        } else {
          singles.push(h);
        }
      }
      const merged: InstitutionalHolder13F[] = [];
      grouped.forEach((items, groupName) => {
        const shares = items.reduce((s, i) => s + i.shares, 0);
        const pct = Number(((shares / OWNERSHIP_SUMMARY.sharesOutExact) * 100).toFixed(2));
        const valSep30M = Number(items.reduce((s, i) => s + i.valSep30M, 0).toFixed(2));
        const valDec7M = Number(items.reduce((s, i) => s + i.valDec7M, 0).toFixed(2));
        const knownChanges = items.filter((i) => i.qoqChangeShares !== null);
        const qoqChangeShares =
          knownChanges.length > 0
            ? knownChanges.reduce((s, i) => s + (i.qoqChangeShares ?? 0), 0)
            : null;
        merged.push({
          id: `combined-${groupName}`,
          name: `${groupName} (${items.length} 13F entities)`,
          shares,
          pctOfSharesOut: pct,
          valSep30M,
          valDec7M,
          qoqChangeShares,
          qoqChangePct: null,
          qoqText:
            groupName.includes('Vanguard')
              ? '-38,396 combined (-0.4%)'
              : '-246,050 (UBS AM) / Held (Group)',
          category: items[0].category,
          styleLabel:
            groupName.includes('Vanguard')
              ? 'Slow — Passive Index / ETF'
              : 'Hybrid / Inst. Asset Mgmt',
          isTop25: true,
        });
      });
      list = [...singles, ...merged];
    }

    // Filter
    list = list.filter((h) => {
      if (filterMode === 'fast') return h.category === 'fast-quant' || h.category === 'fast-hf';
      if (filterMode === 'slow-passive') return h.category === 'slow-passive';
      if (filterMode === 'slow-active') return h.category === 'slow-active';
      if (filterMode === 'hybrid') return h.category === 'hybrid';
      return true;
    });

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (h) => h.name.toLowerCase().includes(q) || h.styleLabel.toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => {
      const valA = a[sortField] ?? -Infinity;
      const valB = b[sortField] ?? -Infinity;
      return sortAsc ? Number(valA) - Number(valB) : Number(valB) - Number(valA);
    });

    return list;
  }, [combineParents, filterMode, searchQuery, sortField, sortAsc]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const getCategoryBadge = (cat: HolderCategory): { label: string; tone: BadgeTone } => {
    switch (cat) {
      case 'fast-quant':
        return { label: 'Fast — Quant', tone: 'crimson' };
      case 'fast-hf':
        return { label: 'Fast — HF / MM', tone: 'crimson' };
      case 'slow-passive':
        return { label: 'Slow — Passive', tone: 'blue' };
      case 'slow-active':
        return { label: 'Slow — Active', tone: 'emerald' };
      case 'hybrid':
        return { label: 'Hybrid — Bank', tone: 'slate' };
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        tag="Q3 2026 SEC Form 13F Analysis"
        title="Institutional Ownership: Fast Money vs. Slow Money Split"
        subtitle="Audit of Q3 2026 Form 13F filings (period ended Sep 30, 2026, filed Nov 2026) against JBHT's exact 93,218,722 share base, separating sticky passive/long-only/founder capital from fast-money quant & hedge funds."
        rightSlot={
          <div className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs shadow-sm flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-600" />
            <span>
              Q3 Breadth: <strong className="num-mono text-emerald-700">414 Buyers</strong> vs.{' '}
              <strong className="num-mono text-red-600">405 Sellers</strong>
            </span>
          </div>
        }
      />

      {/* Top 4 KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label="Institutional Ownership"
          value={OWNERSHIP_SUMMARY.institutionalOwnershipPctRange}
          delta="853 – 1,370 Filers"
          deltaTone="blue"
          accent="blue"
          subtext="Shares out: 93,218,722 (Q3 10-Q); Free float ex-insiders: ~72.89M shares"
        />
        <KpiCard
          label="Slow Money (Inst. Base)"
          value="~61.9% of S/O"
          delta="Ultra-Sticky Core"
          deltaTone="emerald"
          accent="emerald"
          subtext="28.4% Passive Index/ETF (Vanguard 9.33%, BlackRock 6.97%, State St 4.08%) + 33.5% Active/Sovereign"
        />
        <KpiCard
          label="Fast Money (Quant & HFs)"
          value="7.37% of S/O"
          delta="9.42% of Free Float"
          deltaTone="crimson"
          accent="crimson"
          subtext="6.87M tracked shares ($1.59B Dec 7): ~6.42% Quant/Systematic (AQR 4.17%) + ~0.95% Multi-Strat/L/S HF"
        />
        <KpiCard
          label="Founder & Insiders"
          value="21.81% of S/O"
          delta="Johnelle Hunt 19.66%"
          deltaTone="amber"
          accent="gold"
          subtext="Johnelle Hunt holds 18.33M shs (Form 5 / DEF 14A) + ~2.0M active mgmt/director shs (2.15%)"
        />
      </div>

      {/* Charts Row: Fast vs Slow Donut + Q3 Institutional Flows */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Capital Structure Donut & Stack */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Capital Base Composition: Fast Money vs. Slow Money &amp; Founder Lockup
            </h3>
            <p className="text-xs text-slate-500">
              ~48% of JBHT shares sit in ultra-sticky founder/insider (21.8%) and top passive index (26.2%) hands.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={FAST_VS_SLOW_DONUT}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={84}
                  paddingAngle={2}
                >
                  {FAST_VS_SLOW_DONUT.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v: number) => [`${v}%`, 'Share of S/O']}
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

            <div className="space-y-2 text-xs">
              {CAPITAL_STACK_CHART.map((row) => (
                <div key={row.name} className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-700 font-medium truncate pr-2">{row.name}</span>
                    <span className="num-mono font-bold text-slate-900">{row.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(row.pct / 35) * 100}%`, backgroundColor: row.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-[11px] text-slate-600 flex items-start gap-2">
            <Info className="w-3.5 h-3.5 text-slate-500 mt-0.5 flex-shrink-0" />
            <span>
              <strong>13F Methodology Note:</strong> SEC Form 13F discloses quarter-end U.S. long equity &amp; exchange-listed options positions (marked at $224.05 on 9/30/26; re-marked at $231.23 on 12/7/26). Short sales, swaps, and non-U.S. derivatives are excluded. Note that BusinessQuant&apos;s ~2.1% insider stat omits 10%+ co-founder Johnelle Hunt (19.66%).
            </span>
          </div>
        </div>

        {/* Q3 2026 Institutional Rotation Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Q3 2026 Major Rotation: Top Buyers vs. Active Long-Only Sellers (k shares)
            </h3>
            <p className="text-xs text-slate-500">
              Active trims by Janus (-1.26M), Norges Bank (-1.00M), &amp; Wellington (-690K) were absorbed by quants, L/S HFs, American Century, &amp; JBHT buybacks.
            </p>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={Q3_INSTITUTIONAL_FLOWS}
              layout="vertical"
              margin={{ top: 5, right: 20, left: 40, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                type="number"
                tick={{ fontSize: 11, fill: '#475569' }}
                tickFormatter={(v) => `${v > 0 ? '+' : ''}${v}k`}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={125}
                tick={{ fontSize: 10.5, fill: '#334155' }}
              />
              <ReferenceLine x={0} stroke="#64748B" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '12px',
                }}
                formatter={(val: number, _name, props) => [
                  `${val > 0 ? '+' : ''}${val.toLocaleString()}k shs (${props.payload.note})`,
                  props.payload.category,
                ]}
              />
              <Bar dataKey="sharesDeltaK" radius={[3, 3, 3, 3]} barSize={14}>
                {Q3_INSTITUTIONAL_FLOWS.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={
                      entry.sharesDeltaK > 0
                        ? entry.category === 'Fast Money'
                          ? '#D97706'
                          : '#059669'
                        : '#DC2626'
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Interactive 13F Holdings Explorer */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Q3 2026 SEC Form 13F Institutional Roster ({displayedHolders.length} Filers Shown)
            </h2>
            <p className="text-xs text-slate-500">
              Pod-shop de-grossing (Citadel Q2 cut, Point72 equity exit, Balyasny trim) contrasted against systematic quant adds (Qube +79%, Arrowstreet +39%, Two Sigma new).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Parent Entity Grouping Toggle */}
            <button
              onClick={() => setCombineParents(!combineParents)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                combineParents
                  ? 'bg-blue-50 text-blue-800 border-blue-200'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {combineParents
                ? 'Combined Parent Entities (Vanguard 9.33%, UBS 1.52%)'
                : 'Raw 13F Filing Entities'}
            </button>
          </div>
        </div>

        {/* Filter Pills + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all' as FilterMode, label: 'All Tracked Filers' },
              { id: 'fast' as FilterMode, label: 'Fast Money (Quant & HF)' },
              { id: 'slow-passive' as FilterMode, label: 'Slow — Passive / Index' },
              { id: 'slow-active' as FilterMode, label: 'Slow — Active Long-Only' },
              { id: 'hybrid' as FilterMode, label: 'Hybrid Banks / Wealth' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterMode(f.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  filterMode === f.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search institution or style..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500"
            />
          </div>
        </div>

        {/* Holdings Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2.5 px-3 font-semibold">#</th>
                <th className="py-2.5 px-3 font-semibold">Institution (13F Filer)</th>
                <th className="py-2.5 px-3 font-semibold">Bucket / Style</th>
                <th
                  onClick={() => handleSort('shares')}
                  className="py-2.5 px-3 font-semibold text-right cursor-pointer hover:text-slate-900"
                >
                  <span className="inline-flex items-center gap-1">
                    Shares (9/30/26) <ArrowUpDown className="w-3 h-3" />
                  </span>
                </th>
                <th className="py-2.5 px-3 font-semibold text-right">% of S/O</th>
                <th className="py-2.5 px-3 font-semibold text-right">9/30 13F ($M)</th>
                <th
                  onClick={() => handleSort('valDec7M')}
                  className="py-2.5 px-3 font-semibold text-right cursor-pointer hover:text-slate-900"
                >
                  <span className="inline-flex items-center gap-1">
                    Dec 7 Mark ($M) <ArrowUpDown className="w-3 h-3" />
                  </span>
                </th>
                <th
                  onClick={() => handleSort('qoqChangeShares')}
                  className="py-2.5 px-3 font-semibold text-right cursor-pointer hover:text-slate-900"
                >
                  <span className="inline-flex items-center gap-1">
                    QoQ Activity <ArrowUpDown className="w-3 h-3" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayedHolders.map((h, idx) => {
                const badge = getCategoryBadge(h.category);
                const isPos = (h.qoqChangeShares ?? 0) > 0;
                const isNeg = (h.qoqChangeShares ?? 0) < 0;
                return (
                  <tr key={h.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 num-mono text-slate-400">{idx + 1}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-slate-900">{h.name}</div>
                      {h.optionsNote && (
                        <div className="text-[10px] text-purple-700 font-medium mt-0.5">
                          Options: {h.optionsNote}
                        </div>
                      )}
                    </td>
                    <td className="py-2.5 px-3">
                      <Badge tone={badge.tone}>{badge.label}</Badge>
                      <div className="text-[10px] text-slate-500 mt-0.5">{h.styleLabel}</div>
                    </td>
                    <td className="py-2.5 px-3 text-right num-mono font-semibold text-slate-900">
                      {h.shares.toLocaleString('en-US')}
                    </td>
                    <td className="py-2.5 px-3 text-right num-mono font-semibold text-slate-700">
                      {h.pctOfSharesOut.toFixed(2)}%
                    </td>
                    <td className="py-2.5 px-3 text-right num-mono text-slate-600">
                      ${h.valSep30M.toFixed(2)}M
                    </td>
                    <td className="py-2.5 px-3 text-right num-mono font-semibold text-slate-900">
                      ${h.valDec7M.toFixed(2)}M
                    </td>
                    <td
                      className={`py-2.5 px-3 text-right num-mono font-medium ${
                        isPos ? 'text-emerald-700' : isNeg ? 'text-red-600' : 'text-slate-500'
                      }`}
                    >
                      {h.qoqText}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
