export type QuarterKey = 'Q4_2025' | 'Q1_2026' | 'Q2_2026' | 'Q3_2026' | 'TTM';
export type SegmentCode = 'JBI' | 'DCS' | 'ICS' | 'FMS' | 'JBT';

export interface ConsolidatedQuarterRow {
  key: QuarterKey;
  label: string;
  periodEnded: string;
  totalRevenueM: number;
  revenueYoYPct: number;
  exFuelRevenueM: number;
  exFuelYoYPct: number;
  fuelSurchargeM: number;
  fuelYoYPct: number;
  operatingIncomeM: number;
  opIncomeYoYPct: number;
  operatingMarginPct: number;
  opMarginYoYBps: number;
  daM: number;
  ebitdaM: number;
  ebitdaMarginPct: number;
  ebitdaYoYPct: number;
  netEarningsM: number;
  netEarningsYoYPct: number;
  dilutedSharesM: number;
  dilutedEps: number;
  dilutedEpsYoYPct: number;
}

export const CONSOLIDATED_QUARTERS: ConsolidatedQuarterRow[] = [
  {
    key: 'Q4_2025',
    label: "Q4 '25",
    periodEnded: 'Dec 31, 2025',
    totalRevenueM: 3096.6,
    revenueYoYPct: -1.6,
    exFuelRevenueM: 2720.1,
    exFuelYoYPct: -2.2,
    fuelSurchargeM: 376.5,
    fuelYoYPct: 3.3,
    operatingIncomeM: 246.5,
    opIncomeYoYPct: 19.0,
    operatingMarginPct: 7.96,
    opMarginYoYBps: 138,
    daM: 179.2,
    ebitdaM: 425.7,
    ebitdaMarginPct: 13.75,
    ebitdaYoYPct: 3.2,
    netEarningsM: 181.1,
    netEarningsYoYPct: 16.5,
    dilutedSharesM: 95.51,
    dilutedEps: 1.90,
    dilutedEpsYoYPct: 24.2,
  },
  {
    key: 'Q1_2026',
    label: "Q1 '26",
    periodEnded: 'Mar 31, 2026',
    totalRevenueM: 3056.5,
    revenueYoYPct: 4.6,
    exFuelRevenueM: 2648.5,
    exFuelYoYPct: 3.5,
    fuelSurchargeM: 408.0,
    fuelYoYPct: 12.8,
    operatingIncomeM: 207.0,
    opIncomeYoYPct: 15.9,
    operatingMarginPct: 6.77,
    opMarginYoYBps: 66,
    daM: 179.4,
    ebitdaM: 386.5,
    ebitdaMarginPct: 12.64,
    ebitdaYoYPct: 7.9,
    netEarningsM: 141.6,
    netEarningsYoYPct: 20.2,
    dilutedSharesM: 95.20,
    dilutedEps: 1.49,
    dilutedEpsYoYPct: 27.4,
  },
  {
    key: 'Q2_2026',
    label: "Q2 '26",
    periodEnded: 'Jun 30, 2026',
    totalRevenueM: 3495.3,
    revenueYoYPct: 19.4,
    exFuelRevenueM: 2853.8,
    exFuelYoYPct: 10.8,
    fuelSurchargeM: 641.5,
    fuelYoYPct: 82.3,
    operatingIncomeM: 259.5,
    opIncomeYoYPct: 31.5,
    operatingMarginPct: 7.42,
    opMarginYoYBps: 68,
    daM: 180.6,
    ebitdaM: 440.1,
    ebitdaMarginPct: 12.59,
    ebitdaYoYPct: 17.6,
    netEarningsM: 181.0,
    netEarningsYoYPct: 40.8,
    dilutedSharesM: 94.94,
    dilutedEps: 1.91,
    dilutedEpsYoYPct: 45.8,
  },
  {
    key: 'Q3_2026',
    label: "Q3 '26",
    periodEnded: 'Sep 30, 2026',
    totalRevenueM: 3676.8,
    revenueYoYPct: 20.4,
    exFuelRevenueM: 3006.0,
    exFuelYoYPct: 12.7,
    fuelSurchargeM: 670.8,
    fuelYoYPct: 74.0,
    operatingIncomeM: 247.1,
    opIncomeYoYPct: 1.8,
    operatingMarginPct: 6.72,
    opMarginYoYBps: -123,
    daM: 183.5,
    ebitdaM: 430.7,
    ebitdaMarginPct: 11.71,
    ebitdaYoYPct: 2.1,
    netEarningsM: 172.4,
    netEarningsYoYPct: 0.9,
    dilutedSharesM: 94.65,
    dilutedEps: 1.82,
    dilutedEpsYoYPct: 3.4,
  },
  {
    key: 'TTM',
    label: 'TTM',
    periodEnded: 'Q4\'25 – Q3\'26',
    totalRevenueM: 13325.2,
    revenueYoYPct: 10.6,
    exFuelRevenueM: 11228.4,
    exFuelYoYPct: 6.1,
    fuelSurchargeM: 2096.8,
    fuelYoYPct: 43.2,
    operatingIncomeM: 960.1,
    opIncomeYoYPct: 16.3,
    operatingMarginPct: 7.20,
    opMarginYoYBps: 35,
    daM: 722.8,
    ebitdaM: 1682.8,
    ebitdaMarginPct: 12.63,
    ebitdaYoYPct: 7.4,
    netEarningsM: 676.1,
    netEarningsYoYPct: 18.1,
    dilutedSharesM: 95.08,
    dilutedEps: 7.12,
    dilutedEpsYoYPct: 23.4,
  },
];

