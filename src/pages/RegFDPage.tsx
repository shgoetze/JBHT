import React, { useState } from 'react';
import {
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Scale,
  BookOpen,
  ExternalLink,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Badge } from '../components/Badge';
import {
  JBHT_2026_REGFD_STUDY,
  LANDMARK_CASES,
  MOSAIC_COMPARISON,
  REG_FD_FLOW_STEPS,
  REG_FD_OVERVIEW,
  REG_FD_SIMULATOR_SCENARIOS,
  REG_FD_STATUTORY_BLOCKS,
} from '../data/regFd';
import { PageId } from '../types';

interface RegFDPageProps {
  onNavigate: (page: PageId) => void;
}

export const RegFDPage: React.FC<RegFDPageProps> = ({ onNavigate }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, 'Violation' | 'Permitted' | 'Conditional'>
  >({});

  const chooseAnswer = (id: string, choice: 'Violation' | 'Permitted' | 'Conditional') => {
    setSelectedAnswers((prev) => ({ ...prev, [id]: choice }));
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        tag="Securities Law & IR Compliance"
        title="Rules Barring Selective Disclosure: SEC Regulation FD (17 CFR Part 243)"
        subtitle="Plain-English guide to Regulation Fair Disclosure, materiality, statutory exemptions, Mosaic Theory boundaries, landmark SEC enforcement actions, and J.B. Hunt's 2026 conference disclosure mechanics."
        rightSlot={
          <Badge tone="blue">{REG_FD_OVERVIEW.citation}</Badge>
        }
      />

      {/* Core Mandate Hero Card */}
      <div className="rounded-2xl bg-[#0F172A] text-white p-5 sm:p-6 shadow-md border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold">{REG_FD_OVERVIEW.ruleName}</h2>
          </div>
          <span className="text-xs text-amber-300 num-mono">{REG_FD_OVERVIEW.adopted}</span>
        </div>
        <p className="text-sm text-slate-200 leading-relaxed">{REG_FD_OVERVIEW.coreMandate}</p>
        <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-3 text-xs text-slate-300 leading-relaxed">
          <strong className="text-amber-300">Enforcement Scope:</strong> {REG_FD_OVERVIEW.penaltyContext}
        </div>
      </div>

      {/* 4-Step Reg FD Compliance Flowchart */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-blue-600" />
          <h3 className="text-sm font-bold text-slate-900">
            How Regulation FD Works: 4-Step Compliance Decision Tree
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
          {REG_FD_FLOW_STEPS.map((st, idx) => (
            <div
              key={st.step}
              className="relative rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-blue-800">{st.step}</span>
                  <span className="text-[10px] font-mono text-slate-500">{st.rule}</span>
                </div>
                <div className="text-xs font-bold text-slate-900 mt-2">{st.question}</div>
                <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">{st.detail}</p>
              </div>
              {idx < REG_FD_FLOW_STEPS.length - 1 && (
                <div className="hidden xl:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-white border border-slate-300 items-center justify-center">
                  <ArrowRight className="w-3 h-3 text-slate-500" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 4 Statutory Framework Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REG_FD_STATUTORY_BLOCKS.map((blk) => (
          <div key={blk.title} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">{blk.title}</h3>
              <Badge tone="slate">{blk.citation}</Badge>
            </div>
            <p className="text-xs text-slate-600">{blk.summary}</p>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {blk.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Mosaic Theory vs. Prohibited Winks & Nods */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            The Legal Line: Mosaic Theory (Permitted) vs. Selective Guidance / &quot;Winks &amp; Nods&quot; (Prohibited)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Analysts may build an analytical mosaic from public filings and non-material color, but issuers cannot hand over the missing material tile privately.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2.5 px-3 font-semibold w-44">Dimension</th>
                <th className="py-2.5 px-3 font-semibold text-emerald-800 bg-emerald-50/50">
                  Permitted (Mosaic / Public Parity)
                </th>
                <th className="py-2.5 px-3 font-semibold text-red-800 bg-red-50/50">
                  Prohibited (Reg FD Violation Risk)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOSAIC_COMPARISON.map((row) => (
                <tr key={row.dimension} className="hover:bg-slate-50/60">
                  <td className="py-3 px-3 font-bold text-slate-900">{row.dimension}</td>
                  <td className="py-3 px-3 text-slate-700 bg-emerald-50/20 leading-relaxed">
                    {row.permitted}
                  </td>
                  <td className="py-3 px-3 text-slate-700 bg-red-50/20 leading-relaxed">
                    {row.prohibited}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Live 2026 JBHT Real-World Case Study */}
      <div className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50/80 to-white p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-700" />
            <h3 className="text-sm font-bold text-slate-900">{JBHT_2026_REGFD_STUDY.headline}</h3>
          </div>
          <button
            onClick={() => onNavigate('conferences')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Inspect Sep 15 Laguna Event <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">{JBHT_2026_REGFD_STUDY.caseA.label}</span>
              <Badge tone="blue">{JBHT_2026_REGFD_STUDY.caseA.badge}</Badge>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{JBHT_2026_REGFD_STUDY.caseA.detail}</p>
          </div>
          <div className="bg-white rounded-xl border border-amber-200 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">{JBHT_2026_REGFD_STUDY.caseB.label}</span>
              <Badge tone="amber">{JBHT_2026_REGFD_STUDY.caseB.badge}</Badge>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{JBHT_2026_REGFD_STUDY.caseB.detail}</p>
          </div>
        </div>

        <div className="text-xs text-slate-700 bg-white/90 rounded-xl border border-amber-200 p-3 leading-relaxed">
          <strong className="text-amber-800">Governance Takeaway:</strong> {JBHT_2026_REGFD_STUDY.governanceLesson}
        </div>
      </div>

      {/* Interactive Reg FD Compliance Simulator */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Interactive Reg FD Compliance Check (5 Realistic Investor Relations Scenarios)
          </h3>
          <p className="text-xs text-slate-500">
            Test each scenario to see whether it is Permitted, a Violation, or Conditional on a 24-hour Form 8-K cure.
          </p>
        </div>

        <div className="space-y-3">
          {REG_FD_SIMULATOR_SCENARIOS.map((sc) => {
            const chosen = selectedAnswers[sc.id];
            const isCorrect = chosen === sc.verdict;
            return (
              <div key={sc.id} className="rounded-xl border border-slate-200 p-4 bg-slate-50/50 space-y-2.5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">{sc.title}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(['Permitted', 'Conditional', 'Violation'] as const).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => chooseAnswer(sc.id, opt)}
                        className={`px-3 py-1 rounded-lg text-[11px] font-semibold border transition-all ${
                          chosen === opt
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{sc.prompt}</p>

                {chosen && (
                  <div
                    className={`rounded-lg p-3 text-xs border flex items-start gap-2 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-red-50 border-red-200 text-red-900'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-bold">
                        {isCorrect ? 'Correct' : 'Review'}: Verdict is {sc.verdict} ({sc.citation})
                      </div>
                      <p className="mt-0.5 leading-relaxed">{sc.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Landmark Enforcement Cases */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-slate-700" />
          <h3 className="text-sm font-bold text-slate-900">
            Landmark SEC Regulation FD Enforcement Precedents
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LANDMARK_CASES.map((c) => (
            <div key={c.title} className="rounded-xl border border-slate-200 p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs font-bold text-slate-900">{c.title}</div>
                <Badge tone="slate">{c.year}</Badge>
              </div>
              <div className="text-[11px] font-semibold text-amber-800">{c.outcome}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{c.summary}</p>
              <div className="pt-1.5 border-t border-slate-100 text-[11px] text-slate-700">
                <strong>Precedent:</strong> {c.takeaway}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
