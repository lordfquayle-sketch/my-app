// ---- AMI scoring: transparent, computed (components are EDITORIAL estimates, 0-100, higher = riskier) ----
const WEIGHTS = { fiscal: 0.25, fx: 0.25, debt: 0.25, political: 0.15, external: 0.10 }; // PROPOSED weights, not confirmed

type Components = { fiscal: number; fx: number; debt: number; political: number; external: number };
const compScore = (c: Components): number =>
  Math.round((c.fiscal * WEIGHTS.fiscal + c.fx * WEIGHTS.fx + c.debt * WEIGHTS.debt + c.political * WEIGHTS.political + c.external * WEIGHTS.external) * 10) / 10;

const heatInputs = [
  { country: 'Nigeria', flag: '🇳🇬', fiscal: 38, fx: 46, debt: 46, political: 74, external: 62 },
  { country: 'Ghana', flag: '🇬🇭', fiscal: 14, fx: 34, debt: 14, political: 16, external: 20 },
  { country: 'Kenya', flag: '🇰🇪', fiscal: 58, fx: 52, debt: 66, political: 80, external: 80 },
  { country: 'Ethiopia', flag: '🇪🇹', fiscal: 70, fx: 72, debt: 90, political: 99, external: 98 },
  { country: 'South Africa', flag: '🇿🇦', fiscal: 40, fx: 62, debt: 46, political: 82, external: 64 },
  { country: 'Egypt', flag: '🇪🇬', fiscal: 58, fx: 62, debt: 66, political: 48, external: 58 },
  { country: 'Sudan', flag: '🇸🇩', fiscal: 98, fx: 99, debt: 96, political: 99, external: 99 },
  { country: 'DRC', flag: '🇨🇩', fiscal: 88, fx: 90, debt: 82, political: 99, external: 99 },
];
const heatMap = heatInputs.map((c) => ({ ...c, score: compScore(c) }));
const riskIndexValue = Math.round(heatMap.reduce((a, c) => a + c.score, 0) / heatMap.length); // mean of country scores