export interface SegmentQuarterMetric {
  revM: number;
  revYoYPct: number;
  oiM: number;
  oiYoYPct: number | null; // null when prior-year or current was negative / turnaround
  oiYoYNote?: string;
  marginPct: number;
  marginYoYBps: number;
}

export interface SegmentFinancialRow {
  code: SegmentCode;
  name: string;
  shortName: string;
  color: string;
  ttmRevSharePct: number;
  ttmOiSharePct: number;
  isCoreUnit: boolean;
  quarters: Record<QuarterKey, SegmentQuarterMetric>;
}

export const SEGMENT_FINANCIALS: SegmentFinancialRow[] = [
  {
    code: 'JBI',
    name: 'Intermodal',
    shortName: 'Intermodal (JBI)',
    color: '#D97706',
    ttmRevSharePct: 49.8,
    ttmOiSharePct: 57.1,
    isCoreUnit: true,
    quarters: {
      Q4_2025: { revM: 1547.8, revYoYPct: -3.0, oiM: 135.5, oiYoYPct: 15.8, marginPct: 8.75, marginYoYBps: 142 },
      Q1_2026: { revM: 1504.8, revYoYPct: 2.5, oiM: 114.5, oiYoYPct: 21.3, marginPct: 7.61, marginYoYBps: 118 },
      Q2_2026: { revM: 1754.0, revYoYPct: 22.0, oiM: 150.9, oiYoYPct: 57.7, marginPct: 8.60, marginYoYBps: 195 },
      Q3_2026: { revM: 1827.6, revYoYPct: 20.3, oiM: 147.5, oiYoYPct: 18.0, marginPct: 8.07, marginYoYBps: -15 },
      TTM: { revM: 6634.2, revYoYPct: 10.2, oiM: 548.4, oiYoYPct: 26.9, marginPct: 8.27, marginYoYBps: 109 },
    },
  },
  {
    code: 'DCS',
    name: 'Dedicated Contract Services',
    shortName: 'Dedicated (DCS)',
    color: '#1D4ED8',
    ttmRevSharePct: 26.8,
    ttmOiSharePct: 38.5,
    isCoreUnit: true,
    quarters: {
      Q4_2025: { revM: 842.9, revYoYPct: 0.6, oiM: 98.4, oiYoYPct: 9.0, marginPct: 11.67, marginYoYBps: 90 },
      Q1_2026: { revM: 840.6, revYoYPct: 2.3, oiM: 87.4, oiYoYPct: 8.8, marginPct: 10.39, marginYoYBps: 62 },
      Q2_2026: { revM: 921.0, revYoYPct: 8.7, oiM: 102.5, oiYoYPct: 9.4, marginPct: 11.13, marginYoYBps: 7 },
      Q3_2026: { revM: 960.2, revYoYPct: 11.1, oiM: 81.7, oiYoYPct: -21.7, marginPct: 8.51, marginYoYBps: -356 },
      TTM: { revM: 3564.7, revYoYPct: 5.8, oiM: 370.0, oiYoYPct: 0.4, marginPct: 10.38, marginYoYBps: -55 },
    },
  },
  {
    code: 'ICS',
    name: 'Integrated Capacity Solutions',
    shortName: 'Brokerage (ICS)',
    color: '#059669',
    ttmRevSharePct: 10.9,
    ttmOiSharePct: 0.3,
    isCoreUnit: false,
    quarters: {
      Q4_2025: { revM: 304.6, revYoYPct: -1.1, oiM: -3.3, oiYoYPct: null, oiYoYNote: 'vs $(21.8)M', marginPct: -1.08, marginYoYBps: 599 },
      Q1_2026: { revM: 322.7, revYoYPct: 20.5, oiM: -4.7, oiYoYPct: null, oiYoYNote: 'vs $(2.7)M', marginPct: -1.46, marginYoYBps: -45 },
      Q2_2026: { revM: 388.0, revYoYPct: 49.2, oiM: 1.7, oiYoYPct: null, oiYoYNote: 'vs $(3.6)M', marginPct: 0.44, marginYoYBps: 182 },
      Q3_2026: { revM: 433.8, revYoYPct: 57.2, oiM: 9.6, oiYoYPct: null, oiYoYNote: 'vs $(0.8)M', marginPct: 2.21, marginYoYBps: 250 },
      TTM: { revM: 1449.1, revYoYPct: 30.4, oiM: 3.3, oiYoYPct: null, oiYoYNote: 'vs $(28.9)M', marginPct: 0.23, marginYoYBps: 283 },
    },
  },
  {
    code: 'JBT',
    name: 'Truckload (360box®)',
    shortName: 'Truckload (JBT)',
    color: '#7C3AED',
    ttmRevSharePct: 6.8,
    ttmOiSharePct: 1.7,
    isCoreUnit: false,
    quarters: {
      Q4_2025: { revM: 200.3, revYoYPct: 10.1, oiM: 8.4, oiYoYPct: -2.3, marginPct: 4.19, marginYoYBps: -53 },
      Q1_2026: { revM: 205.4, revYoYPct: 22.8, oiM: 2.7, oiYoYPct: 35.0, marginPct: 1.32, marginYoYBps: 12 },
      Q2_2026: { revM: 240.0, revYoYPct: 35.6, oiM: -1.3, oiYoYPct: null, oiYoYNote: 'vs +$3.4M', marginPct: -0.54, marginYoYBps: -246 },
      Q3_2026: { revM: 260.8, revYoYPct: 37.4, oiM: 7.0, oiYoYPct: -5.4, marginPct: 2.68, marginYoYBps: -121 },
      TTM: { revM: 906.5, revYoYPct: 26.6, oiM: 16.8, oiYoYPct: -21.5, marginPct: 1.85, marginYoYBps: -114 },
    },
  },
  {
    code: 'FMS',
    name: 'Final Mile Services',
    shortName: 'Final Mile (FMS)',
    color: '#64748B',
    ttmRevSharePct: 5.9,
    ttmOiSharePct: 2.3,
    isCoreUnit: false,
    quarters: {
      Q4_2025: { revM: 205.8, revYoYPct: -9.9, oiM: 7.5, oiYoYPct: -43.2, marginPct: 3.64, marginYoYBps: -214 },
      Q1_2026: { revM: 188.0, revYoYPct: -6.5, oiM: 7.2, oiYoYPct: 53.2, marginPct: 3.83, marginYoYBps: 149 },
      Q2_2026: { revM: 198.0, revYoYPct: -6.2, oiM: 5.6, oiYoYPct: -30.0, marginPct: 2.83, marginYoYBps: -96 },
      Q3_2026: { revM: 200.1, revYoYPct: -2.9, oiM: 1.6, oiYoYPct: -76.8, marginPct: 0.80, marginYoYBps: -255 },
      TTM: { revM: 791.9, revYoYPct: -6.4, oiM: 21.9, oiYoYPct: -33.2, marginPct: 2.77, marginYoYBps: -111 },
    },
  },
];

