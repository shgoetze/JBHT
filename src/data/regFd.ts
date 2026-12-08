export interface RegFdRuleBlock {
  title: string;
  citation: string;
  summary: string;
  bullets: string[];
}

export interface RegFdCase {
  title: string;
  year: string;
  outcome: string;
  summary: string;
  takeaway: string;
}

export interface RegFdScenario {
  id: string;
  title: string;
  prompt: string;
  verdict: 'Violation' | 'Permitted' | 'Conditional';
  citation: string;
  explanation: string;
}

export const REG_FD_OVERVIEW = {
  ruleName: 'Regulation FD (Fair Disclosure)',
  citation: '17 CFR Part 243 (§§ 243.100 – 243.103)',
  adopted: 'August 2000 (Effective October 23, 2000)',
  coreMandate:
    'Bars public companies and senior officials from selectively disclosing Material Nonpublic Information (MNPI) to Wall Street analysts, institutional investors, or shareholders likely to trade before disseminating that same information broadly to the general public.',
  penaltyContext:
    'Violations are enforced by the SEC under Section 21C / Exchange Act reporting rules (cease-and-desist orders, civil penalties on issuers and individual IR/C-suite officers, injunctions) — note: Reg FD expressly provides no private right of action (Rule 102) and does not alone trigger Rule 10b-5 anti-fraud liability.',
};

export const REG_FD_FLOW_STEPS = [
  {
    step: '1. Speaker Check',
    rule: '§ 243.101(c), (f)',
    question: 'Is a Senior Official or regular IR/PR spokesperson speaking on the issuer\'s behalf?',
    detail: 'Covers CEO, CFO, Directors, Division Presidents, and Investor Relations officers.',
  },
  {
    step: '2. Recipient Check',
    rule: '§ 243.100(b)(1)',
    question: 'Is the audience an enumerated market professional or likely trader?',
    detail: 'Broker-dealers, sell-side analysts, hedge funds, institutional managers, or shareholders likely to trade.',
  },
  {
    step: '3. MNPI Test',
    rule: 'TSC Industries / SAB 99',
    question: 'Is the information both Nonpublic AND Material?',
    detail: 'Substantial likelihood a reasonable investor considers it important to the "total mix" of information.',
  },
  {
    step: '4. Cure / Channel',
    rule: '§ 243.100(a) & § 243.101(e)',
    question: 'Intentional = Simultaneous | Non-Intentional = Prompt (<=24 hrs / next open)',
    detail: 'File Form 8-K (Item 7.01), issue broad press release, or host advance-noticed open webcast.',
  },
];

export const REG_FD_STATUTORY_BLOCKS: RegFdRuleBlock[] = [
  {
    title: 'Covered Persons & Recipients',
    citation: '17 CFR § 243.100(b)(1) & § 243.101(c)',
    summary: 'Applies to U.S. reporting issuers speaking through senior management or regular market-facing agents.',
    bullets: [
      'Senior Officials: Directors, executive officers (CEO, CFO, COO), segment heads, and IR/PR personnel.',
      'Enumerated Recipients: Broker-dealers, analysts, investment advisers, hedge funds, mutual funds, and security holders likely to trade.',
      'Excluded Audiences: Ordinary-course business communications with customers, suppliers, or employees (not covered under § 243.100(b)(1)).',
    ],
  },
  {
    title: 'Intentional vs. Non-Intentional Timing',
    citation: '17 CFR § 243.100(a)(1)–(2)',
    summary: 'Whether public dissemination must happen at the exact moment or within a tight cure window.',
    bullets: [
      'Intentional Disclosure: Speaker knows (or is reckless in not knowing) info is both material and nonpublic → MUST make simultaneous public disclosure.',
      'Non-Intentional Disclosure: Off-script slip during 1-on-1 or Q&A → MUST cure "promptly" (as soon as reasonably practicable, max 24 hours or start of next NYSE trading day, whichever is later).',
    ],
  },
  {
    title: '4 Statutory Exemptions',
    citation: '17 CFR § 243.100(b)(2)',
    summary: 'Selective sharing does NOT require public release when made to:',
    bullets: [
      '1. Duty of Trust or Confidence: Outside legal counsel, investment bankers, or independent auditors.',
      '2. Express Confidentiality Agreement: Investors/counterparties bound by an explicit NDA (e.g., wall-crossed financing or M&A talks).',
      '3. Credit Rating Agencies: Provided info is used solely for developing a publicly available credit rating.',
      '4. Registered Securities Offerings: Communications in connection with certain underwritten public offerings under the Securities Act.',
    ],
  },
  {
    title: 'Permitted Public Dissemination Channels',
    citation: '17 CFR § 243.101(e) & 2008 / 2013 SEC Guidance',
    summary: 'Must use methods reasonably designed to provide broad, non-exclusionary distribution.',
    bullets: [
      'Form 8-K (Item 7.01 Reg FD or Item 2.02 Results of Operations): Safe-harbor gold standard.',
      'Broadly Distributed Press Release: Over major wire services (PR Newswire, Business Wire).',
      'Advance-Noticed Open Webcast / Conference Call: Must give adequate advance public notice (date, time, dial-in/URL) and open access to all.',
      'Corporate Website / Social Media (2013 Netflix 21(a)): Valid ONLY if investors were previously alerted that the specific channel carries material updates.',
    ],
  },
];

