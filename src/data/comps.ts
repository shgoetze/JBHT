export interface CompCompany {
  ticker: 'JBHT' | 'HUBG' | 'SNDR' | 'WERN' | 'R' | 'KNX';
  name: string;
  roleTag: string;
  unitFocus: 'Benchmark' | 'Intermodal' | 'Dedicated' | 'Dual (JBI + DCS)' | 'Multimodal';
  priceDec7: number;
  marketCapB: number;
  finDebtM: number;
  opLeaseM: number;
  totalDebtLeaseM: number;
  cashM: number;
  netDebtFinB: number;
  netDebtLeaseB: number;
  evFinB: number;
  evLeaseB: number;
  ltmRevenueB: number;
  ltmOpMarginPct: number;
  ltmEbitdaM: number;
  ntmEbitdaM: number;
  fy27EbitdaM: number;
  fy26Eps: number;
  fy27Eps: number;
  rollingNtmEps: number;
  peRollingNtm: number;
  peFy27E: number;
  evEbitdaLtmLease: number;
  evEbitdaLtmFin: number;
  evEbitdaRollingNtmLease: number;
  evEbitdaRollingNtmFin: number;
  evEbitdaFy27Lease: number;
  evEbitdaFy27Fin: number;
  netDebtLtmEbitdaFin: number;
  netDebtLtmEbitdaLease: number;
  netDebtFy27EbitdaLease: number;
  intermodalRevPct: number;
  intermodalRevLabel: string;
  dedicatedRevPct: number;
  dedicatedRevLabel: string;
  catalystOrCaveat: string;
}

