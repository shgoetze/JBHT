export interface InvestorConference {
  id: string;
  date: string;
  quarter: "Q4 '26" | "Q3 '26" | "Q2 '26" | "Q1 '26";
  conferenceName: string;
  hostBank: string;
  analyst: string;
  location: string;
  executives: string[];
  disclosureChannel: string;
  impactLevel: 'Market-Moving' | 'High' | 'Baseline';
  headline: string;
  revelations: string[];
  reiterations: string[];
  marketTakeaway: string;
}

export const CONFERENCES_2026: InvestorConference[] = [
  {
    id: 'goldman-dec-2026',
    date: 'Dec 2, 2026',
    quarter: "Q4 '26",
    conferenceName: 'Goldman Sachs Industrials & Materials Conference',
    hostBank: 'Goldman Sachs',
    analyst: 'Jordan Alliger',
    location: 'New York, NY',
    executives: ['Brad Delco (CFO & EVP Finance)', 'Andrew Hall (Sr. Dir. Finance)'],
    disclosureChannel: 'Public Webcast (Advance IR Notice)',
    impactLevel: 'High',
    headline: '$135M+ structural cost-out achieved; ~30% JBI vs. TL price discount positions 2027 margin repair',
    revelations: [
      'Confirmed JBHT achieved $135M+ in annualized structural cost reductions, surpassing its initial $100M 2025 target.',
      'Quantified current Intermodal price discount vs. Truckload at ~30% (double the historical 10%–15% spread), creating wide 2027 pricing runway.',
      'Disclosed fuel volatility caused ~100 bps margin drag overall (>100 bps in DCS incl. fuel taxes), though early signs of cost calming emerged.',
      'Highlighted JBT returning to profitability and ICS volume rising +21% alongside 425 DCS trucks sold, contrasted against persistent FMS housing weakness.',
    ],
    reiterations: [
      'Strategic pivot from defensive cost-cutting to 2027 pricing-led margin repair.',
      'Strong Eastern intermodal highway-to-rail conversion momentum.',
      'J.B. Hunt 360 technology leverage and disciplined capital allocation.',
    ],
    marketTakeaway:
      'Goldman maintained Neutral ($252 PT); JBHT shares traded steadily around $231–$238 in early December on valuation-floor confidence.',
  },
  {
    id: 'stephens-nov-2026',
    date: 'Nov 17, 2026',
    quarter: "Q4 '26",
    conferenceName: '2026 Stephens Annual Investment Conference',
    hostBank: 'Stephens Inc.',
    analyst: 'Bascome Majors',
    location: 'Nashville, TN',
    executives: [
      'Spencer Frazier (EVP Sales & Marketing)',
      'Brad Delco (CFO & EVP Finance)',
      'Andrew Hall (Sr. Dir. Finance)',
    ],
    disclosureChannel: 'Public Webcast (Advance IR Notice)',
    impactLevel: 'High',
    headline: 'BNSF flooding cut ~7,500 JBI loads (~1% headwind); COVID-pace driver hiring with 30% leaner recruiting staff',
    revelations: [
      'Quantified storm/flooding outage on BNSF transcontinental lines at ~7,500 lost intermodal loads (~1% quarterly headwind) — framed as temporary, not structural.',
      'Revealed JBHT hired drivers at peak COVID-19 pace using a ~30% smaller internal recruiting team thanks to automation/tech investments.',
      'Specified mid-single to low-double-digit inflation in insurance, group medical, and driver wages plus ~100 bps fuel margin drag, while noting costs were beginning to ease.',
    ],
    reiterations: [
      '"Built to Win at Scale" mode-neutral shipper pitch across JBI, DCS, ICS, JBT, and FMS.',
      'Pricing recovery in the 2027 bid cycle is mandatory to offset multi-year cost inflation.',
      'Formal STB opposition to the proposed Union Pacific–Norfolk Southern transcontinental rail merger.',
    ],
    marketTakeaway:
      'Stephens reiterated Overweight; quantification of BNSF outage (~1%) and easing cost trends reassured investors after September\'s Laguna shock.',
  },
  {
    id: 'baird-nov-2026',
    date: 'Nov 10, 2026',
    quarter: "Q4 '26",
    conferenceName: 'Baird 2026 Global Industrial Conference',
    hostBank: 'Robert W. Baird',
    analyst: 'Daniel Moore',
    location: 'Chicago, IL',
    executives: [
      'Darren Field (EVP & Pres. Intermodal)',
      'Brad Delco (CFO & EVP Finance)',
      'Andrew Hall (Sr. Dir. Finance)',
    ],
    disclosureChannel: 'Public Webcast (Advance IR Notice)',
    impactLevel: 'High',
    headline: 'Formal pivot from cost-cutting to 2027 margin repair; clarified East (+18%) vs. Transcon (+1%) split; ~$700M CapEx',
    revelations: [
      'Explicitly declared the heavy cost-reduction phase complete ($135M+ annualized removed) and shifted focus to pricing > inflation in 2027.',
      'Clarified Q3\'s "Eastern Network" (+18%) includes Texas-to-Chicago, Denver-to-Chicago, and non-West Coast Mexico — not solely NS/CSX — so +1% Transcon does NOT imply BNSF share loss.',
      'Guided full-year 2026 CapEx around ~$700M for core infrastructure and DCS fleet growth.',
      'Disclosed 4th straight year of improvement in DOT-preventable accidents/million miles, directly tied to employee bonus comp.',
    ],
    reiterations: [
      'PTC Framework (People, Technology, Capacity) for generalist industrial investors.',
      'Market tightening remains supply-driven (regulatory exits), not a macro demand boom.',
    ],
    marketTakeaway:
      'Constructively received as an offensive pivot toward 2027 margin restoration; elevated November call option volume followed.',
  },
  {
    id: 'ms-laguna-sep-2026',
    date: 'Sep 15, 2026',
    quarter: "Q3 '26",
    conferenceName: 'Morgan Stanley 14th Annual Laguna Conference',
    hostBank: 'Morgan Stanley',
    analyst: 'Ravi Shanker',
    location: 'Dana Point, CA (5:20 p.m. CDT)',
    executives: [
      'Brad Delco (CFO & EVP Finance)',
      'Darren Field (EVP & Pres. Intermodal)',
      'Andrew Hall (Sr. Dir. Finance)',
    ],
    disclosureChannel: 'After-Hours Webcast Only (NO Form 8-K Filed)',
    impactLevel: 'Market-Moving',
    headline: 'BOMBSHELL Q3 EPS Warning (-5% to -10% sequential); ~$25M driver cost surge & $10M+ diesel shock; stock fell ~9%–13%',
    revelations: [
      'Rare intra-quarter warning: Guided Q3 2026 EPS down 5%–10% sequentially from Q2\'s $1.91 (implying ~$1.72–$1.81; actual Q3 printed $1.82 at top of range).',
      'Disclosed ~$25M incremental driver recruiting/onboarding/sign-on expenses vs. spring to capture share ahead of peak season.',
      'Flagged $10M+ sequential diesel headwind as wholesale diesel spiked faster than retail DOE surcharges ("most radical and abnormal swings" per CFO).',
      'Highlighted climbing group medical and casualty claims compounding contract repricing lag.',
      'Delivered orally on an advance-noticed (Sep 10) after-hours webcast with ZERO Form 8-K filed in September.',
    ],
    reiterations: [
      'Framed Q3 squeeze as classic early-upcycle timing lag (costs hitting before annual contract repricing), NOT demand deterioration.',
      'Prioritizing pricing discipline over chasing low-margin volume.',
    ],
    marketTakeaway:
      'JBHT plunged ~9%–13% on Sep 16, 2026 (dragging transport peers lower) as Wall Street digested the surprise verbal guidance cut overnight.',
  },
  {
    id: 'db-aug-2026',
    date: 'Aug 11, 2026',
    quarter: "Q3 '26",
    conferenceName: 'Deutsche Bank Chicago Industrials Summit',
    hostBank: 'Deutsche Bank',
    analyst: 'Richa Harnain',
    location: 'Chicago, IL',
    executives: [
      'Brad Delco (CFO & EVP Finance)',
      'Stacey Griffin (SVP Pricing, Intermodal)',
      'Andrew Hall (Sr. Dir. Finance)',
    ],
    disclosureChannel: 'Public Webcast (Advance IR Notice)',
    impactLevel: 'High',
    headline: 'Intermodal pricing lags TL by 2–3 quarters; lane-by-lane repricing strategy; early warning on driver/fuel costs',
    revelations: [
      'Quantified that intermodal contract rate recovery lags truckload spot/contract cycles by 2–3 quarters.',
      'SVP Stacey Griffin detailed selective lane-by-lane customer pricing rather than blanket rate hikes.',
      'Foreshadowed Laguna watch-items: explicitly flagged driver constraints, rising fuel costs, and competitive Transcon lanes.',
    ],
    reiterations: [
      'Consecutive quarters of double-digit Eastern intermodal volume growth (Q2 +16%) aided by Norfolk Southern & BNSF rail reliability.',
    ],
    marketTakeaway:
      'Constructive on intermodal economics and rail execution, while tempering near-term margin expansion expectations due to the 2–3 quarter lag.',
  },
  {
    id: 'wells-fargo-jun-2026',
    date: 'Jun 9, 2026',
    quarter: "Q2 '26",
    conferenceName: 'Wells Fargo 16th Annual Industrials & Materials Conference',
    hostBank: 'Wells Fargo',
    analyst: 'Christian Wetherbee',
    location: 'Chicago, IL',
    executives: [
      'Spencer Frazier (EVP Sales & Marketing)',
      'Bill Dietrich (SVP Ops, Intermodal)',
      'Andrew Hall (Sr. Dir. Finance)',
    ],
    disclosureChannel: 'Public Webcast (Advance IR Notice)',
    impactLevel: 'High',
    headline: 'Cost-out upgraded to ~$130M run-rate; FMCSA exits breaking routing guides; record JBI volumes & 25%–30% East spread',
    revelations: [
      'Raised structural cost-reduction run-rate to ~$130M annualized (ahead of initial $100M goal).',
      'Reported accelerating FMCSA carrier exits, English proficiency enforcement, and legal rulings causing widespread routing guide failures and mid-cycle rebids.',
      'Disclosed JBI was running at peak/record volume levels with a 25%–30% Eastern discount vs. truckload.',
      'Detailed strict ICS carrier vetting (minimum 1-year operating history; zero conditional-rated carriers).',
    ],
    reiterations: [
      'DCS delivering double-digit returns with 800–1,000+ truck annual growth pipeline.',
    ],
    marketTakeaway:
      'Viewed as one of the clearest mid-2026 confirmations that regulatory supply attrition was breaking highway routing guides.',
  },
  {
    id: 'wolfe-may-2026',
    date: 'May 19, 2026',
    quarter: "Q2 '26",
    conferenceName: 'Wolfe Research 19th Annual Global Transportation & Industrials',
    hostBank: 'Wolfe Research',
    analyst: 'Scott Group',
    location: 'New York, NY',
    executives: ['Darren Field (EVP & Pres. Intermodal)', 'Andrew Hall (Sr. Dir. Finance)'],
    disclosureChannel: 'Public Webcast (Advance IR Notice)',
    impactLevel: 'Baseline',
    headline: 'Tempered macro tone: demand "pretty good" & "steady" (no shipper panic); share gains earned via execution',
    revelations: [
      'Poured cold water on macro-boom hype, characterizing demand as "pretty good" and "steady" rather than robust.',
      'Explicitly noted no shipper panic or fear-driven inventory pull-forward ahead of fall peak.',
      'Attributed volume outperformance to 2–3 years of operational execution rather than macro tailwinds.',
    ],
    reiterations: [
      'Eastern highway-to-rail conversion pitch as a hedge against truckload rate volatility.',
    ],
    marketTakeaway:
      'Grounded freight-cycle expectations while reinforcing JBHT\'s idiosyncratic share capture.',
  },
  {
    id: 'bofa-may-2026',
    date: 'May 12, 2026',
    quarter: "Q2 '26",
    conferenceName: 'BofA 33rd Annual Industrials, Transportation & Airlines',
    hostBank: 'Bank of America',
    analyst: 'Ken Hoexter',
    location: 'New York, NY',
    executives: [
      'Brad Hicks (EVP & Pres. DCS)',
      'Josh Phelan (SVP Ops, Truckload)',
      'Andrew Hall (Sr. Dir. Finance)',
    ],
    disclosureChannel: 'Public Webcast (Advance IR Notice)',
    impactLevel: 'High',
    headline: 'Late-Q4 spot rate inflection migrating into contract talks; DCS pipeline near record levels',
    revelations: [
      'Confirmed spot-rate increases building since late Q4 2025 were migrating into 2026 contract negotiations.',
      'Flagged noticeably tighter driver supply from regulatory enforcement.',
      'Disclosed DCS pipeline remained near record highs, with food & beverage end-markets particularly resilient.',
    ],
    reiterations: [
      'Macro demand steady (neither surging nor collapsing); cycle inflection is supply-led.',
    ],
    marketTakeaway:
      'Confirmed early-cycle spot-to-contract transmission alongside strong DCS backlog.',
  },
  {
    id: 'jpm-mar-2026',
    date: 'Mar 17, 2026',
    quarter: "Q1 '26",
    conferenceName: 'J.P. Morgan Industrials Conference',
    hostBank: 'J.P. Morgan',
    analyst: 'Transport Research Team',
    location: 'Washington, D.C.',
    executives: ['Darren Field (EVP & Pres. Intermodal)', 'Brad Delco (CFO & EVP Finance)'],
    disclosureChannel: 'Public Webcast (Advance IR Notice)',
    impactLevel: 'Baseline',
    headline: 'Market remains "fragile"; inventory replenishment + rail conversions supporting volume; $100M cost-out target',
    revelations: [
      'Characterized early-2026 freight conditions as "fragile" despite modest inventory replenishment.',
      'Highlighted drayage cost stickiness alongside improving Class I rail service efficiency.',
    ],
    reiterations: [
      '$100M structural cost-out target and highway-to-rail conversion runway.',
    ],
    marketTakeaway:
      'Consistent cautious Q1 baseline ahead of Q2\'s historic intermodal volume breakout.',
  },
  {
    id: 'raymond-james-mar-2026',
    date: 'Mar 3, 2026',
    quarter: "Q1 '26",
    conferenceName: 'Raymond James 47th Annual Institutional Investors Conference',
    hostBank: 'Raymond James',
    analyst: 'Transport Research Team',
    location: 'Orlando, FL (11:35 a.m. EST)',
    executives: [
      'Shelley Simpson (President & CEO)',
      'Nick Hobbs (COO & Pres. Highway Services/FMS)',
    ],
    disclosureChannel: 'Public Webcast (Advance IR Notice)',
    impactLevel: 'High',
    headline: 'ONLY 2026 conference featuring CEO & COO; CDL mill crackdowns tightening capacity while demand beats low bar',
    revelations: [
      'Only 2026 investor conference featuring CEO Shelley Simpson & COO Nick Hobbs together.',
      'Spotlighted regulatory crackdowns on CDL mills and carrier bankruptcies actively rebalancing capacity.',
      'Noted Q1 customer demand was tracking "slightly better than what we expected" in a fragile macro.',
    ],
    reiterations: [
      'Long-term discipline on margin targets and supply-driven cycle thesis.',
    ],
    marketTakeaway:
      'Anchored the 2026 regulatory supply-exit narrative from the CEO suite.',
  },
  {
    id: 'barclays-feb-2026',
    date: 'Feb 17, 2026',
    quarter: "Q1 '26",
    conferenceName: 'Barclays 43rd Annual Industrial Select Conference',
    hostBank: 'Barclays',
    analyst: 'Industrial Research Team',
    location: 'Miami, FL',
    executives: ['Brad Hicks (EVP & Pres. DCS)', 'Brad Delco (CFO & EVP Finance)'],
    disclosureChannel: 'Public Webcast (Advance IR Notice)',
    impactLevel: 'High',
    headline: 'Record $923M buybacks (~6.5% share count retired); ELD & non-domiciled CDL enforcement tightening supply',
    revelations: [
      'Highlighted record $923M share buybacks (~6.5% of share count retired) and ongoing $1B repurchase framework.',
      'Flagged stricter ELD, non-domiciled CDL, and English-proficiency enforcement squeezing marginal capacity.',
    ],
    reiterations: [
      'Initial $100M structural cost-out program and early-2026 demand running slightly above expectations.',
    ],
    marketTakeaway:
      'Underscored aggressive capital return discipline while freight rates remained troughing.',
  },
  {
    id: 'evercore-feb-2026',
    date: 'Feb 10, 2026',
    quarter: "Q1 '26",
    conferenceName: 'Evercore ISI 4th Annual Travel & Transport Conference',
    hostBank: 'Evercore ISI',
    analyst: 'Jonathan Chappell',
    location: 'New York, NY',
    executives: ['Brad Delco (CFO & EVP Finance)'],
    disclosureChannel: '1-on-1 Meetings Only (No Public Webcast)',
    impactLevel: 'Baseline',
    headline: 'Closed institutional 1-on-1 investor meetings only (subject to standard Reg FD guardrails)',
    revelations: [
      'No new material disclosures — conducted strictly as private 1-on-1 investor meetings bound by Regulation FD.',
    ],
    reiterations: [
      'Reinforced Q4 2025 earnings commentary and $100M cost-out framework.',
    ],
    marketTakeaway:
      'Contrasts directly with webcasted conferences under Reg FD (no MNPI permissible in 1-on-1s without prompt 8-K cure).',
  },
];