export const MOSAIC_COMPARISON = [
  {
    dimension: 'Core Concept',
    permitted: 'Analyst pieces together public filings, industry checks, channel checks, and immaterial company operational color.',
    prohibited: 'Executive gives a private analyst the missing "tile" — or confirms/nudges consensus EPS/revenue — during a closed call.',
  },
  {
    dimension: 'Earnings & Margin Guidance',
    permitted: 'Reiterating previously published full-year CapEx ($700M) or historical margin targets at a public webcast.',
    prohibited: 'Private "walk-downs" of consensus estimates, confirming "consensus looks high", or hinting at Q3 margin compression.',
  },
  {
    dimension: 'Non-Verbal / "Winks & Nods"',
    permitted: 'Answering factual questions about already-filed 10-Q segment disclosures or public rail network geography.',
    prohibited: 'Subtle tone shifts, eyebrow raises, or saying "we feel comfortable with the lower end of estimates" in a 1-on-1 breakout.',
  },
  {
    dimension: 'Conference Formats',
    permitted: 'Live, publicly webcasted fireside chat after advance press release notice (even if no 8-K is filed).',
    prohibited: 'Disclosing new intra-quarter cost shocks or demand inflections in non-webcasted 1-on-1 meetings (e.g., Evercore 1-on-1s).',
  },
];

export const LANDMARK_CASES: RegFdCase[] = [
  {
    title: 'SEC v. AT&T Inc. & Three IR Executives',
    year: '2021 – 2022',
    outcome: '$6.25M Corporate Penalty + Individual IR Penalties & Injunctions',
    summary:
      'Facing a Q1 smartphone revenue shortfall, AT&T IR executives privately called ~20 Wall Street analysts one-by-one to subtly walk down revenue and phone-upgrade estimates so AT&T would not miss consensus.',
    takeaway:
      'Landmark warning: Private "consensus management" calls to analysts violate Reg FD, and the SEC will personally charge IR professionals for aiding and abetting.',
  },
  {
    title: 'Netflix / Reed Hastings Section 21(a) Report',
    year: '2013',
    outcome: 'No Enforcement Action — SEC Social Media Framework Issued',
    summary:
      'CEO Reed Hastings posted on his personal Facebook page that Netflix exceeded 1 billion monthly viewing hours without a Form 8-K or prior notice that his personal feed was an official disclosure channel.',
    takeaway:
      'Established that social media and digital platforms can satisfy Reg FD ONLY if investors have been given advance notice of the exact channel.',
  },
  {
    title: 'SEC v. Siebel Systems, Inc.',
    year: '2002 / 2004',
    outcome: 'First Reg FD Case ($250K) + Follow-On Private Dinner Charges',
    summary:
      'CEO made optimistic pipeline/backlog remarks at an invitation-only conference and private institutional dinner that materially contradicted prior public conservative guidance.',
    takeaway:
      'Contrasting tone or new directional pipeline optimism in private settings vs. prior public filings triggers selective disclosure enforcement.',
  },
  {
    title: 'SEC v. Office Depot, Inc.',
    year: '2010',
    outcome: '$1M Civil Penalty + CEO/CFO Cease-and-Desist',
    summary:
      'Executives had IR conduct private analyst calls referencing tough macro conditions at peers and pointing to prior cautionary statements to guide Street estimates down ahead of earnings.',
    takeaway:
      'Even without uttering exact EPS numbers, signaling analysts to cut estimates via pointed "reminders" violates Reg FD.',
  },
];