export const COMPS_UNIVERSE: CompCompany[] = [
  {
    ticker: 'JBHT',
    name: 'J.B. Hunt Transport Services',
    roleTag: 'Benchmark Company',
    unitFocus: 'Benchmark',
    priceDec7: 231.23,
    marketCapB: 21.55,
    finDebtM: 1123.8,
    opLeaseM: 321.9,
    totalDebtLeaseM: 1445.7,
    cashM: 3.8,
    netDebtFinB: 1.12,
    netDebtLeaseB: 1.44,
    evFinB: 22.67,
    evLeaseB: 23.00,
    ltmRevenueB: 13.33,
    ltmOpMarginPct: 7.20,
    ltmEbitdaM: 1680,
    ntmEbitdaM: 1970,
    fy27EbitdaM: 2100,
    fy26Eps: 7.25,
    fy27Eps: 9.85,
    rollingNtmEps: 8.94,
    peRollingNtm: 25.9,
    peFy27E: 23.5,
    evEbitdaLtmLease: 13.7,
    evEbitdaLtmFin: 13.5,
    evEbitdaRollingNtmLease: 11.7,
    evEbitdaRollingNtmFin: 11.5,
    evEbitdaFy27Lease: 11.0,
    evEbitdaFy27Fin: 10.8,
    netDebtLtmEbitdaFin: 0.67,
    netDebtLtmEbitdaLease: 0.86,
    netDebtFy27EbitdaLease: 0.69,
    intermodalRevPct: 49.7,
    intermodalRevLabel: '49.7% (57.1% TTM EBIT)',
    dedicatedRevPct: 26.8,
    dedicatedRevLabel: '26.8% (38.5% TTM EBIT)',
    catalystOrCaveat: '#1 US Intermodal & #1 US Dedicated; 75.8% Q3 rev / 92.8% Q3 EBIT from JBI + DCS',
  },
  {
    ticker: 'HUBG',
    name: 'Hub Group, Inc.',
    roleTag: 'Top Intermodal Comp #1',
    unitFocus: 'Intermodal',
    priceDec7: 21.57,
    marketCapB: 1.31,
    finDebtM: 256.0,
    opLeaseM: 242.8,
    totalDebtLeaseM: 498.8,
    cashM: 119.7,
    netDebtFinB: 0.14,
    netDebtLeaseB: 0.38,
    evFinB: 1.45,
    evLeaseB: 1.69,
    ltmRevenueB: 3.73,
    ltmOpMarginPct: 3.89,
    ltmEbitdaM: 333,
    ntmEbitdaM: 315,
    fy27EbitdaM: 315,
    fy26Eps: 1.81,
    fy27Eps: 2.16,
    rollingNtmEps: 1.95,
    peRollingNtm: 11.1,
    peFy27E: 10.0,
    evEbitdaLtmLease: 5.1,
    evEbitdaLtmFin: 4.4,
    evEbitdaRollingNtmLease: 5.4,
    evEbitdaRollingNtmFin: 4.6,
    evEbitdaFy27Lease: 5.4,
    evEbitdaFy27Fin: 4.6,
    netDebtLtmEbitdaFin: 0.41,
    netDebtLtmEbitdaLease: 1.14,
    netDebtFy27EbitdaLease: 1.20,
    intermodalRevPct: 56.0,
    intermodalRevLabel: '~55%–57% (ITS 60%)',
    dedicatedRevPct: 4.0,
    dedicatedRevLabel: '~3%–5% (inside ITS)',
    catalystOrCaveat: '2026 accounting restatement (~$77M AP/purchased transp.) drives deep valuation discount (Finviz NTM P/E 13.7x)',
  },
  {
    ticker: 'SNDR',
    name: 'Schneider National, Inc.',
    roleTag: 'Top Intermodal Comp #2 & Dual Dedicated',
    unitFocus: 'Dual (JBI + DCS)',
    priceDec7: 28.31,
    marketCapB: 4.96,
    finDebtM: 393.2,
    opLeaseM: 0.0,
    totalDebtLeaseM: 393.2,
    cashM: 360.0,
    netDebtFinB: 0.03,
    netDebtLeaseB: 0.03,
    evFinB: 5.00,
    evLeaseB: 5.00,
    ltmRevenueB: 5.95,
    ltmOpMarginPct: 3.42,
    ltmEbitdaM: 615,
    ntmEbitdaM: 712,
    fy27EbitdaM: 867,
    fy26Eps: 1.05,
    fy27Eps: 1.66,
    rollingNtmEps: 1.49,
    peRollingNtm: 19.0,
    peFy27E: 17.1,
    evEbitdaLtmLease: 8.1,
    evEbitdaLtmFin: 8.1,
    evEbitdaRollingNtmLease: 7.0,
    evEbitdaRollingNtmFin: 7.0,
    evEbitdaFy27Lease: 5.8,
    evEbitdaFy27Fin: 5.8,
    netDebtLtmEbitdaFin: 0.05,
    netDebtLtmEbitdaLease: 0.05,
    netDebtFy27EbitdaLease: 0.04,
    intermodalRevPct: 21.4,
    intermodalRevLabel: '21.4% (36.4% EBIT)',
    dedicatedRevPct: 31.8,
    dedicatedRevLabel: '31.8% (71% TL fleet)',
    catalystOrCaveat: '#3 asset-based IMC + major Dedicated carrier (Cowan Systems); Norfolk Southern Eastern rail deal starts Jan 1, 2027',
  },
  {
    ticker: 'WERN',
    name: 'Werner Enterprises, Inc.',
    roleTag: 'Top Dedicated Comp #1',
    unitFocus: 'Dedicated',
    priceDec7: 26.91,
    marketCapB: 1.61,
    finDebtM: 847.4,
    opLeaseM: 147.4,
    totalDebtLeaseM: 994.8,
    cashM: 39.2,
    netDebtFinB: 0.81,
    netDebtLeaseB: 0.96,
    evFinB: 2.42,
    evLeaseB: 2.57,
    ltmRevenueB: 3.43,
    ltmOpMarginPct: 0.40,
    ltmEbitdaM: 357,
    ntmEbitdaM: 430,
    fy27EbitdaM: 512,
    fy26Eps: 0.65,
    fy27Eps: 1.85,
    rollingNtmEps: 1.38,
    peRollingNtm: 19.5,
    peFy27E: 14.5,
    evEbitdaLtmLease: 7.2,
    evEbitdaLtmFin: 6.8,
    evEbitdaRollingNtmLease: 6.0,
    evEbitdaRollingNtmFin: 5.6,
    evEbitdaFy27Lease: 5.0,
    evEbitdaFy27Fin: 4.7,
    netDebtLtmEbitdaFin: 2.26,
    netDebtLtmEbitdaLease: 2.68,
    netDebtFy27EbitdaLease: 1.87,
    intermodalRevPct: 3.0,
    intermodalRevLabel: '<5% (Brokered)',
    dedicatedRevPct: 57.5,
    dedicatedRevLabel: '~57.5% (81% TTS fleet)',
    catalystOrCaveat: 'Transformed by FirstFleet acquisition (Jan 27, 2026); pro forma covenant Net Debt/EBITDA is 1.9x (Q3 Adj Op Margin 2.2%)',
  },
  {
    ticker: 'R',
    name: 'Ryder System, Inc.',
    roleTag: 'Top Dedicated Comp #2 (Scale)',
    unitFocus: 'Dedicated',
    priceDec7: 295.84,
    marketCapB: 11.31,
    finDebtM: 7210.0,
    opLeaseM: 974.0,
    totalDebtLeaseM: 8184.0,
    cashM: 198.0,
    netDebtFinB: 7.01,
    netDebtLeaseB: 7.99,
    evFinB: 18.32,
    evLeaseB: 19.29,
    ltmRevenueB: 13.10,
    ltmOpMarginPct: 8.00,
    ltmEbitdaM: 2872,
    ntmEbitdaM: 3040,
    fy27EbitdaM: 3095,
    fy26Eps: 15.00,
    fy27Eps: 18.23,
    rollingNtmEps: 17.42,
    peRollingNtm: 17.0,
    peFy27E: 16.2,
    evEbitdaLtmLease: 6.7,
    evEbitdaLtmFin: 6.4,
    evEbitdaRollingNtmLease: 6.3,
    evEbitdaRollingNtmFin: 6.0,
    evEbitdaFy27Lease: 6.2,
    evEbitdaFy27Fin: 5.9,
    netDebtLtmEbitdaFin: 2.44,
    netDebtLtmEbitdaLease: 2.78,
    netDebtFy27EbitdaLease: 2.58,
    intermodalRevPct: 0.0,
    intermodalRevLabel: '0%',
    dedicatedRevPct: 17.7,
    dedicatedRevLabel: '17.7% (~$2.4B DTS)',
    catalystOrCaveat: '#2 US Dedicated fleet (post-Cardinal Logistics), but 47% FMS truck leasing anchors consolidated EV/EBITDA & 2.4x–2.8x leverage',
  },
  {
    ticker: 'KNX',
    name: 'Knight-Swift Transportation',
    roleTag: 'Mega-Cap Multimodal Peer',
    unitFocus: 'Multimodal',
    priceDec7: 61.61,
    marketCapB: 10.03,
    finDebtM: 2322.9,
    opLeaseM: 283.6,
    totalDebtLeaseM: 2606.6,
    cashM: 254.2,
    netDebtFinB: 2.07,
    netDebtLeaseB: 2.35,
    evFinB: 12.10,
    evLeaseB: 12.38,
    ltmRevenueB: 8.00,
    ltmOpMarginPct: 4.21,
    ltmEbitdaM: 1130,
    ntmEbitdaM: 1350,
    fy27EbitdaM: 1500,
    fy26Eps: 2.39,
    fy27Eps: 4.07,
    rollingNtmEps: 3.65,
    peRollingNtm: 16.9,
    peFy27E: 15.1,
    evEbitdaLtmLease: 11.0,
    evEbitdaLtmFin: 10.7,
    evEbitdaRollingNtmLease: 9.2,
    evEbitdaRollingNtmFin: 9.0,
    evEbitdaFy27Lease: 8.3,
    evEbitdaFy27Fin: 8.1,
    netDebtLtmEbitdaFin: 1.83,
    netDebtLtmEbitdaLease: 2.08,
    netDebtFy27EbitdaLease: 1.57,
    intermodalRevPct: 5.6,
    intermodalRevLabel: '5.6% (97.8% Adj OR)',
    dedicatedRevPct: 19.0,
    dedicatedRevLabel: '~18%–20% (~29% TL fleet)',
    catalystOrCaveat: '~65% irregular-route OTR Truckload + LTL creates higher cyclical earnings beta than JBHT\'s contracted JBI/DCS model',
  },
];

