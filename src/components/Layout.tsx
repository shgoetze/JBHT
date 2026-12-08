import React, { useState } from 'react';
import {
  BarChart3,
  Building2,
  Scale,
  ShieldAlert,
  Mic,
  TrendingUp,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { PageId } from '../types';
import { JBHT_CORE } from '../data/jbhtCore';

interface NavItem {
  id: PageId;
  label: string;
  mobileLabel: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'overview',
    label: 'Overview & Consensus',
    mobileLabel: 'Overview',
    shortDesc: 'EPS Estimates & Ratings',
    icon: TrendingUp,
  },
  {
    id: 'financials',
    label: '4Q Financials & Drivers',
    mobileLabel: '4Q Financials',
    shortDesc: 'Segment Roll-Up & KPIs',
    icon: BarChart3,
  },
  {
    id: 'ownership',
    label: '13F Ownership Split',
    mobileLabel: '13F Split',
    shortDesc: 'Fast vs. Slow Money',
    icon: Building2,
  },
  {
    id: 'comps',
    label: 'Peer Valuation Comps',
    mobileLabel: 'Comps',
    shortDesc: 'JBI & DCS Top-2 Peers',
    icon: Scale,
  },
  {
    id: 'regfd',
    label: 'Regulation FD Rules',
    mobileLabel: 'Reg FD',
    shortDesc: 'Selective Disclosure',
    icon: ShieldAlert,
  },
  {
    id: 'conferences',
    label: '2026 Conferences',
    mobileLabel: 'Conferences',
    shortDesc: 'Revelations & Laguna',
    icon: Mic,
  },
];

interface LayoutProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ activePage, onNavigate, children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (id: PageId) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F6F8FB]">
      {/* Mobile Header + 1-Tap Tab Strip */}
      <div className="lg:hidden bg-[#0F172A] text-white sticky top-0 z-40 border-b border-slate-800">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 font-extrabold text-xs flex items-center justify-center tracking-tight">
              JBHT
            </div>
            <div>
              <div className="text-sm font-bold leading-tight">J.B. Hunt Research</div>
              <div className="text-[11px] text-slate-400 num-mono">$231.23 • Dec 7 Close</div>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* 1-Tap Horizontal Scrollable Mobile Tab Strip */}
        <div className="overflow-x-auto flex gap-1.5 px-4 pb-2.5">
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.mobileLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`${
          mobileOpen ? 'fixed inset-0 z-30 pt-24 flex' : 'hidden'
        } lg:flex lg:w-64 xl:w-72 lg:sticky lg:top-0 lg:h-screen flex-shrink-0 bg-[#0F172A] text-slate-100 border-r border-slate-800 flex-col justify-between overflow-y-auto`}
      >
        <div className="p-5">
          {/* Brand Block */}
          <div className="hidden lg:flex items-center gap-3 pb-5 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-sm flex items-center justify-center shadow-md">
              JBHT
            </div>
            <div>
              <div className="font-bold text-sm text-white tracking-tight">J.B. Hunt Transport</div>
              <div className="text-[11px] text-slate-400 num-mono">
                NASDAQ: JBHT • CIK {JBHT_CORE.cik}
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="mt-5 space-y-1">
            <div className="px-2.5 pb-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Equity Research Modules
            </div>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                    active
                      ? 'bg-slate-800/90 text-white border-l-4 border-amber-500 shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-white border-l-4 border-transparent'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 flex-shrink-0 ${
                      active ? 'text-amber-400' : 'text-slate-400'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold truncate">{item.label}</div>
                    <div className="text-[11px] text-slate-400 truncate">{item.shortDesc}</div>
                  </div>
                  {active && <ChevronRight className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Metadata Card */}
        <div className="p-5 pt-2">
          <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 text-[11px] space-y-1.5">
            <div className="font-semibold text-amber-400 uppercase tracking-wider text-[10px]">
              Data Cut-Off & Verification
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Market Close:</span>
              <span className="num-mono font-semibold text-white">Dec 7, 2026</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Financials:</span>
              <span className="num-mono font-semibold text-white">Q4&apos;25 – Q3&apos;26</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>13F Filings:</span>
              <span className="num-mono font-semibold text-white">Q3 &apos;26 (9/30/26)</span>
            </div>
            <div className="pt-1.5 border-t border-slate-800 text-[10px] text-slate-400 leading-snug">
              Sources: SEC EDGAR (10-Q/10-K/13F/8-K), JBHT IR, TipRanks, Seeking Alpha, StockAnalysis.
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Ticker Strip */}
        <header className="lg:sticky lg:top-0 z-20 bg-[#0F172A]/95 backdrop-blur border-b border-slate-800 text-white px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold num-mono">
                NASDAQ: JBHT
              </span>
              <span className="text-lg font-bold num-mono text-white">$231.23</span>
              <span className="text-[11px] text-slate-400 hidden sm:inline">
                (Dec 7 Close • Dec 4: $237.04)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] text-slate-300">
              <div>
                Mkt Cap: <span className="num-mono font-semibold text-white">$21.55B</span>
              </div>
              <div>
                EV (Lease): <span className="num-mono font-semibold text-white">$23.00B</span>
              </div>
              <div>
                FY27E P/E: <span className="num-mono font-semibold text-amber-300">23.5x</span>
              </div>
              <div>
                NTM EV/EBITDA: <span className="num-mono font-semibold text-amber-300">11.7x</span>
              </div>
              <div>
                Q4&apos;26E EPS: <span className="num-mono font-semibold text-emerald-400">$2.03</span>
              </div>
              <div className="hidden md:block">
                Rating:{' '}
                <span className="font-semibold text-emerald-400">
                  Moderate Buy ($279.52 PT, +20.9%)
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
};