export const JBHT_2026_REGFD_STUDY = {
  headline: 'Real-World 2026 Case Study: J.B. Hunt\'s Two Different Reg FD Paths',
  caseA: {
    label: 'Path A — Formal Form 8-K Filing (Mar 5, 2026)',
    badge: 'Item 7.01 Reg FD + Item 8.01',
    detail:
      'JBHT filed its only verified Item 7.01 Regulation FD Form 8-K of 2026 on March 5, 2026 (CIK 0000728535) to announce Nasdaq Texas dual-listing approval.',
  },
  caseB: {
    label: 'Path B — Webcast-Only Intra-Quarter Profit Warning (Sep 15, 2026)',
    badge: 'No Form 8-K Filed — Advance-Noticed Open Webcast',
    detail:
      'On Sep 10, 2026, JBHT issued a public IR press release announcing its Sep 15, 5:20 p.m. CDT slot at the Morgan Stanley Laguna Conference with open public webcast links. After market close on Sep 15, CFO Brad Delco orally warned Q3 EPS would fall 5%–10% sequentially on ~$25M driver costs and $10M+ diesel volatility — without filing a Form 8-K or standalone warning press release. The stock fell ~9%–13% on Sep 16.',
  },
  governanceLesson:
    'Technically Reg FD-compliant under § 243.101(e) because the webcast was advance-noticed, open to all investors, and occurred after hours — yet institutional governance best practice often pairs unexpected intra-quarter earnings warnings with an Item 7.01 Form 8-K to ensure machine-readable parity across all market participants.',
};

export const REG_FD_SIMULATOR_SCENARIOS: RegFdScenario[] = [
  {
    id: 'scen-1',
    title: 'Scenario 1: Private Walk-Down Call Before Earnings',
    prompt:
      'Two weeks before Q4 earnings, JBHT\'s IR team notices Street Q4 EPS ($2.03) looks too high due to a sudden December diesel spike. An IR director calls 8 covering analysts individually to say, "You may want to revisit your fuel lag assumptions."',
    verdict: 'Violation',
    citation: '17 CFR § 243.100(a)(1) — AT&T Precedent',
    explanation:
      'Classic Reg FD violation. Privately nudging analysts to lower estimates — even without stating an exact EPS number — constitutes intentional selective disclosure of MNPI.',
  },
  {
    id: 'scen-2',
    title: 'Scenario 2: Advance-Noticed After-Hours Conference Webcast',
    prompt:
      'Five days after issuing a public press release with a free live audio webcast URL, JBHT\'s CFO discloses a new $25M sequential driver-recruiting cost surge during an after-hours fireside chat, without filing a Form 8-K.',
    verdict: 'Permitted',
    citation: '17 CFR § 243.101(e) — Open Webcast Channel',
    explanation:
      'Permitted under Reg FD (mirroring JBHT\'s actual Sep 15, 2026 Laguna webcast). Because investors received adequate advance public notice and open real-time access, simultaneous public dissemination was achieved — though filing an 8-K remains best practice.',
  },
  {
    id: 'scen-3',
    title: 'Scenario 3: Off-Script Slip in a 1-on-1 Breakout Meeting',
    prompt:
      'At an un-webcasted 1-on-1 conference meeting (like Evercore ISI), a division president accidentally mentions that October Eastern intermodal loads jumped +25% YoY — a figure never publicly disclosed.',
    verdict: 'Conditional',
    citation: '17 CFR § 243.100(a)(2) — 24-Hour Non-Intentional Cure',
    explanation:
      'Non-intentional selective disclosure. It becomes a Reg FD violation UNLESS JBHT promptly cures it by filing a Form 8-K or issuing a broad press release within 24 hours (or by the start of the next trading day, whichever is later).',
  },
  {
    id: 'scen-4',
    title: 'Scenario 4: Analyst Channel Check + Public 10-Q Mosaic',
    prompt:
      'A hedge fund analyst combines JBHT\'s public Q3 10-Q (East +18% loads), public weekly AAR railcar data, and interviews with 3 private regional trucking fleets to conclude Q4 JBI margins will expand, without receiving nonpublic company data from JBHT.',
    verdict: 'Permitted',
    citation: 'SEC Adopting Release — Mosaic Theory',
    explanation:
      '100% Permitted. Synthesizing public SEC filings, third-party industry data, and non-issuer field checks is textbook Mosaic Theory research.',
  },
  {
    id: 'scen-5',
    title: 'Scenario 5: Wall-Crossed Debt Offering Under NDA',
    prompt:
      'JBHT shares confidential Q4 internal revenue projections with two institutional bond investors who sign an express Non-Disclosure Agreement (NDA) and trading restriction to evaluate a private note placement.',
    verdict: 'Permitted',
    citation: '17 CFR § 243.100(b)(2)(ii) — Express Confidentiality Exemption',
    explanation:
      'Explicitly exempt under § 243.100(b)(2)(ii) because the recipients expressly agreed in writing to keep the MNPI confidential (and are restricted from trading until cleansed).',
  },
];