// Intersegment Eliminations (Revenue) and Unallocated Corporate (OI) so Segment Subtotal + Elim/Corp = Consolidated
export const ELIMINATIONS_AND_CORP: Record<QuarterKey, { revElimM: number; oiCorpM: number }> = {
  Q4_2025: { revElimM: -4.8, oiCorpM: 0.0 }, // +$70k rounds to $0.0M; exact GAAP OI = $246,457k
  Q1_2026: { revElimM: -5.0, oiCorpM: -0.1 },
  Q2_2026: { revElimM: -6.0, oiCorpM: 0.1 }, // Matches Q2 10-Q whole-million table ($3,501M - $6M = $3,495M; GAAP exact $3,495.3M)
  Q3_2026: { revElimM: -5.7, oiCorpM: -0.3 },
  TTM: { revElimM: -21.5, oiCorpM: -0.3 },
};

export interface DriverRow {
  metric: string;
  q4_2025: string;
  q1_2026: string;
  q2_2026: string;
  q3_2026: string;
  q3Direction: 'up' | 'down' | 'flat' | 'info';
  q3DeltaLabel: string;
}

export interface SegmentChartPoint {
  quarter: string;
  metricA: number;
  metricB: number;
}

export interface SegmentDriverProfile {
  code: SegmentCode;
  title: string;
  shareBadge: string;
  headlineTrend: string;
  drivers: DriverRow[];
  chartTitle: string;
  chartLabelA: string;
  chartLabelB: string;
  chartUnitA: string;
  chartUnitB: string;
  chartData: SegmentChartPoint[];
  quarterCommentary: { quarter: string; summary: string }[];
  disclosureNote?: string;
}