export const UNIT_COMP_SELECTIONS = {
  intermodal: {
    unitName: 'Intermodal (JBI)',
    unitShareNote: '49.8% of TTM Revenue | 57.1% of TTM Operating Income',
    topTwo: [
      {
        ticker: 'HUBG',
        name: 'Hub Group, Inc.',
        rank: '#1 Pure-Play IMC Comp',
        exposure: '~55%–57% Intermodal (ITS segment 60%)',
        rationale:
          'Closest pure-play US Intermodal Marketing Company (#2 US IMC; acquired Marten Intermodal in 2025). Trades at a steep discount (11.1x Rolling NTM P/E, 5.4x EV/EBITDA) due to its 2026 ~$77M accounting restatement.',
      },
      {
        ticker: 'SNDR',
        name: 'Schneider National, Inc.',
        rank: '#2 Clean Asset-Based Intermodal Comp',
        exposure: '21.4% Ex-Fuel Revenue (36.4% of EBIT)',
        rationale:
          '#3 asset-based US Intermodal carrier operating its own container fleet; clean balance sheet (0.05x Net Debt/EBITDA) and entering a new Norfolk Southern Eastern rail partnership on Jan 1, 2027.',
      },
    ],
  },
  dedicated: {
    unitName: 'Dedicated Contract Services (DCS)',
    unitShareNote: '26.8% of TTM Revenue | 38.5% of TTM Operating Income',
    topTwo: [
      {
        ticker: 'WERN',
        name: 'Werner Enterprises, Inc.',
        rank: '#1 Pure-Play Dedicated Trucking Comp',
        exposure: '~57.5% Total Rev (76.6% TTS ex-fuel / 81% fleet)',
        rationale:
          'Closest public pure-play dedicated truckload benchmark following its Jan 27, 2026 FirstFleet acquisition (7,090 dedicated trucks). Trades at 14.5x FY27E P/E and 5.0x FY27E EV/EBITDA with 1.9x pro forma covenant leverage.',
      },
      {
        ticker: 'R',
        name: 'Ryder System, Inc.',
        rank: '#2 Scale Dedicated Comp (Secondary: SNDR)',
        exposure: '17.7% Total Rev (~$2.4B Dedicated DTS)',
        rationale:
          '#2 US Dedicated fleet provider by revenue (expanded via Cardinal Logistics), matching JBHT\'s enterprise private-fleet conversion model. Note: R\'s consolidated 6.3x EV/EBITDA is anchored by its 47% Fleet Management leasing business; SNDR (31.8% Dedicated) is the cleanest asset-heavy trucking alternative.',
      },
    ],
  },
  otherUnitsNote:
    'JBHT\'s remaining three units — ICS Brokerage (0.3% TTM EBIT), JBT Truckload (1.7% TTM EBIT), and Final Mile Services (2.3% TTM EBIT) — represent just 4.3% of consolidated TTM operating income combined, so JBI and DCS (95.7% of EBIT) appropriately drive peer selection.',
};

export const EXCLUDED_PEERS = [
  { ticker: 'MRTN', name: 'Marten Transport', reason: '0% Intermodal (divested division to Hub Group Sep 30, 2025); niche small-cap reefer fleet.' },
  { ticker: 'CHRW', name: 'C.H. Robinson', reason: 'Asset-light 3PL / brokerage & forwarding (~2–4% Intermodal, 0% Dedicated fleets); pending RXO buyout.' },
  { ticker: 'RXO', name: 'RXO, Inc.', reason: '~75–80%+ asset-light truck brokerage; 0% asset-based Dedicated; pending acquisition by CHRW.' },
  { ticker: 'ARCB', name: 'ArcBest Corp.', reason: '~60–65% unionized LTL (ABF Freight) + managed brokerage; no standalone Intermodal/Dedicated fleet.' },
  { ticker: 'LSTR', name: 'Landstar System', reason: '>90% asset-light agent / independent owner-operator (BCO) model; <5% Intermodal, 0% Dedicated.' },
  { ticker: 'HTLD', name: 'Heartland Express', reason: '0% Intermodal; predominantly irregular-route regional dry-van OTR truckload carrier.' },
];