export const content = {
  riskIndex: String(riskIndexValue),
  riskStatus: 'ELEVATED',

  riskMonitor: {
    updated: 'November 30, 2026 (Monday; NO new FX quotes verified since Nov 27 — all FX fields carry Nov 24-27 values; Ebola, Sudan, Ethiopia NOT refreshed)',
    overallScore: riskIndexValue,
    trend: 'STABLE',
    drivers: ['South Africa: S&P Upgrade To BBB- (Local) / BB+ (Foreign) On 27 Nov; Moody Did NOT Upgrade, Kept Ba2 With Positive Outlook; Fitch (BB, Upgraded In June) Reviews 11 Dec', 'Rand Last Seen 17.37 After A 17.70 Overnight Low (Weakest Since Aug 2025) — Dollar Near 22-Month High, Fed Hike Expected 8-9 Dec', 'CBN Held 23% On 24 Nov — Naira 1,394.12 Is Single-Source And Unverified', 'Gold About $3,620-3,670 After Dipping Below $3,500; Oil Quotes $83-88 Differ By Source'],
    regions: [
      { region: 'East Africa', score: 96, trend: '→', color: '#ff3b3b' },
      { region: 'West Africa', score: 80, trend: '→', color: '#f5a623' },
      { region: 'North Africa', score: 78, trend: '→', color: '#f5a623' },
      { region: 'Southern Africa', score: 78, trend: '↓', color: '#f5a623' },
      { region: 'Central Africa', score: 99, trend: '→', color: '#ff3b3b' },
    ]
  },

  sovereignAlerts: [
    { country: 'South Africa', flag: '🇿🇦', alert: 'S&P UPGRADED; MOODY DID NOT; FITCH 11 DEC. On Friday night 27 Nov S&P raised South Africa local-currency rating to BBB- (investment grade) from BB+ and foreign-currency to BB+ from BB, both stable, citing sustained primary surpluses and declining debt (SABC, 28 Nov; the first S&P investment-grade rating for rand debt since 2017). Moody completed its periodic review on 27 Nov without an upgrade: Ba2 with a positive outlook remains, and it has said an upgrade could come within a year or so of the May outlook change. Fitch upgraded South Africa to BB from BB- in June 2026 (its first upgrade in about 21 years) and reviews again on 11 Dec. National Treasury says the decision reflects years of fiscal credibility work and Operation Vulindlela. Market: the rand touched R17.70 on 25-26 Nov, traded 17.535 on 26 Nov and about 17.37 in early trade on 27 Nov; October PPI was 8.1% and CPI 5.2%; SARB held 7.25% on a 4-3 vote (next MPC 28 Jan; RMB expects +25bp). I have no Friday close or Monday quote.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'Nigeria', flag: '🇳🇬', alert: 'CBN HELD MPR AT 23% ON 24 NOV; NAIRA UNVERIFIED. The MPC kept the policy rate at 23% and all other parameters constant, citing five months of disinflation (October CPI 14.06%), 2027 election spending and energy risks. The only post-13 Nov naira quote I have is 1,394.12 per dollar on 24 Nov from one source with interbank turnover down 82%; the last verified NFEM print was 1,353.97 on 13 Nov, parallel 1,435-1,441, reserves $54.87bn (12 Nov). Use the CBN NFEM close before quoting the naira. Dangote IPO allotment status not refreshed.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'Global Markets', flag: '🌍', alert: 'DOLLAR NEAR 22-MONTH HIGH; FED HIKE EXPECTED 8-9 DEC. Last verified: gold about $3,620-3,670 on 27 Nov after dipping below $3,500 earlier that week; platinum gained nearly 5% on 27 Nov; oil quotes ranged $83-88 (one SA site had $83.12 on 27 Nov, Brent about $88.4 on 24 Nov). No Monday 30 Nov market quotes are in my sources.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'Ghana', flag: '🇬🇭', alert: 'POLICY RATE 11% (CUT 300BP ON 18 NOV). October inflation 5.5%; cedi 11.73 on 18 Nov, down 10.6% YTD. Not refreshed since.', severity: 'LOW', color: '#00c48c' },
    { country: 'Not Refreshed', flag: '⚠️', alert: 'EBOLA, SUDAN, ETHIOPIA, EGYPT FX, KENYA, SENEGAL, DANGOTE. Ebola: last verified Congo government 11,042 cases and 5,387 deaths (10 Nov). Egypt pound 54.15 (9 Nov). Kenya shilling 129.96 (12 Nov). Sudan and Ethiopia last verified late October and early November. Treat these fields as stale.', severity: 'LOW', color: '#00c48c' },
  ],

  featuredSignal: {
    title: 'S&P LIFTS SOUTH AFRICA TO BBB- LOCAL / BB+ FOREIGN — MOODY HOLDS BA2 POSITIVE — FITCH 11 DEC — RAND 17.37 AFTER 17.70 LOW — CBN HOLDS 23%',
    body: 'November 30, 2026. S&P upgraded South Africa on 27 Nov (local-currency BBB-, foreign-currency BB+, stable). Moody did not: it completed its periodic review and kept Ba2 with a positive outlook. Fitch, which upgraded to BB in June, reviews on 11 Dec. The rand was last seen near 17.37 after touching 17.70 on 25-26 Nov; the dollar is near a 22-month high ahead of an expected Fed hike on 8-9 Dec. The CBN held 23% on 24 Nov; the naira quote of 1,394.12 is single-source. Monday FX, gold, oil, Ebola, Sudan, Ethiopia and Egypt were not refreshed. 31 days to 31 Dec.',
    tag: 'NOVEMBER 30 SIGNAL',
    color: '#f5a623',
    author: 'Lord Fiifi Quayle',
    date: 'November 30, 2026',
  },

  pressureMap: [
    { country: 'Nigeria', flag: '🇳🇬', outlook: 'Cautious', status: 'WATCH', statusColor: '#f5a623', cds: '350', fxPressure: 'HIGH', liquidity: 'WATCH' },
    { country: 'Ghana', flag: '🇬🇭', outlook: 'Cautious', status: 'WATCH', statusColor: '#f5a623', cds: '176', fxPressure: 'MODERATE', liquidity: 'STABLE' },
    { country: 'Kenya', flag: '🇰🇪', outlook: 'Cautious', status: 'WATCH', statusColor: '#f5a623', cds: '205', fxPressure: 'LOW', liquidity: 'WATCH' },
    { country: 'South Africa', flag: '🇿🇦', outlook: 'Improving', status: 'WATCH', statusColor: '#f5a623', cds: '185', fxPressure: 'HIGH', liquidity: 'IMPROVING' },
    { country: 'Egypt', flag: '🇪🇬', outlook: 'Mixed', status: 'WATCH', statusColor: '#f5a623', cds: 'n/a', fxPressure: 'MODERATE', liquidity: 'TIGHT' },
    { country: 'Ethiopia', flag: '🇪🇹', outlook: 'Negative', status: 'STRESSED', statusColor: '#ff3b3b', cds: '550', fxPressure: 'HIGH', liquidity: 'TIGHT' },
  ],

  whatMattersNow: [
    { title: 'RATINGS SCORECARD: ONE UPGRADE, ONE HOLD, ONE DUE', body: 'S&P upgraded on 27 Nov; Moody kept Ba2 with a positive outlook; Fitch (BB) reviews 11 Dec. The two agencies with a positive outlook (S&P before the move, Moody now) mean the sovereign is on an upgrade path, but the rand reacts more to the dollar, gold and platinum than to ratings in the short run.', icon: '🇿🇦' },
    { title: 'FED 8-9 DEC IS THE GLOBAL DRIVER', body: 'The dollar is near a 22-month high on an expected December hike. That keeps pressure on frontier and emerging currencies and narrows South Africa rate differential. SARB next meets on 28 Jan.', icon: '💵' },
    { title: 'NIGERIA: VERIFY BEFORE QUOTING', body: 'The CBN held at 23%. The naira level after 13 Nov is single-source and thin-volume. Pull the NFEM close before reporting it.', icon: '🏦' },
    { title: 'WHAT IS STALE', body: 'All Monday quotes, Ebola, Sudan, Ethiopia, Senegal, Dangote allotment, Egypt FX (9 Nov), KES (12 Nov), GHS (18 Nov), ZMW, UGX. Use source dates in each field.', icon: '⚠️' },
  ],

  insight1: {
    title: 'RATINGS ARE CONVERGING UPWARD, BUT AT DIFFERENT SPEEDS: S&P INVESTMENT GRADE ON RAND DEBT, MOODY WAITING, FITCH IN BETWEEN',
    body: 'S&P now rates rand debt BBB- and foreign debt BB+; Fitch is at BB for both after its June upgrade; Moody is at Ba2 with a positive outlook. That spread matters for index eligibility and for the foreign-currency ceiling, which most global bond indices use, and for what a second upgrade would signal. The 11 Dec Fitch review is the next test. The rand story is separate: the currency has followed gold, platinum and the dollar, and touched 17.70 within days of the S&P announcement.',
    conclusion: 'CREDIT STORY IS IMPROVING; THE RAND IS DRIVEN BY GLOBAL FLOWS. WATCH FITCH ON 11 DEC AND THE FED ON 8-9 DEC.',
  },

  insight2: {
    title: 'DATA DISCIPLINE: SEVERAL TERMINAL FIELDS ARE NOW A WEEK OR MORE OLD, AND THE NAIRA QUOTE IS SINGLE-SOURCE',
    body: 'The last verified quotes are ZAR Nov 27, NGN (official) Nov 13, EGP Nov 9, KES Nov 12, GHS Nov 18, ZMW Oct 29 and UGX Oct 22. The naira figure of 1,394.12 appears in only one source and coincided with an 82% fall in turnover. Rather than present stale numbers as current, each field in this file is labelled with its date. A good fix would be a small script or data feed that fetches CBN NFEM, BoG interbank, CBK and CBE rates each morning and writes the date next to each number.',
    conclusion: 'TREAT UNDATED CARRIED VALUES AS STALE. AUTOMATING FX FETCHES FROM CENTRAL-BANK SOURCES WOULD REMOVE THE LAG.',
  },

  brief: {
    week: '49',
    title: 'MONDAY NOVEMBER 30: S&P UPGRADES SA, MOODY HOLDS BA2 POSITIVE, FITCH 11 DEC, RAND 17.37 AFTER 17.70 LOW, CBN HOLDS 23%',
    body: 'S&P raised South Africa local-currency rating to BBB- (investment grade) and foreign-currency to BB+, stable, on 27 Nov. Moody did not upgrade: it kept Ba2 with a positive outlook. Fitch (BB since June) reviews on 11 Dec. The rand was last seen near 17.37 after a 17.70 overnight low; the dollar is near a 22-month high ahead of an expected Fed hike on 8-9 Dec; gold about $3,620-3,670 last verified. The CBN held 23% on 24 Nov; the naira quote (1,394.12) is single-source. No Monday FX, Ebola, Sudan, Ethiopia or Egypt updates verified. 31 days to 31 Dec.',
  },

  fxRates: {
    NGN: '1,394.12',
    GHS: '11.73',
    KES: '129.96',
    EGP: '54.15',
    XOF: '587.40',
    ZAR: '17.37',
    ETB: '161.00',
    TZS: '2,640.00',
    UGX: '4,205.00',
    MAD: '9.75',
    XAF: '587.40',
    ZMW: '20.57',
    AOA: '915.00',
    MZN: '63.80',
  },

  signals: [
    { time: '09:30:00', signal: 'FX (NO NEW QUOTES THIS CYCLE). ZAR ~17.37 (early Fri 27 Nov; low 17.70 on 25-26 Nov) | NGN 1,394.12 (24 Nov single source, UNVERIFIED; last NFEM 1,353.97 on 13 Nov) | STALE: GHS 11.73 (18 Nov), KES 129.96 (12 Nov), EGP 54.15 (9 Nov), ZMW 20.57 (29 Oct), UGX ~4,205 (22 Oct), XOF/XAF ~587.4, TZS 2,640, ETB ~161 | MAD, AOA, MZN unverified.', detail: 'MEDIUM', type: 'INFO', tag: 'FX UPDATE', country: 'AFRICA' },
    { time: '09:15:00', signal: 'SOUTH AFRICA RATINGS. S&P (27 Nov): local BBB- (from BB+), foreign BB+ (from BB), stable. Moody (27 Nov): periodic review completed, NO upgrade, Ba2 positive outlook maintained (SABC 28 Nov). Fitch: BB (upgraded from BB- in June 2026), next review 11 Dec. Treasury welcomed S&P decision; Standard Bank economist says the country is on the right track.', detail: 'HIGH', type: 'ALERT', tag: 'MACRO SIGNAL', country: 'ZAR' },
    { time: '09:00:00', signal: 'GLOBAL. Dollar near 22-month high; Fed hike expected 8-9 Dec. Last verified: gold ~$3,620-3,670 (27 Nov); platinum +~5% 27 Nov; oil quotes $83-88 (contract/date differ). No 30 Nov quotes in sources.', detail: 'MEDIUM', type: 'ALERT', tag: 'MARKET FLOW', country: 'AFRICA' },
    { time: '08:45:00', signal: 'NIGERIA. CBN MPC 24 Nov: MPR held 23%, other parameters constant; five months of disinflation (Oct 14.06%); election spending and energy risks. Naira after 13 Nov unverified. Dangote allotment status not refreshed.', detail: 'MEDIUM', type: 'INFO', tag: 'MACRO SIGNAL', country: 'NGN' },
    { time: '08:30:00', signal: 'SOUTH AFRICA DATA. October PPI 8.1% y/y (Sep 6.2%); CPI 5.2%; SARB 7.25% (4-3 hold 19 Nov), next MPC 28 Jan; RMB expects +25bp.', detail: 'MEDIUM', type: 'INFO', tag: 'MACRO SIGNAL', country: 'ZAR' },
    { time: '08:15:00', signal: 'GHANA. BoG policy rate 11% (cut 300bp 18 Nov); Oct inflation 5.5%; cedi 11.73 (18 Nov); depreciation 10.6% YTD.', detail: 'LOW', type: 'INFO', tag: 'MACRO SIGNAL', country: 'GHS' },
    { time: '08:00:00', signal: 'NOT REFRESHED THIS CYCLE: Ebola counts (last Congo govt 11,042 cases / 5,387 deaths on 10 Nov), Sudan, Ethiopia, Senegal, Egypt FX after 9 Nov, KES after 12 Nov, Dangote allotment, all Monday quotes. Treat related fields as stale.', detail: 'LOW', type: 'INFO', tag: 'MARKET FLOW', country: 'AFRICA' },
    { time: '07:45:00', signal: 'SOURCE NOTES: Naira 1,394.12 is single-source. Rand quotes vary by time. Gold quotes mix spot and later prints. Oil quote contract unspecified. Scores are computed from editorial component estimates; weights are proposals.', detail: 'LOW', type: 'INFO', tag: 'MARKET FLOW', country: 'AFRICA' },
  ],

  heatMap,

  currencyStress: [
    { code: 'NGN', country: 'Nigeria', rate: '1,394.12', change: '-2.9% vs 13 Nov (unverified)', stress: 'ELEVATED', ytd: '+3.5%', color: '#f5a623' },
    { code: 'GHS', country: 'Ghana', rate: '11.73', change: '-10.6% YTD (BoG, 18 Nov)', stress: 'MODERATE', ytd: '-10.6%', color: '#f5a623' },
    { code: 'KES', country: 'Kenya', rate: '129.96', change: 'flat 3 weeks (12 Nov)', stress: 'LOW', ytd: '—', color: '#00c48c' },
    { code: 'EGP', country: 'Egypt', rate: '54.15', change: 'last verified 9 Nov (stale)', stress: 'ELEVATED', ytd: '-12%', color: '#f5a623' },
    { code: 'ZAR', country: 'South Africa', rate: '17.37', change: '-6.0% since 10 Nov (27 Nov)', stress: 'HIGH', ytd: '—', color: '#ff3b3b' },
    { code: 'UGX', country: 'Uganda', rate: '4,205', change: '-6.6% 30d (22 Oct, stale)', stress: 'HIGH', ytd: '—', color: '#ff3b3b' },
    { code: 'ZMW', country: 'Zambia', rate: '20.57', change: '-9% 90d (29 Oct, stale)', stress: 'ELEVATED', ytd: '—', color: '#f5a623' },
    { code: 'XOF', country: 'WAEMU', rate: '587.40', change: 'EUR peg', stress: 'LOW', ytd: '—', color: '#00c48c' },
  ],

  elections: [
    { country: 'South Africa', flag: '🇿🇦', date: '11 Dec Fitch — 28 Jan SARB', type: 'Ratings / Coalitions', risk: 'MEDIUM', note: 'S&P BBB- local / BB+ foreign (27 Nov). Moody held Ba2 positive. Fitch BB. Metro coalition risk.', color: '#f5a623' },
    { country: 'United States', flag: '🇺🇸', date: 'Fed 8-9 Dec — Hike Expected', type: 'Central Bank', risk: 'HIGH', note: 'Dollar near 22-month high.', color: '#ff3b3b' },
    { country: 'Nigeria', flag: '🇳🇬', date: 'CBN Held 23% (24 Nov)', type: 'Central Bank / Politics', risk: 'MEDIUM', note: 'Election spending risk. Naira unverified.', color: '#f5a623' },
    { country: 'Ghana', flag: '🇬🇭', date: 'BoG Cut To 11% (18 Nov)', type: 'Central Bank', risk: 'LOW', note: 'Cedi 11.73 (18 Nov), inflation 5.5%.', color: '#00c48c' },
    { country: 'Egypt', flag: '🇪🇬', date: 'CBE 17 Dec', type: 'Central Bank', risk: 'LOW', note: 'Pound last verified 54.15 (9 Nov).', color: '#00c48c' },
    { country: 'Ebola Response', flag: '🦠', date: 'Status Not Refreshed', type: 'Public Health', risk: 'CRITICAL', note: 'Last: Congo govt 11,042 cases / 5,387 deaths (10 Nov).', color: '#ff3b3b' },
    { country: 'Ethiopia', flag: '🇪🇹', date: 'Status Not Refreshed', type: 'Conflict', risk: 'CRITICAL', note: 'Last: drone strikes 25+ civilians 29-30 Oct.', color: '#ff3b3b' },
  ],

  debtMaturities: [
    { country: 'South Africa', flag: '🇿🇦', amount: 'Rand debt', instrument: 'S&P Local-Currency Rating', maturity: 'UPGRADED TO BBB- (INVESTMENT GRADE) 27 NOV — MOODY HELD BA2 POSITIVE', risk: 'LOW', color: '#00c48c' },
    { country: 'Nigeria', flag: '🇳🇬', amount: '$1.6bn', instrument: 'Dangote Refinery IPO', maturity: 'ALLOTMENT/DEBUT STATUS NOT CONFIRMED', risk: 'LOW', color: '#00c48c' },
    { country: 'Ghana', flag: '🇬🇭', amount: 'Policy rate 11%', instrument: 'Monetary Policy Rate', maturity: 'CUT 300BP 18 NOV', risk: 'LOW', color: '#00c48c' },
    { country: 'Egypt', flag: '🇪🇬', amount: '$5.3bn', instrument: 'Saudi Deposits At CBE (maturing in October)', maturity: 'ROLLOVER STATUS NOT CONFIRMED', risk: 'MEDIUM', color: '#f5a623' },
    { country: 'Ethiopia', flag: '🇪🇹', amount: '$1.0bn', instrument: 'Eurobond 6.625%', maturity: 'Defaulted — Conflict', risk: 'CRITICAL', color: '#ff3b3b' },
    { country: 'Senegal', flag: '🇸🇳', amount: 'NEW BOND 7.25%', instrument: 'Government Bond', maturity: 'US WANTS DEBT RESTRUCTURING WITHIN A YEAR', risk: 'CRITICAL', color: '#ff3b3b' },
    { country: 'Angola', flag: '🇦🇴', amount: '$1.8bn', instrument: 'Eurobond', maturity: 'Q4 2026 — OIL QUOTES $83-88 UNSETTLED', risk: 'MEDIUM', color: '#f5a623' },
    { country: 'Zambia', flag: '🇿🇲', amount: 'Post-Restructuring + $255m Lobito AfDB', instrument: 'Bilateral + Eurobond + AfDB', maturity: 'ZMW ~20.6 (29 OCT, STALE) — GOLD WEAKNESS', risk: 'MEDIUM', color: '#f5a623' },
  ],

  commodityExposure: [
    { country: 'Nigeria', flag: '🇳🇬', primary: 'Oil/Gas', exposure: 'HIGH', gdpShare: '8%', revenueShare: '65%', price2026: '~$83-88 (24-27 Nov, quotes differ)', fiscalBreakeven: '$92/bbl (est.)', breakevenNote: 'BELOW EST. BREAKEVEN — OIL QUOTES UNSETTLED', trend: '↓', risk: 'MEDIUM' },
    { country: 'Angola', flag: '🇦🇴', primary: 'Oil', exposure: 'VERY HIGH', gdpShare: '45%', revenueShare: '80%', price2026: '~$83-88', fiscalBreakeven: '$78/bbl (est.)', breakevenNote: 'NEAR EST. BREAKEVEN +$5-10', trend: '↓', risk: 'MEDIUM' },
    { country: 'Ghana', flag: '🇬🇭', primary: 'Gold/Oil/Cocoa', exposure: 'MEDIUM', gdpShare: '15%', revenueShare: '35%', price2026: '~$3,620-3,670/oz (27 Nov)', fiscalBreakeven: '$1,800/oz (est.)', breakevenNote: 'GOLD WELL ABOVE EST. BREAKEVEN BUT FAR BELOW JAN RECORD', trend: '↔️', risk: 'MEDIUM' },
    { country: 'Zambia', flag: '🇿🇲', primary: 'Copper', exposure: 'VERY HIGH', gdpShare: '12%', revenueShare: '70%', price2026: '~$12,950/t (26 Oct, stale)', fiscalBreakeven: '$5.50/lb (est.)', breakevenNote: 'COPPER NOT RE-CHECKED SINCE 26 OCT', trend: '→', risk: 'MEDIUM' },
    { country: 'South Africa', flag: '🇿🇦', primary: 'Gold/Platinum', exposure: 'HIGH', gdpShare: '8%', revenueShare: '40%', price2026: '~$3,620-3,670/oz (27 Nov)', fiscalBreakeven: '$1,600/oz (est.)', breakevenNote: 'PPI 8.1% — RAND 17.37 (27 NOV)', trend: '↔️', risk: 'MEDIUM' },
    { country: 'DRC', flag: '🇨🇩', primary: 'Cobalt/Copper/Gold', exposure: 'VERY HIGH', gdpShare: '35%', revenueShare: '70%', price2026: 'Cobalt not re-checked', fiscalBreakeven: 'N/A', breakevenNote: 'EBOLA STATUS NOT REFRESHED (LAST 5,387 DEAD, 10 NOV)', trend: '↓', risk: 'CRITICAL' },
    { country: 'Egypt', flag: '🇪🇬', primary: 'Gas/Suez/Tourism', exposure: 'MEDIUM', gdpShare: '12%', revenueShare: '35%', price2026: 'EGP 54.15 (9 Nov, stale)', fiscalBreakeven: 'N/A', breakevenNote: 'POUND LEVEL NOT VERIFIED SINCE 9 NOV', trend: '→', risk: 'MEDIUM' },
  ],

  riskTable: [
    { country: 'SUDAN', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'STATUS NOT REFRESHED THIS CYCLE', color: '#ff3b3b' },
    { country: 'DRC', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'EBOLA LAST 5,387 DEAD (10 NOV) — NOT REFRESHED', color: '#ff3b3b' },
    { country: 'ETHIOPIA', cds: 550, delta: '+98', bond: '-5.4pts', fx: '-0.9%', signal: 'STATUS NOT REFRESHED — DRONE WAR', color: '#ff3b3b' },
    { country: 'SOUTH AFRICA', cds: 185, delta: '+18', bond: '+0.8pts', fx: '-6.0%', signal: 'S&P BBB- LOCAL / BB+ FOREIGN — MOODY HOLD — FITCH 11 DEC', color: '#f5a623' },
    { country: 'NIGERIA', cds: 350, delta: '+20', bond: '-1.0pts', fx: '-2.9%', signal: 'CBN HOLD 23% — NAIRA UNVERIFIED (1,394 SINGLE SOURCE)', color: '#f5a623' },
    { country: 'KENYA', cds: 205, delta: '+35', bond: '-1.9pts', fx: '0.0%', signal: 'SHILLING FLAT 129.96 (12 NOV) — CPI 7.3%', color: '#f5a623' },
    { country: 'EGYPT', cds: 0, delta: 'N/A', bond: 'N/A', fx: '-1%', signal: 'POUND LAST VERIFIED 54.15 (9 NOV)', color: '#f5a623' },
    { country: 'GHANA', cds: 176, delta: '-64', bond: '+5.2pts', fx: '-10.6%', signal: 'BOG 11% — CEDI 11.73 (18 NOV) — GOLD REBOUND', color: '#f5a623' },
  ],

  fxHistory: [
    { date: 'May 19', NGN: 1370.31, GHS: 13.27, KES: 129.50, EGP: 54.69, ZAR: 18.20, UGX: 3710, ZMW: 19.11, XOF: 610 },
    { date: 'May 22', NGN: 1370.31, GHS: 12.80, KES: 129.50, EGP: 53.50, ZAR: 18.40, UGX: 3710, ZMW: 19.11, XOF: 610 },
    { date: 'May 26', NGN: 1371.98, GHS: 11.90, KES: 129.50, EGP: 53.00, ZAR: 18.10, UGX: 3730, ZMW: 19.08, XOF: 612 },
    { date: 'May 28', NGN: 1371.98, GHS: 11.40, KES: 129.20, EGP: 52.50, ZAR: 17.20, UGX: 3758, ZMW: 19.04, XOF: 615 },
    { date: 'May 30', NGN: 1354.23, GHS: 10.70, KES: 129.03, EGP: 52.22, ZAR: 16.30, UGX: 3770, ZMW: 19.02, XOF: 615 },
    { date: 'Jun 1', NGN: 1354.23, GHS: 10.72, KES: 129.41, EGP: 52.22, ZAR: 16.30, UGX: 3770, ZMW: 19.02, XOF: 615 },
    { date: 'Jun 4', NGN: 1364.68, GHS: 11.15, KES: 129.53, EGP: 52.22, ZAR: 16.31, UGX: 3770, ZMW: 19.02, XOF: 615 },
    { date: 'Jun 8', NGN: 1360.73, GHS: 11.22, KES: 129.53, EGP: 52.22, ZAR: 16.52, UGX: 3770, ZMW: 19.02, XOF: 615 },
    { date: 'Jun 11', NGN: 1360.73, GHS: 11.22, KES: 129.41, EGP: 52.22, ZAR: 16.26, UGX: 3770, ZMW: 19.02, XOF: 615 },
    { date: 'Jun 12', NGN: 1360.73, GHS: 11.20, KES: 129.45, EGP: 52.22, ZAR: 16.16, UGX: 3770, ZMW: 19.02, XOF: 615 },
    { date: 'Jun 15', NGN: 1360.73, GHS: 11.20, KES: 129.48, EGP: 52.22, ZAR: 16.28, UGX: 3770, ZMW: 19.02, XOF: 615 },
    { date: 'Jun 18', NGN: 1357.03, GHS: 11.18, KES: 129.54, EGP: 52.22, ZAR: 16.44, UGX: 3645.50, ZMW: 19.02, XOF: 569.32 },
    { date: 'Jun 22', NGN: 1357.03, GHS: 11.15, KES: 129.54, EGP: 52.22, ZAR: 16.55, UGX: 3645.50, ZMW: 19.02, XOF: 569.32 },
    { date: 'Jun 25', NGN: 1357.03, GHS: 11.12, KES: 129.54, EGP: 52.22, ZAR: 16.27, UGX: 3645.50, ZMW: 19.02, XOF: 569.32 },
    { date: 'Jun 30', NGN: 1357.03, GHS: 11.10, KES: 129.54, EGP: 52.22, ZAR: 16.40, UGX: 3645.50, ZMW: 19.02, XOF: 569.32 },
    { date: 'Jul 1', NGN: 1357.03, GHS: 11.08, KES: 129.54, EGP: 52.22, ZAR: 16.55, UGX: 3645.50, ZMW: 19.02, XOF: 569.32 },
    { date: 'Jul 6', NGN: 1370.00, GHS: 11.35, KES: 129.50, EGP: 52.22, ZAR: 16.41, UGX: 3660.00, ZMW: 19.02, XOF: 570.00 },
    { date: 'Jul 13', NGN: 1378.00, GHS: 11.42, KES: 129.48, EGP: 52.22, ZAR: 16.47, UGX: 3670.00, ZMW: 19.02, XOF: 572.00 },
    { date: 'Jul 16', NGN: 1378.00, GHS: 11.47, KES: 129.42, EGP: 52.22, ZAR: 16.40, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Jul 18', NGN: 1378.00, GHS: 11.45, KES: 129.10, EGP: 52.22, ZAR: 16.03, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Jul 20', NGN: 1377.96, GHS: 11.44, KES: 129.04, EGP: 52.22, ZAR: 16.48, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Jul 22', NGN: 1376.00, GHS: 11.44, KES: 129.04, EGP: 52.22, ZAR: 16.46, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Jul 27', NGN: 1361.00, GHS: 11.43, KES: 129.04, EGP: 52.22, ZAR: 16.75, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Jul 28', NGN: 1363.00, GHS: 11.43, KES: 129.04, EGP: 52.22, ZAR: 16.62, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Jul 29', NGN: 1363.00, GHS: 11.43, KES: 129.04, EGP: 52.22, ZAR: 16.62, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Jul 30', NGN: 1363.00, GHS: 11.42, KES: 129.04, EGP: 52.22, ZAR: 16.62, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 1', NGN: 1363.00, GHS: 11.41, KES: 129.04, EGP: 52.22, ZAR: 16.52, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 3', NGN: 1363.00, GHS: 11.66, KES: 129.04, EGP: 52.22, ZAR: 16.55, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 5', NGN: 1363.00, GHS: 11.72, KES: 129.04, EGP: 52.22, ZAR: 16.32, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 7', NGN: 1363.00, GHS: 11.69, KES: 129.04, EGP: 52.22, ZAR: 16.14, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 10', NGN: 1363.00, GHS: 11.60, KES: 129.04, EGP: 52.10, ZAR: 16.20, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 12', NGN: 1363.00, GHS: 11.75, KES: 129.04, EGP: 51.80, ZAR: 16.20, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 14', NGN: 1363.00, GHS: 11.46, KES: 129.04, EGP: 51.60, ZAR: 16.20, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 15', NGN: 1363.00, GHS: 11.30, KES: 129.04, EGP: 51.40, ZAR: 16.18, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 16', NGN: 1363.00, GHS: 10.90, KES: 129.04, EGP: 51.20, ZAR: 16.17, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 17', NGN: 1363.00, GHS: 10.95, KES: 129.04, EGP: 51.00, ZAR: 16.17, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 18', NGN: 1359.00, GHS: 11.05, KES: 129.04, EGP: 50.80, ZAR: 16.16, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 22', NGN: 1363.00, GHS: 11.08, KES: 129.04, EGP: 50.60, ZAR: 16.16, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 24', NGN: 1363.00, GHS: 11.20, KES: 129.04, EGP: 50.40, ZAR: 16.16, UGX: 3674.80, ZMW: 19.02, XOF: 574.92 },
    { date: 'Aug 25', NGN: 1347.00, GHS: 11.05, KES: 129.50, EGP: 50.30, ZAR: 16.01, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Aug 29', NGN: 1347.00, GHS: 11.05, KES: 129.50, EGP: 50.20, ZAR: 16.01, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Aug 31', NGN: 1347.00, GHS: 11.05, KES: 129.50, EGP: 50.28, ZAR: 16.18, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Sep 1', NGN: 1347.00, GHS: 11.05, KES: 129.50, EGP: 50.22, ZAR: 16.17, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Sep 7', NGN: 1363.64, GHS: 11.05, KES: 129.42, EGP: 50.22, ZAR: 16.17, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Sep 14', NGN: 1320.00, GHS: 11.20, KES: 129.50, EGP: 50.20, ZAR: 16.17, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Sep 16', NGN: 1325.78, GHS: 11.30, KES: 129.28, EGP: 50.20, ZAR: 16.23, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Sep 21', NGN: 1325.78, GHS: 11.30, KES: 129.28, EGP: 50.20, ZAR: 16.23, UGX: 3674.80, ZMW: 19.02, XOF: 574.71 },
    { date: 'Oct 7', NGN: 1329.15, GHS: 11.79, KES: 129.82, EGP: 52.31, ZAR: 16.64, UGX: 4074.89, ZMW: 19.89, XOF: 586.88 },
    { date: 'Oct 13', NGN: 1335.50, GHS: 11.70, KES: 129.70, EGP: 52.66, ZAR: 16.49, UGX: 4139.48, ZMW: 19.90, XOF: 586.32 },
    { date: 'Oct 20', NGN: 1333.65, GHS: 11.65, KES: 129.85, EGP: 54.00, ZAR: 16.39, UGX: 4169.01, ZMW: 20.04, XOF: 584.40 },
    { date: 'Oct 22', NGN: 1344.40, GHS: 11.66, KES: 129.91, EGP: 55.35, ZAR: 16.50, UGX: 4205.00, ZMW: 20.37, XOF: 584.40 },
    { date: 'Oct 23', NGN: 1361.84, GHS: 11.66, KES: 129.91, EGP: 55.30, ZAR: 16.51, UGX: 4205.00, ZMW: 20.37, XOF: 585.50 },
    { date: 'Oct 26', NGN: 1367.61, GHS: 11.66, KES: 129.91, EGP: 56.28, ZAR: 16.61, UGX: 4205.00, ZMW: 20.37, XOF: 585.50 },
    { date: 'Oct 27', NGN: 1357.00, GHS: 11.66, KES: 129.91, EGP: 56.25, ZAR: 16.64, UGX: 4205.00, ZMW: 20.37, XOF: 587.40 },
    { date: 'Oct 28', NGN: 1352.87, GHS: 11.66, KES: 129.91, EGP: 56.13, ZAR: 16.61, UGX: 4205.00, ZMW: 20.37, XOF: 587.40 },
    { date: 'Oct 29', NGN: 1346.91, GHS: 11.62, KES: 129.95, EGP: 56.06, ZAR: 16.65, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Oct 30', NGN: 1346.26, GHS: 11.62, KES: 130.00, EGP: 56.06, ZAR: 16.71, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 1', NGN: 1346.26, GHS: 11.62, KES: 130.00, EGP: 55.79, ZAR: 16.71, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 5', NGN: 1346.79, GHS: 11.62, KES: 130.00, EGP: 53.93, ZAR: 16.55, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 9', NGN: 1349.35, GHS: 11.62, KES: 130.00, EGP: 54.15, ZAR: 16.38, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 10', NGN: 1350.86, GHS: 11.70, KES: 130.00, EGP: 54.15, ZAR: 16.52, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 11', NGN: 1364.00, GHS: 11.70, KES: 129.96, EGP: 54.15, ZAR: 16.52, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 13', NGN: 1353.97, GHS: 11.71, KES: 129.96, EGP: 54.15, ZAR: 16.93, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 18', NGN: 1353.97, GHS: 11.73, KES: 129.96, EGP: 54.15, ZAR: 17.00, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 19', NGN: 1353.97, GHS: 11.73, KES: 129.96, EGP: 54.15, ZAR: 17.25, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 23', NGN: 1353.97, GHS: 11.73, KES: 129.96, EGP: 54.15, ZAR: 17.43, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 24', NGN: 1394.12, GHS: 11.73, KES: 129.96, EGP: 54.15, ZAR: 17.54, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 26', NGN: 1394.12, GHS: 11.73, KES: 129.96, EGP: 54.15, ZAR: 17.54, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Nov 27', NGN: 1394.12, GHS: 11.73, KES: 129.96, EGP: 54.15, ZAR: 17.37, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
  ],
}
