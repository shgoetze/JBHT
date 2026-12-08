export interface QuarterlyEpsPoint {
  period: string;
  shortLabel: string;
  isActual: boolean;
  eps: number;
  priorYearEps?: number;
  surprise?: number;
  revenueB: number;
  lowEps?: number;
  highEps?: number;
  sourceNote: string;
}

export interface EstimateSummaryBlock {
  id: 'q4_2026' | 'ntm_blended' | 'ntm_4q' | 'fy_2026' | 'fy_2027';
  label: string;
  sublabel: string;
  consensusEps: number;
  highEps: number;
  lowEps: number;
  analystCount: number;
  analystCountNote: string;
  impliedPeAt23123: number;
  revenueConsensusB?: number;
  revenueRangeB?: string;
  yoyGrowthLabel?: string;
  methodologyNote: string;
}

export const HISTORICAL_AND_FORWARD_EPS: QuarterlyEpsPoint[] = [
  {
    period: 'Q4 2025A',
    shortLabel: "Q4'25A",
    isActual: true,
    eps: 1.90,
    priorYearEps: 1.53,
    revenueB: 3.10,
    sourceNote: 'Reported Jan 15, 2026 (GAAP Diluted EPS; +24.2% YoY)',
  },
  {
    period: 'Q1 2026A',
    shortLabel: "Q1'26A",
    isActual: true,
    eps: 1.49,
    priorYearEps: 1.17,
    surprise: 0.04,
    revenueB: 3.06,
    sourceNote: 'Reported Apr 15, 2026 (+$0.04 beat vs. consensus; +27.4% YoY)',
  },
  {
    period: 'Q2 2026A',
    shortLabel: "Q2'26A",
    isActual: true,
    eps: 1.91,
    priorYearEps: 1.31,
    surprise: 0.20,
    revenueB: 3.50,
    sourceNote: 'Reported Jul 15, 2026 (+$0.20 beat vs. consensus; +45.8% YoY)',
  },
  {
    period: 'Q3 2026A',
    shortLabel: "Q3'26A",
    isActual: true,
    eps: 1.82,
    priorYearEps: 1.76,
    surprise: 0.01,
    revenueB: 3.68,
    sourceNote: 'Reported Oct 15, 2026 (+$0.01 beat post-Laguna warning; +3.4% YoY)',
  },
  {
    period: 'Q4 2026E',
    shortLabel: "Q4'26E",
    isActual: false,
    eps: 2.03,
    priorYearEps: 1.90,
    lowEps: 1.92,
    highEps: 2.17,
    revenueB: 3.74,
    sourceNote: 'TipRanks/SA/Zacks headline $2.03 (Zacks Detailed/MB $2.05); ties exact 9M $5.22 + $2.03 = $7.25 FY26E',
  },
  {
    period: 'Q1 2027E',
    shortLabel: "Q1'27E",
    isActual: false,
    eps: 1.70,
    priorYearEps: 1.49,
    lowEps: 1.63,
    highEps: 2.00,
    revenueB: 3.47,
    sourceNote: 'Zacks Detailed & MarketBeat ($1.70; GNGResearch $1.80)',
  },
  {
    period: 'Q2 2027E',
    shortLabel: "Q2'27E",
    isActual: false,
    eps: 2.13,
    priorYearEps: 1.91,
    revenueB: 3.85,
    sourceNote: 'MarketBeat quarterly consensus progression (note: MB 4Q sum $9.33 < 23-analyst FY27E $9.85)',
  },
  {
    period: 'Q3 2027E',
    shortLabel: "Q3'27E",
    isActual: false,
    eps: 2.75,
    priorYearEps: 1.82,
    revenueB: 4.05,
    sourceNote: 'MarketBeat quarterly consensus progression (peak pricing recovery)',
  },
  {
    period: 'Q4 2027E',
    shortLabel: "Q4'27E",
    isActual: false,
    eps: 2.75,
    priorYearEps: 2.03,
    revenueB: 4.10,
    sourceNote: 'MarketBeat quarterly consensus progression',
  },
];