export const SEGMENT_DRIVER_PROFILES: Record<SegmentCode, SegmentDriverProfile> = {
  JBI: {
    code: 'JBI',
    title: 'Intermodal (JBI) — Volume Surge & Eastern Network Breakout',
    shareBadge: '49.8% of TTM Rev | 57.1% of TTM EBIT',
    headlineTrend:
      'Record Q2 (578k) and Q3 (586k) load volumes fueled by +16% to +18% Eastern highway-to-rail conversion and a ~25–30% price discount vs. truckload; Q3 margin dipped -15 bps YoY on >$50M enterprise cost shock.',
    drivers: [
      { metric: 'Total Loads', q4_2025: '551,302', q1_2026: '536,852', q2_2026: '578,072', q3_2026: '585,582', q3Direction: 'up', q3DeltaLabel: '+8.5% YoY (Record)' },
      { metric: 'Eastern Network Loads YoY %', q4_2025: '+5%', q1_2026: '+7%', q2_2026: '+16%', q3_2026: '+18%', q3Direction: 'up', q3DeltaLabel: '+18% YoY' },
      { metric: 'Transcontinental Loads YoY %', q4_2025: '-6%', q1_2026: '0% (Flat)', q2_2026: '+5%', q3_2026: '+1%', q3Direction: 'up', q3DeltaLabel: '+1% YoY' },
      { metric: 'Revenue per Load (Total)', q4_2025: '$2,808', q1_2026: '$2,803', q2_2026: '$3,034', q3_2026: '$3,121', q3Direction: 'up', q3DeltaLabel: '+10.8% YoY' },
      { metric: 'Revenue per Load Ex-Fuel YoY %', q4_2025: '-2%', q1_2026: '-2%', q2_2026: '+1%', q3_2026: '+2%', q3Direction: 'up', q3DeltaLabel: '+2% YoY (Inflected)' },
      { metric: 'Average Length of Haul (mi)', q4_2025: '1,638', q1_2026: '1,614', q2_2026: '1,587', q3_2026: '1,598', q3Direction: 'down', q3DeltaLabel: '-2.7% YoY (East mix)' },
      { metric: 'Avg. Effective Box Usage', q4_2025: '107,617', q1_2026: '108,084', q2_2026: '112,301', q3_2026: '114,394', q3Direction: 'up', q3DeltaLabel: 'Turns 5.12x/qtr' },
      { metric: 'Ending Boxes (Containers)', q4_2025: '124,838', q1_2026: '124,188', q2_2026: '124,199', q3_2026: '124,180', q3Direction: 'down', q3DeltaLabel: '-0.7% YoY' },
    ],
    chartTitle: 'JBI Quarterly Loads (k) & Operating Margin (%)',
    chartLabelA: 'Loads (k)',
    chartLabelB: 'Op Margin (%)',
    chartUnitA: 'k',
    chartUnitB: '%',
    chartData: [
      { quarter: "Q4'25", metricA: 551.3, metricB: 8.75 },
      { quarter: "Q1'26", metricA: 536.9, metricB: 7.61 },
      { quarter: "Q2'26", metricA: 578.1, metricB: 8.60 },
      { quarter: "Q3'26", metricA: 585.6, metricB: 8.07 },
    ],
    quarterCommentary: [
      { quarter: "Q4 '25", summary: 'Operating income jumped +15.8% (+142 bps margin to 8.75%) despite -1.6% loads on structural cost removals, improved drayage efficiency, and Transcon bid discipline.' },
      { quarter: "Q1 '26", summary: 'Highest Q1 volume in company history (+2.9% YoY, including a >46,000-load week in March). OI surged +21.3% despite -2% ex-fuel rev/load.' },
      { quarter: "Q2 '26", summary: 'Breakout quarter: +10.1% loads (first double-digit growth in >10 years) and +57.7% OI ($150.9M, 8.60% margin) as highway-to-rail conversions accelerated and enterprise cost-out exceeded $135M.' },
      { quarter: "Q3 '26", summary: 'All-time volume record (585.6k loads; East +18%). OI grew +18.0% YoY to $147.5M, though margin dipped -15 bps YoY (-53 bps QoQ) on diesel swings, driver onboarding, and medical/casualty claims.' },
    ],
  },
  DCS: {
    code: 'DCS',
    title: 'Dedicated Contract Services (DCS) — Record Sales vs. Q3 Startup/Cost Drag',
    shareBadge: '26.8% of TTM Rev | 38.5% of TTM EBIT',
    headlineTrend:
      'Commercial sales surged to 425 trucks sold in Q3 (970 YTD toward 1,000–1,200 goal) with ~96% retention and +3% ex-fuel truck productivity, but Q3 OI fell -21.7% YoY on fleet startup drag, driver recruiting, and medical/casualty claims.',
    drivers: [
      { metric: 'Avg. Revenue-Producing Trucks', q4_2025: '12,605', q1_2026: '12,640', q2_2026: '12,658', q3_2026: '12,791', q3Direction: 'up', q3DeltaLabel: '+0.6% YoY (+133 QoQ)' },
      { metric: 'Ending Trucks (Period End)', q4_2025: '12,639', q1_2026: '12,605', q2_2026: '12,744', q3_2026: '12,864', q3Direction: 'up', q3DeltaLabel: '+162 YoY (+120 QoQ)' },
      { metric: 'New Truck Sales (Deals Sold)', q4_2025: '~385', q1_2026: '~295', q2_2026: '~250', q3_2026: '~425', q3Direction: 'up', q3DeltaLabel: '970 YTD (Strong)' },
      { metric: 'Rev / Truck / Week (Total)', q4_2025: '$5,259', q1_2026: '$5,238', q2_2026: '$5,635', q3_2026: '$5,732', q3Direction: 'up', q3DeltaLabel: '+10.0% YoY' },
      { metric: 'Rev / Truck / Week Ex-Fuel YoY %', q4_2025: '+1%', q1_2026: '+1%', q2_2026: '+2%', q3_2026: '+3%', q3Direction: 'up', q3DeltaLabel: '+3% YoY' },
      { metric: 'Customer Retention Rate', q4_2025: '~94%', q1_2026: '~96%', q2_2026: '~96%', q3_2026: '~96%', q3Direction: 'up', q3DeltaLabel: '+200 bps vs Q4\'25' },
    ],
    chartTitle: 'DCS Rev / Truck / Week ($) & Operating Margin (%)',
    chartLabelA: 'Rev/Truck/Wk ($)',
    chartLabelB: 'Op Margin (%)',
    chartUnitA: '$',
    chartUnitB: '%',
    chartData: [
      { quarter: "Q4'25", metricA: 5259, metricB: 11.67 },
      { quarter: "Q1'26", metricA: 5238, metricB: 10.39 },
      { quarter: "Q2'26", metricA: 5635, metricB: 11.13 },
      { quarter: "Q3'26", metricA: 5732, metricB: 8.51 },
    ],
    quarterCommentary: [
      { quarter: "Q4 '25", summary: 'OI rose +9.0% to $98.4M (11.67% margin) via index-based escalators (+1% ex-fuel productivity), lower insurance claims, and reduced equipment idling.' },
      { quarter: "Q1 '26", summary: 'Retention climbed to ~96%; OI grew +8.8% to $87.4M (10.39% margin) despite flat truck count as cost controls offset winter disruption.' },
      { quarter: "Q2 '26", summary: 'Fleet inflected sequentially (+139 trucks QoQ) as private-fleet conversion pipeline hit record highs; OI +9.4% to $102.5M despite ~100 bps fuel pass-through margin math drag.' },
      { quarter: "Q3 '26", summary: 'Commercial inflection (425 trucks sold) created heavy upfront onboarding/startup drag (~6-month maturity lag), compounded by >100 bps fuel drag and Q3 medical/casualty claims (-356 bps YoY margin).' },
    ],
  },
  ICS: {
    code: 'ICS',
    title: 'Integrated Capacity Solutions (ICS) — Rapid Volume & Profit Turnaround',
    shareBadge: '10.9% of TTM Rev | 0.3% of TTM EBIT',
    headlineTrend:
      'Explosive top-line acceleration (+57.2% YoY in Q3) swung ICS from a $(4.7)M Q1 operating loss to +$9.6M Q3 profit (2.21% margin) as spot repricing caught up to tighter carrier capacity.',
    drivers: [
      { metric: 'Total Loads', q4_2025: '147,759', q1_2026: '151,819', q2_2026: '156,856', q3_2026: '164,462', q3Direction: 'up', q3DeltaLabel: '+21.5% YoY' },
      { metric: 'Total Revenue per Load', q4_2025: '~$2,061', q1_2026: '$2,126', q2_2026: '$2,477', q3_2026: '$2,638', q3Direction: 'up', q3DeltaLabel: '+29% YoY (+27% ex-fuel)' },
      { metric: 'Gross Profit Margin %', q4_2025: '12.4%', q1_2026: '12.0%', q2_2026: '12.5%', q3_2026: '14.3%', q3Direction: 'up', q3DeltaLabel: '+180 bps QoQ (-70 bps YoY)' },
      { metric: 'Contractual Mix (Vol / Rev)', q4_2025: '65% / 66%', q1_2026: '67% / 66%', q2_2026: '65% / 63%', q3_2026: '63% / 58%', q3Direction: 'info', q3DeltaLabel: 'Higher spot share' },
      { metric: 'Truckload vs. LTL Mix', q4_2025: 'Not disclosed', q1_2026: 'Not disclosed', q2_2026: 'Not disclosed', q3_2026: 'Not disclosed', q3Direction: 'info', q3DeltaLabel: 'Unreported in 10-Q' },
      { metric: 'Marketplace for 360 Rev', q4_2025: '$83.4M', q1_2026: 'Discontinued', q2_2026: 'Discontinued', q3_2026: 'Discontinued', q3Direction: 'info', q3DeltaLabel: 'Retired in Q1\'26' },
    ],
    chartTitle: 'ICS Revenue ($M) & Gross Margin (%)',
    chartLabelA: 'Revenue ($M)',
    chartLabelB: 'Gross Margin (%)',
    chartUnitA: '$M',
    chartUnitB: '%',
    chartData: [
      { quarter: "Q4'25", metricA: 304.6, metricB: 12.4 },
      { quarter: "Q1'26", metricA: 322.7, metricB: 12.0 },
      { quarter: "Q2'26", metricA: 388.0, metricB: 12.5 },
      { quarter: "Q3'26", metricA: 433.8, metricB: 14.3 },
    ],
    quarterCommentary: [
      { quarter: "Q4 '25", summary: 'Loss narrowed to $(3.3)M from $(21.8)M (Q4\'24 had $16.0M impairment) on lower personnel costs and +15% carrier base, though gross margin fell to 12.4%.' },
      { quarter: "Q1 '26", summary: 'Volumes inflected +10.2% YoY, yet rising third-party spot carrier rates compressed gross margin to a 12.0% trough ($(4.7)M operating loss).' },
      { quarter: "Q2 '26", summary: 'Inflected to +$1.7M operating profit on +49.2% revenue growth and deliberate transactional repricing.' },
      { quarter: "Q3 '26", summary: 'Breakout turnaround: +57.2% revenue ($433.8M), +21.5% loads, gross margin up +180 bps QoQ to 14.3%, and OI jumping to +$9.6M.' },
    ],
    disclosureNote:
      'J.B. Hunt does not itemize Truckload vs. LTL percentage splits inside ICS filings, and discontinued reporting the standalone Marketplace for J.B. Hunt 360 dollar figure starting Q1 2026.',
  },
  JBT: {
    code: 'JBT',
    title: 'Truckload (JBT / 360box®) — Aggressive Q3 Repricing Restoration',
    shareBadge: '6.8% of TTM Rev | 1.7% of TTM EBIT',
    headlineTrend:
      'After Q2 carrier rate inflation briefly pushed JBT to a $(1.3)M loss, management pushed ex-fuel revenue per load up +29% YoY in Q3 (moderating load growth to +4%) to restore +$7.0M operating profit.',
    drivers: [
      { metric: 'Total Loads', q4_2025: '118,025', q1_2026: '113,421', q2_2026: '118,714', q3_2026: '119,450', q3Direction: 'up', q3DeltaLabel: '+3.6% YoY' },
      { metric: 'Revenue per Load (Total)', q4_2025: '$1,697', q1_2026: '$1,811', q2_2026: '$2,019', q3_2026: '$2,183', q3Direction: 'up', q3DeltaLabel: '+32.6% YoY' },
      { metric: 'Revenue per Load Ex-Fuel YoY %', q4_2025: '-4%', q1_2026: '+3%', q2_2026: '+13%', q3_2026: '+29%', q3Direction: 'up', q3DeltaLabel: '+29% YoY' },
      { metric: 'Average Length of Haul (mi)', q4_2025: '576', q1_2026: '595', q2_2026: '584', q3_2026: '563', q3Direction: 'down', q3DeltaLabel: '-2.3% YoY' },
      { metric: 'Trailer Turns (Utilization) YoY %', q4_2025: '+12%', q1_2026: '+15%', q2_2026: '+13%', q3_2026: '+3%', q3Direction: 'up', q3DeltaLabel: '+3% YoY' },
      { metric: 'Ending Trailers (incl. 360box)', q4_2025: '12,658', q1_2026: '12,418', q2_2026: 'Not confirmed (~+45 avg)', q3_2026: '12,639', q3Direction: 'down', q3DeltaLabel: '-0.3% YoY' },
    ],
    chartTitle: 'JBT Revenue per Load ($) & Operating Income ($M)',
    chartLabelA: 'Rev/Load ($)',
    chartLabelB: 'Op Income ($M)',
    chartUnitA: '$',
    chartUnitB: '$M',
    chartData: [
      { quarter: "Q4'25", metricA: 1697, metricB: 8.4 },
      { quarter: "Q1'26", metricA: 1811, metricB: 2.7 },
      { quarter: "Q2'26", metricA: 2019, metricB: -1.3 },
      { quarter: "Q3'26", metricA: 2183, metricB: 7.0 },
    ],
    quarterCommentary: [
      { quarter: "Q4 '25", summary: 'Rapid +15% load growth and +12% 360box trailer turns offset -4% ex-fuel rev/load; OI held near flat (-2.3%) at $8.4M.' },
      { quarter: "Q1 '26", summary: '+19% load growth and +15% trailer utilization drove +35% OI ($2.7M), though gross profit felt early purchased-transportation pressure.' },
      { quarter: "Q2 '26", summary: 'Asset-light carrier cost squeeze: despite +14% loads and +35.6% revenue, purchased-transportation spikes swung JBT to $(1.3)M operating loss.' },
      { quarter: "Q3 '26", summary: 'Sharp pricing pivot (+29% YoY ex-fuel rev/load; +37.4% revenue) while moderating volume to +3.6% restored profitability (+$7.0M OI, 2.68% margin).' },
    ],
    disclosureNote:
      'Exact Q2 2026 period-end JBT trailer count was not published in indexed releases; management disclosed average effective trailers grew ~45 units (<1% YoY).',
  },
  FMS: {
    code: 'FMS',
    title: 'Final Mile Services (FMS) — Big & Bulky Demand Headwinds & Account Pruning',
    shareBadge: '5.9% of TTM Rev | 2.3% of TTM EBIT',
    headlineTrend:
      'Deliberate pruning of unprofitable appliance/legacy contracts lifted revenue per stop (~$228–$234 vs $219 in Q4\'25), but sluggish big-and-bulky housing goods and Q3 claims compressed Q3 OI to $1.6M.',
    drivers: [
      { metric: 'Total Stops', q4_2025: '941,115', q1_2026: '804,736', q2_2026: '861,905', q3_2026: '876,409', q3Direction: 'down', q3DeltaLabel: '-9.8% YoY' },
      { metric: 'Implied Revenue per Stop', q4_2025: '$218.68', q1_2026: '$233.62', q2_2026: '$229.72', q3_2026: '$228.32', q3Direction: 'up', q3DeltaLabel: '+7.6% YoY' },
      { metric: 'Average Trucks During Period', q4_2025: '1,319', q1_2026: '1,229', q2_2026: '1,199', q3_2026: '1,173', q3Direction: 'down', q3DeltaLabel: '-9.5% YoY' },
      { metric: 'Asset-Based vs. Asset-Light Split', q4_2025: 'Not disclosed', q1_2026: 'Not disclosed', q2_2026: 'Not disclosed', q3_2026: 'Not disclosed', q3Direction: 'info', q3DeltaLabel: 'Unreported in 10-Q' },
    ],
    chartTitle: 'FMS Stops (k) & Operating Margin (%)',
    chartLabelA: 'Stops (k)',
    chartLabelB: 'Op Margin (%)',
    chartUnitA: 'k',
    chartUnitB: '%',
    chartData: [
      { quarter: "Q4'25", metricA: 941.1, metricB: 3.64 },
      { quarter: "Q1'26", metricA: 804.7, metricB: 3.83 },
      { quarter: "Q2'26", metricA: 861.9, metricB: 2.83 },
      { quarter: "Q3'26", metricA: 876.4, metricB: 0.80 },
    ],
    quarterCommentary: [
      { quarter: "Q4 '25", summary: 'Soft consumer big-and-bulky demand (furniture/appliances) and higher equipment costs pulled revenue down -9.9% and OI down -43.2% ($7.5M).' },
      { quarter: "Q1 '26", summary: 'Revenue-quality pruning of legacy contracts cut stops -12.6%, but lower insurance claims and personnel cost control lifted OI +53.2% YoY to $7.2M.' },
      { quarter: "Q2 '26", summary: 'Demand stabilized in furniture, appliances, and exercise gear alongside off-price retail fulfillment, while contract exits trimmed stops -13.7%.' },
      { quarter: "Q3 '26", summary: 'Top-line contraction slowed to -2.9% YoY, but higher injury/insurance claims, group medical, and driver costs drove OI down -76.8% to $1.6M (0.80% margin).' },
    ],
    disclosureNote:
      'Revenue per Stop is derived from Segment Revenue / Total Stops. JBHT does not publicly itemize asset-based vs. asset-light revenue splits or FMS-specific claim dollars.',
  },
};

export const Q3_COST_SHOCK_CALLOUT = {
  title: 'Q3 2026 >$50M Sequential Cost Shock Breakdown',
  subtitle: 'Explains why Q3 Consolidated Revenue (+20.4% YoY) yielded only +1.8% Operating Income growth (-123 bps margin)',
  items: [
    { label: 'Driver Recruiting & Onboarding', impact: '~$25M incremental vs. spring', detail: 'COVID-peak driver hiring pace to support Q3/peak volume & 425 new DCS trucks sold' },
    { label: 'Group Medical Claims Spike', impact: '+>$16M sequential increase', detail: 'Enterprise-wide jump in healthcare utilization hitting JBI, DCS, and FMS margins' },
    { label: 'Wholesale Diesel & Fuel Lag', impact: '$10M+ sequential headwind', detail: 'Wholesale diesel spiked faster than retail DOE index (~100 bps overall / >100 bps DCS margin drag)' },
    { label: 'Casualty / Insurance & DCS Startups', impact: 'Elevated YoY', detail: 'Higher casualty/cargo claims plus ~6-month profit lag on newly launched DCS fleets' },
  ],
};
