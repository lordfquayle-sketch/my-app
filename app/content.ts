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
    updated: 'November 28, 2026 (Saturday; ZAR = Nov 26-27; NGN = Nov 24 single source, unverified; GHS = Nov 18; KES = Nov 12; EGP = Nov 9; others carried; Ebola, Sudan, Ethiopia NOT refreshed)',
    overallScore: riskIndexValue,
    trend: 'STABLE',
    drivers: ['S&P Lifts South Africa Rand Debt To BBB- (Investment Grade) And Foreign Currency To BB+, Stable — Moody Verdict Not In Sources, Fitch 11 Dec', 'Rand Hits R17.70 Overnight (Weakest Since Aug 2025), Rebounds About 1% To 17.37 On Gold And Platinum Bounce — Dollar Near 22-Month High, Fed Hike Expected In December', 'CBN Holds Policy Rate At 23% (Fifth Month Of Disinflation, 14.06% In October); Election Spending And Energy Risks Cited — Naira Not Verified After 13 Nov', 'South Africa October PPI 8.1% (From 6.2%); Stats SA Restates GDP 4.9% Larger; Gold About $3,620-3,670 After Dipping Below $3,500'],
    regions: [
      { region: 'East Africa', score: 96, trend: '→', color: '#ff3b3b' },
      { region: 'West Africa', score: 80, trend: '→', color: '#f5a623' },
      { region: 'North Africa', score: 78, trend: '→', color: '#f5a623' },
      { region: 'Southern Africa', score: 80, trend: '↓', color: '#f5a623' },
      { region: 'Central Africa', score: 99, trend: '→', color: '#ff3b3b' },
    ]
  },

  sovereignAlerts: [
    { country: 'South Africa', flag: '🇿🇦', alert: 'S&P UPGRADES RAND DEBT TO INVESTMENT GRADE (BBB-); FOREIGN CURRENCY BB+. On 27 Nov S&P raised South Africa local-currency long-term rating to BBB- (lowest investment grade) from BB+ and the foreign-currency rating to BB+ from BB, both with stable outlooks; it cited improving public finances (a fourth consecutive primary surplus) and forecasts growth of 1.3% in 2026 and 1.7% on average in 2027-2029, weighing energy-cost risks. Moody had a positive outlook on Ba2 since May and called the October budget credit positive (debt likely peaked; 2026/27 deficit target 3.9% of GDP); its 27 Nov decision is not in my sources. Fitch is due 11 Dec. Stats SA also restated the economy about 4.9% larger. Market side: the rand touched R17.70 overnight on 25-26 Nov (weakest since August 2025), traded R17.535 at 16:32 SAST on 26 Nov, and was about R17.37 in early Friday trade (+1%) as gold rebounded and platinum rose nearly 5%; Investec flags political risk as the DA appears set to be frozen out of some metro coalitions, plus a narrowing rate differential with the US. October PPI rose to 8.1% y/y (6.2% in September; forecast 7.6%), mostly fuel. The SARB held 7.25% on a 4-3 vote on 19 Nov; next MPC 28 Jan.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'Nigeria', flag: '🇳🇬', alert: 'CBN HOLDS MPR AT 23%; NAIRA UNVERIFIED AFTER 13 NOV. On 24 Nov the MPC kept the policy rate at 23% and held all other parameters constant, citing five straight months of disinflation (October 14.06%), 2027 election spending risk and global energy concerns (BusinessDay, NAN, Techeconomy; a secondary site reports T-bill yields near 16.60%). The only post-13 Nov naira figure I have is a single-source 1,394.12 per dollar on 24 Nov with interbank turnover down 82% (dmarketforces); I could not confirm it against CBN NFEM data, so treat it as unverified. Last verified: NFEM 1,353.97 (13 Nov), parallel 1,435-1,441, reserves $54.87bn (12 Nov). Dangote IPO allotment status was not refreshed.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'Global Markets', flag: '🌍', alert: 'DOLLAR NEAR 22-MONTH HIGH; GOLD REBOUNDS FROM ONE-YEAR LOW; OIL REPORTED AT $83. Gold traded around $3,550 on 26 Nov after dipping below $3,500 earlier in the week, then spot rose 1.6% to $3,623 early on 27 Nov (about $3,668 in a later quote); platinum gained nearly 5%. A quote of oil at $83.12 (+3.7%) on 27 Nov appears in one SA rates site without naming the contract; Brent was about $88.4 on 24 Nov. The dollar is near a 22-month high ahead of an expected Fed rate hike at the 8-9 Dec meeting. For African FX the key channels are the dollar, gold (South Africa, Ghana, Zambia) and oil (Nigeria, Angola vs importers).', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'Ghana', flag: '🇬🇭', alert: 'POLICY RATE CUT TO 11% ON 18 NOV; CEDI NOT REFRESHED. BoG cut the policy rate 300bp to 11% (rate alignment); October inflation 5.5%; cedi 11.73 on 18 Nov (down 10.6% YTD). Gold weakness is the swing factor for inflows. No newer cedi quote.', severity: 'LOW', color: '#00c48c' },
    { country: 'Not Refreshed', flag: '⚠️', alert: 'EBOLA, SUDAN, ETHIOPIA, EGYPT FX, KENYA, SENEGAL, DANGOTE. Ebola: last verified Congo government 11,042 cases and 5,387 deaths on 10 Nov. Egypt pound last verified 54.15 on 9 Nov. Kenya shilling 129.96 on 12 Nov. Sudan and Ethiopia last verified late October and early November. Treat these fields as stale.', severity: 'LOW', color: '#00c48c' },
  ],

  featuredSignal: {
    title: 'S&P LIFTS SOUTH AFRICA RAND DEBT TO INVESTMENT GRADE BBB- — RAND R17.70 LOW THEN 17.37 — CBN HOLDS 23% — GOLD REBOUNDS — DOLLAR NEAR 22-MONTH HIGH',
    body: 'November 28, 2026. S&P raised South Africa local-currency rating to BBB- (investment grade for rand debt) and foreign-currency to BB+, stable outlooks, on 27 Nov; Moody decision not in my sources and Fitch is due 11 Dec. The rand hit R17.70 overnight, its weakest since August 2025, then rebounded about 1% to 17.37 in early Friday trade as gold and platinum bounced. The CBN held its policy rate at 23% on 24 Nov. Gold is about $3,620-3,670 after dipping below $3,500; the dollar is near a 22-month high before an expected December Fed hike. October PPI in South Africa rose to 8.1%. The naira, cedi, Kenya shilling, Egypt pound, Ebola, Sudan and Ethiopia were not refreshed. 33 days to 31 Dec.',
    tag: 'NOVEMBER 28 SIGNAL',
    color: '#f5a623',
    author: 'Lord Fiifi Quayle',
    date: 'November 28, 2026',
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
    { title: 'SOUTH AFRICA: GOOD NEWS ON CREDIT, STRESS ON THE CURRENCY', body: 'S&P moved rand debt to BBB- and foreign debt to BB+. The rand still printed R17.70, driven by the dollar, weaker gold and platinum, and coalition risk. The credit story supports bonds more than the spot rate in the short run. Remaining dates: Moody decision (not in my sources), Fitch 11 Dec, Fed 8-9 Dec, SARB 28 Jan.', icon: '🇿🇦' },
    { title: 'FED HIKE IN DECEMBER IS THE GLOBAL DRIVER', body: 'The dollar is near a 22-month high on expectations of a hike at the 8-9 Dec meeting. That keeps pressure on frontier and emerging currencies and narrows the interest-rate gap for South Africa.', icon: '💵' },
    { title: 'NIGERIA: HOLD AT 23%, VERIFY THE NAIRA', body: 'The MPC kept policy tight given election spending and energy risks. The naira figure of 1,394.12 is single-source and could not be matched to NFEM data. Pull the official NFEM close before relying on it.', icon: '🏦' },
    { title: 'WHAT IS STALE', body: 'Ebola, Sudan, Ethiopia, Senegal, Dangote allotment, Egypt FX (9 Nov), KES (12 Nov), GHS (18 Nov), ZMW, UGX. Use source dates.', icon: '⚠️' },
  ],

  insight1: {
    title: 'AN INVESTMENT-GRADE RATING FOR RAND DEBT DID NOT STOP THE RAND FROM HITTING ITS WEAKEST LEVEL SINCE AUGUST 2025',
    body: 'The market has priced the upgrade for months: Investec and others flagged it as expected, and the rand fell in the run-up as gold weakened and the dollar rose. S&P local-currency BBB- helps domestic bond investors and the cost of rand borrowing; the foreign-currency BB+ is still one notch short of investment grade. In the short run the rand follows gold, platinum and US rate expectations, as seen when platinum gained nearly 5% and the rand rose 1% on the same day. Political risk is the second factor: the DA possibly being frozen out of metro coalitions raised fears of a leftward policy turn.',
    conclusion: 'THE UPGRADE IS A MEDIUM-TERM POSITIVE FOR BONDS AND FUNDING COSTS. THE RAND NEAR TERM TRACKS GOLD, THE DOLLAR AND COALITION HEADLINES.',
  },

  insight2: {
    title: 'SOUTH AFRICA INFLATION PRESSURE IS COMING FROM THE PRODUCER SIDE: PPI 8.1% IS A WARNING FOR CPI AFTER OCTOBER',
    body: 'Producer inflation accelerated to 8.1% in October from 6.2%, above the 7.6% expected, with fuel the main upward driver and food also rising after two months of declines. CPI was already 5.2% in October and the SARB held on a 4-3 vote with three members favouring a hike. A weaker rand (R17.4-17.7) passes through to fuel and imported inputs with a lag, so the pipeline pressure argues that the next MPC, on 28 Jan, carries real hike risk, consistent with RMB expectation of +25bp. The offsets are lower oil from its October highs and the temporary fuel-levy relief.',
    conclusion: 'PPI IS A LEADING SIGNAL. WITH A WEAK RAND AND PPI AT 8.1%, WATCH NOVEMBER CPI AND THE JANUARY MPC FOR HIKE RISK.',
  },

  brief: {
    week: '48',
    title: 'SATURDAY NOVEMBER 28: S&P UPGRADES SA RAND DEBT TO BBB-, RAND R17.70 LOW THEN 17.37, CBN HOLDS 23%, GOLD REBOUNDS, DOLLAR NEAR 22-MONTH HIGH',
    body: 'S&P raised South Africa local-currency rating to BBB- (investment grade) and foreign-currency to BB+, stable, on 27 Nov; Moody decision not in my sources; Fitch due 11 Dec. The rand hit R17.70 overnight (weakest since Aug 2025) then rebounded about 1% to 17.37 as gold and platinum bounced; South Africa PPI 8.1% in October. The CBN held its policy rate at 23% on 24 Nov. Gold about $3,620-3,670, dollar near a 22-month high, Fed hike expected 8-9 Dec. Naira (1,394.12 single source), cedi, shilling, Egypt pound, Ebola, Sudan and Ethiopia not refreshed. 33 days to 31 Dec.',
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
    { time: '09:30:00', signal: 'FX. ZAR ~17.37 (early Fri 27 Nov, +1%; Reuters R17.535 at 16:32 SAST 26 Nov; overnight low R17.70, weakest since Aug 2025; Rateweb ref 17.5365 early 27 Nov; Friday close not in sources) | NGN 1,394.12 (24 Nov single source, UNVERIFIED vs NFEM; last NFEM 1,353.97 on 13 Nov) | STALE: GHS 11.73 (18 Nov), KES 129.96 (12 Nov), EGP 54.15 (9 Nov), ZMW 20.57 (29 Oct), UGX ~4,205 (22 Oct), XOF/XAF ~587.4, TZS 2,640, ETB ~161 | MAD, AOA, MZN unverified.', detail: 'MEDIUM', type: 'INFO', tag: 'FX UPDATE', country: 'AFRICA' },
    { time: '09:15:00', signal: 'SOUTH AFRICA RATINGS (27 Nov). S&P: local-currency BBB- (from BB+), foreign-currency BB+ (from BB), stable; fourth consecutive primary surplus; growth 1.3% 2026, 1.7% avg 2027-29. Moody: Ba2 with positive outlook since May, MTBPS credit positive, deficit target 3.9%; decision not in sources. Fitch 11 Dec. Stats SA GDP restated 4.9% larger. Investec: political risk from DA possibly frozen out of metro coalitions.', detail: 'HIGH', type: 'ALERT', tag: 'MACRO SIGNAL', country: 'ZAR' },
    { time: '09:00:00', signal: 'COMMODITIES/DOLLAR. Gold ~$3,550 on 26 Nov after dipping below $3,500; spot $3,623 early 27 Nov (+1.6%), ~$3,668 in a later quote; platinum +~5% on 27 Nov. Oil quote $83.12 (+3.7%) on 27 Nov from one SA site (contract unspecified); Brent ~$88.4 on 24 Nov. Dollar near 22-month high; Fed hike expected 8-9 Dec.', detail: 'HIGH', type: 'ALERT', tag: 'MARKET FLOW', country: 'AFRICA' },
    { time: '08:45:00', signal: 'NIGERIA. CBN MPC 24 Nov: MPR held at 23%, other parameters constant; five months of disinflation (Oct 14.06%); 2027 election spending and energy risks. T-bill yields ~16.60% (secondary). Dangote IPO allotment status not refreshed.', detail: 'MEDIUM', type: 'INFO', tag: 'MACRO SIGNAL', country: 'NGN' },
    { time: '08:30:00', signal: 'SOUTH AFRICA DATA. October PPI 8.1% y/y (Sep 6.2%; forecast 7.6%), fuel main driver. CPI Oct 5.2%. SARB repo 7.25% (4-3), next MPC 28 Jan; RMB expects +25bp. JSE Industrials 132,490, Resources 104,880 (26 Nov).', detail: 'MEDIUM', type: 'INFO', tag: 'MACRO SIGNAL', country: 'ZAR' },
    { time: '08:15:00', signal: 'GHANA. BoG policy rate 11% after 300bp cut (18 Nov); Oct inflation 5.5%; cedi 11.73 (18 Nov); YTD depreciation 10.6%.', detail: 'LOW', type: 'INFO', tag: 'MACRO SIGNAL', country: 'GHS' },
    { time: '08:00:00', signal: 'NOT REFRESHED THIS CYCLE: Ebola counts (last Congo govt 11,042 cases / 5,387 deaths on 10 Nov), Sudan, Ethiopia, Senegal, Egypt FX after 9 Nov, KES after 12 Nov, Dangote allotment, Moody decision. Treat related fields as stale.', detail: 'LOW', type: 'INFO', tag: 'MARKET FLOW', country: 'AFRICA' },
    { time: '07:45:00', signal: 'SOURCE NOTES: Naira 1,394.12 is single-source. Rand quotes vary by time (17.70 low, 17.535 close 26 Nov, 17.37 early 27 Nov). Gold quotes mix spot and later prints. Oil quote unspecified. Scores are computed from editorial component estimates; weights are proposals.', detail: 'LOW', type: 'INFO', tag: 'MARKET FLOW', country: 'AFRICA' },
  ],

  heatMap,

  currencyStress: [
    { code: 'NGN', country: 'Nigeria', rate: '1,394.12', change: '-2.9% vs 13 Nov (unverified)', stress: 'ELEVATED', ytd: '+3.5%', color: '#f5a623' },
    { code: 'GHS', country: 'Ghana', rate: '11.73', change: '-10.6% YTD (BoG, 18 Nov)', stress: 'MODERATE', ytd: '-10.6%', color: '#f5a623' },
    { code: 'KES', country: 'Kenya', rate: '129.96', change: 'flat 3 weeks (12 Nov)', stress: 'LOW', ytd: '—', color: '#00c48c' },
    { code: 'EGP', country: 'Egypt', rate: '54.15', change: 'last verified 9 Nov (stale)', stress: 'ELEVATED', ytd: '-12%', color: '#f5a623' },
    { code: 'ZAR', country: 'South Africa', rate: '17.37', change: '-6.0% since 10 Nov', stress: 'HIGH', ytd: '—', color: '#ff3b3b' },
    { code: 'UGX', country: 'Uganda', rate: '4,205', change: '-6.6% 30d (22 Oct, stale)', stress: 'HIGH', ytd: '—', color: '#ff3b3b' },
    { code: 'ZMW', country: 'Zambia', rate: '20.57', change: '-9% 90d (29 Oct, stale)', stress: 'ELEVATED', ytd: '—', color: '#f5a623' },
    { code: 'XOF', country: 'WAEMU', rate: '587.40', change: 'EUR peg', stress: 'LOW', ytd: '—', color: '#00c48c' },
  ],

  elections: [
    { country: 'South Africa', flag: '🇿🇦', date: '11 Dec Fitch — 28 Jan SARB', type: 'Ratings / Coalitions', risk: 'MEDIUM', note: 'S&P BBB- local / BB+ foreign (27 Nov). Moody decision not in sources. Metro coalition risk.', color: '#f5a623' },
    { country: 'United States', flag: '🇺🇸', date: 'Fed 8-9 Dec — Hike Expected', type: 'Central Bank', risk: 'HIGH', note: 'Dollar near 22-month high.', color: '#ff3b3b' },
    { country: 'Nigeria', flag: '🇳🇬', date: 'CBN Held 23% (24 Nov)', type: 'Central Bank / Politics', risk: 'MEDIUM', note: 'Election spending risk. Naira unverified.', color: '#f5a623' },
    { country: 'Ghana', flag: '🇬🇭', date: 'BoG Cut To 11% (18 Nov)', type: 'Central Bank', risk: 'LOW', note: 'Cedi 11.73 (18 Nov), inflation 5.5%.', color: '#00c48c' },
    { country: 'Egypt', flag: '🇪🇬', date: 'CBE 17 Dec', type: 'Central Bank', risk: 'LOW', note: 'Pound last verified 54.15 (9 Nov).', color: '#00c48c' },
    { country: 'Ebola Response', flag: '🦠', date: 'Status Not Refreshed', type: 'Public Health', risk: 'CRITICAL', note: 'Last: Congo govt 11,042 cases / 5,387 deaths (10 Nov).', color: '#ff3b3b' },
    { country: 'Ethiopia', flag: '🇪🇹', date: 'Status Not Refreshed', type: 'Conflict', risk: 'CRITICAL', note: 'Last: drone strikes 25+ civilians 29-30 Oct.', color: '#ff3b3b' },
  ],

  debtMaturities: [
    { country: 'South Africa', flag: '🇿🇦', amount: 'Rand debt', instrument: 'S&P Local-Currency Rating', maturity: 'UPGRADED TO BBB- (INVESTMENT GRADE) 27 NOV', risk: 'LOW', color: '#00c48c' },
    { country: 'Nigeria', flag: '🇳🇬', amount: '$1.6bn', instrument: 'Dangote Refinery IPO', maturity: 'ALLOTMENT/DEBUT STATUS NOT CONFIRMED', risk: 'LOW', color: '#00c48c' },
    { country: 'Ghana', flag: '🇬🇭', amount: 'Policy rate 11%', instrument: 'Monetary Policy Rate', maturity: 'CUT 300BP 18 NOV', risk: 'LOW', color: '#00c48c' },
    { country: 'Egypt', flag: '🇪🇬', amount: '$5.3bn', instrument: 'Saudi Deposits At CBE (maturing in October)', maturity: 'ROLLOVER STATUS NOT CONFIRMED', risk: 'MEDIUM', color: '#f5a623' },
    { country: 'Ethiopia', flag: '🇪🇹', amount: '$1.0bn', instrument: 'Eurobond 6.625%', maturity: 'Defaulted — Conflict', risk: 'CRITICAL', color: '#ff3b3b' },
    { country: 'Senegal', flag: '🇸🇳', amount: 'NEW BOND 7.25%', instrument: 'Government Bond', maturity: 'US WANTS DEBT RESTRUCTURING WITHIN A YEAR', risk: 'CRITICAL', color: '#ff3b3b' },
    { country: 'Angola', flag: '🇦🇴', amount: '$1.8bn', instrument: 'Eurobond', maturity: 'Q4 2026 — OIL QUOTE UNSETTLED ($83-88)', risk: 'MEDIUM', color: '#f5a623' },
    { country: 'Zambia', flag: '🇿🇲', amount: 'Post-Restructuring + $255m Lobito AfDB', instrument: 'Bilateral + Eurobond + AfDB', maturity: 'ZMW ~20.6 (29 OCT, STALE) — GOLD WEAKNESS', risk: 'MEDIUM', color: '#f5a623' },
  ],

  commodityExposure: [
    { country: 'Nigeria', flag: '🇳🇬', primary: 'Oil/Gas', exposure: 'HIGH', gdpShare: '8%', revenueShare: '65%', price2026: '~$83-88 (24-27 Nov, quotes differ)', fiscalBreakeven: '$92/bbl (est.)', breakevenNote: 'BELOW EST. BREAKEVEN — OIL QUOTES UNSETTLED', trend: '↓', risk: 'MEDIUM' },
    { country: 'Angola', flag: '🇦🇴', primary: 'Oil', exposure: 'VERY HIGH', gdpShare: '45%', revenueShare: '80%', price2026: '~$83-88', fiscalBreakeven: '$78/bbl (est.)', breakevenNote: 'NEAR EST. BREAKEVEN +$5-10', trend: '↓', risk: 'MEDIUM' },
    { country: 'Ghana', flag: '🇬🇭', primary: 'Gold/Oil/Cocoa', exposure: 'MEDIUM', gdpShare: '15%', revenueShare: '35%', price2026: '~$3,620-3,670/oz (27 Nov)', fiscalBreakeven: '$1,800/oz (est.)', breakevenNote: 'GOLD WELL ABOVE EST. BREAKEVEN BUT FAR BELOW JAN RECORD', trend: '↔️', risk: 'MEDIUM' },
    { country: 'Zambia', flag: '🇿🇲', primary: 'Copper', exposure: 'VERY HIGH', gdpShare: '12%', revenueShare: '70%', price2026: '~$12,950/t (26 Oct, stale)', fiscalBreakeven: '$5.50/lb (est.)', breakevenNote: 'COPPER NOT RE-CHECKED SINCE 26 OCT', trend: '→', risk: 'MEDIUM' },
    { country: 'South Africa', flag: '🇿🇦', primary: 'Gold/Platinum', exposure: 'HIGH', gdpShare: '8%', revenueShare: '40%', price2026: '~$3,620-3,670/oz; platinum +~5% on 27 Nov', fiscalBreakeven: '$1,600/oz (est.)', breakevenNote: 'PPI 8.1% — RAND R17.37-17.70', trend: '↔️', risk: 'MEDIUM' },
    { country: 'DRC', flag: '🇨🇩', primary: 'Cobalt/Copper/Gold', exposure: 'VERY HIGH', gdpShare: '35%', revenueShare: '70%', price2026: 'Cobalt not re-checked', fiscalBreakeven: 'N/A', breakevenNote: 'EBOLA STATUS NOT REFRESHED (LAST 5,387 DEAD, 10 NOV)', trend: '↓', risk: 'CRITICAL' },
    { country: 'Egypt', flag: '🇪🇬', primary: 'Gas/Suez/Tourism', exposure: 'MEDIUM', gdpShare: '12%', revenueShare: '35%', price2026: 'EGP 54.15 (9 Nov, stale)', fiscalBreakeven: 'N/A', breakevenNote: 'POUND LEVEL NOT VERIFIED SINCE 9 NOV', trend: '→', risk: 'MEDIUM' },
  ],

  riskTable: [
    { country: 'SUDAN', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'STATUS NOT REFRESHED THIS CYCLE', color: '#ff3b3b' },
    { country: 'DRC', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'EBOLA LAST 5,387 DEAD (10 NOV) — NOT REFRESHED', color: '#ff3b3b' },
    { country: 'ETHIOPIA', cds: 550, delta: '+98', bond: '-5.4pts', fx: '-0.9%', signal: 'STATUS NOT REFRESHED — DRONE WAR', color: '#ff3b3b' },
    { country: 'SOUTH AFRICA', cds: 185, delta: '+18', bond: '+0.8pts', fx: '-6.0%', signal: 'S&P BBB- LOCAL, BB+ FOREIGN — RAND R17.70 LOW THEN 17.37 — PPI 8.1%', color: '#f5a623' },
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