export const ESTIMATE_SUMMARIES: Record<EstimateSummaryBlock['id'], EstimateSummaryBlock> = {
  q4_2026: {
    id: 'q4_2026',
    label: 'Next Quarter (Q4 2026E)',
    sublabel: 'Expected Report: Mid-to-Late Jan 2027 (est. Jan 21, 2027)',
    consensusEps: 2.03,
    highEps: 2.17,
    lowEps: 1.92,
    analystCount: 23,
    analystCountNote: '23 covering sell-side panel (~20–23 active quarterly models)',
    impliedPeAt23123: 28.48,
    revenueConsensusB: 3.74,
    revenueRangeB: '$3.43B – $3.89B',
    yoyGrowthLabel: '+6.8% YoY vs. Q4\'25 ($1.90)',
    methodologyNote:
      'TipRanks/Seeking Alpha/Zacks headline consensus $2.03 (Moomoo $2.034; Zacks Detailed/MarketBeat $2.05, range $1.94–$2.16). Ties exactly to FY26E $7.25 ($5.22 9M actual + $2.03).',
  },
  ntm_blended: {
    id: 'ntm_blended',
    label: 'NTM (Calendar-Blended)',
    sublabel: 'Bloomberg / S&P Capital IQ / Koyfin Standard (6.3% FY26 + 93.7% FY27)',
    consensusEps: 9.69,
    highEps: 10.79,
    lowEps: 8.88,
    analystCount: 23,
    analystCountNote: '23 analysts submitting FY26 & FY27 models (Seeking Alpha / StockAnalysis)',
    impliedPeAt23123: 23.86,
    revenueConsensusB: 15.37,
    revenueRangeB: '$14.41B – $16.43B',
    yoyGrowthLabel: '+36.1% vs. TTM ($7.12)',
    methodologyNote:
      'With 23 days remaining in FY2026 as of Dec 8, 2026, time-weighted NTM blends 6.3% × FY26E ($7.25; $7.13–$7.38) + 93.7% × FY27E ($9.85; $9.00–$11.02). Matches 23x–25x institutional NTM P/E.',
  },
  ntm_4q: {
    id: 'ntm_4q',
    label: 'NTM (4-Quarter Sum: Q4\'26–Q3\'27)',
    sublabel: 'Scaled to Full 23-Analyst Consensus (vs. $8.63 MarketBeat sub-panel)',
    consensusEps: 8.98,
    highEps: 9.94,
    lowEps: 8.27,
    analystCount: 23,
    analystCountNote: '23 full-coverage analysts (MarketBeat quarterly panel is a conservative subset)',
    impliedPeAt23123: 25.75,
    revenueConsensusB: 15.11,
    revenueRangeB: 'Q4\'26E ($3.74B) + Q1–Q3\'27E',
    yoyGrowthLabel: '+26.1% vs. TTM ($7.12)',
    methodologyNote:
      'Applies MarketBeat Q1–Q3\'27 seasonal share (70.53% = $6.58/$9.33) to the 23-analyst FY27E consensus ($9.85; $9.00–$11.02) plus Q4\'26E ($2.03; $1.92–$2.17). Direct MarketBeat 4Q sum = $8.63 ($2.05+$1.70+$2.13+$2.75).',
  },
  fy_2026: {
    id: 'fy_2026',
    label: 'Full Year 2026E',
    sublabel: '9M Actual ($5.22) + Q4 2026E ($2.03)',
    consensusEps: 7.25,
    highEps: 7.38,
    lowEps: 7.13,
    analystCount: 23,
    analystCountNote: '23 analysts (Seeking Alpha, StockAnalysis, Zacks)',
    impliedPeAt23123: 31.89,
    revenueConsensusB: 13.96,
    revenueRangeB: '$13.66B – $14.13B',
    yoyGrowthLabel: '+7.4% vs. FY25 ($6.75)',
    methodologyNote:
      '9M 2026 actuals total $5.22 EPS ($1.49 + $1.91 + $1.82) on $10.24B revenue; Q4\'26E $2.03 bridges cleanly to $7.25.',
  },
  fy_2027: {
    id: 'fy_2027',
    label: 'Full Year 2027E',
    sublabel: 'Bid-Season Repricing & Margin Repair Year',
    consensusEps: 9.85,
    highEps: 11.02,
    lowEps: 9.00,
    analystCount: 23,
    analystCountNote: '23 analysts (Seeking Alpha/StockAnalysis $9.85; Zacks $9.70; MarketBeat 4Q $9.33)',
    impliedPeAt23123: 23.48,
    revenueConsensusB: 15.47,
    revenueRangeB: '$14.46B – $16.59B',
    yoyGrowthLabel: '+35.9% YoY vs. FY26E ($7.25)',
    methodologyNote:
      'Consensus embeds +10.8% revenue growth and +35.9% EPS expansion driven by intermodal/dedicated contract repricing and brokerage normalization.',
  },
};

export const ANALYST_SENTIMENT = {
  consensusRating: 'Moderate Buy',
  totalRatedAnalysts: 24,
  coverageNote: '20–25 total sell-side firms across MarketBeat, TipRanks, StockAnalysis, Public.com',
  breakdown: [
    { label: 'Buy / Strong Buy', count: 15, pct: 62.5, color: '#059669' },
    { label: 'Hold / Neutral', count: 7, pct: 29.2, color: '#D97706' },
    { label: 'Sell / Underperform', count: 2, pct: 8.3, color: '#DC2626' },
  ],
  priceTargets: {
    current: 231.23,
    meanConsensus: 279.52,
    meanUpsidePct: 20.9,
    sourceRangeLabel: '$273.76 (MarketBeat) – $283.55 (TipRanks) – $284.78 (Aries)',
    high: 330.00,
    highNote: 'StockAnalysis/TradingView $330 (TipRanks $325)',
    low: 187.00,
    lowNote: 'StockAnalysis $187 (TipRanks $195)',
  },
};