export const FORM_8K_AUDIT_2026 = [
  { date: 'Mar 5, 2026', items: 'Item 7.01 (Reg FD) & Item 8.01', subject: 'Dual listing approval on Nasdaq Texas, LLC (ONLY Item 7.01 8-K in 2026)' },
  { date: 'Apr 15, 2026', items: 'Item 2.02', subject: 'Q1 2026 Earnings Release ($1.49 EPS, $3.06B rev)' },
  { date: 'Apr 23–24, 2026', items: 'Item 5.07', subject: '2026 Annual Meeting of Shareholders voting results' },
  { date: 'Jul 15, 2026', items: 'Item 2.02', subject: 'Q2 2026 Earnings Release ($1.91 EPS, $3.50B rev)' },
  { date: 'Sep 2026', items: 'NONE FILED', subject: 'Laguna Q3 EPS warning delivered via advance-noticed Sep 15 after-hours webcast only' },
  { date: 'Oct 15, 2026', items: 'Item 2.02', subject: 'Q3 2026 Earnings Release ($1.82 EPS, $3.68B rev)' },
];

export const NARRATIVE_ARC_STAGES = [
  {
    stage: 'Q1 2026: Fragile & Cost-Out',
    months: 'Feb – Mar 2026',
    costTarget: '$100M Target',
    theme: 'CEO & CFO flag "fragile" demand, CDL mill & ELD enforcement, and $923M buybacks.',
  },
  {
    stage: 'Q2 2026: Inflection & $130M',
    months: 'May – Jun 2026',
    costTarget: '~$130M Run-Rate',
    theme: 'Spot rates migrate into contracts, FMCSA exits break routing guides, JBI hits record volume.',
  },
  {
    stage: 'Sep 15: Laguna Cost Shock',
    months: 'Aug – Sep 2026',
    costTarget: 'Laguna Reset',
    theme: '$25M driver recruiting + $10M+ diesel shock trigger -5% to -10% Q3 EPS warning (-9–13% stock drop).',
  },
  {
    stage: 'Nov–Dec: 2027 Margin Repair',
    months: 'Nov – Dec 2026',
    costTarget: '$135M+ Complete',
    theme: 'Cost-cutting phase declared complete; ~30% JBI price spread fuels 2027 pricing-led margin recovery.',
  },
];
