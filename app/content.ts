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
  { country: 'South Africa', flag: '🇿🇦', fiscal: 40, fx: 62, debt: 46, political: 80, external: 64 },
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
    updated: 'December 16, 2026 (Wednesday; SA markets closed for Day of Reconciliation; ZAR = Fri 11 Dec close; NO verified other African FX after 4 Dec; Fitch 11 Dec outcome NOT confirmed; Ebola, Ethiopia, oil NOT refreshed)',
    overallScore: riskIndexValue,
    trend: 'STABLE',
    drivers: ['South Africa November CPI 5.4% (Published 15 Dec; Oct 5.2%), Core 4.3% Above Forecasts, Highest Headline Since Feb 2024 — Fuel Inflation 45.2% y/y; December Petrol Cut Of R3.52/l Expected To Pull Inflation Below 5%', 'Fitch Verdict On South Africa (Due 11 Dec) Still Not Confirmed In My Sources — BB Stable Was The Expectation; SA Markets Closed Today', 'Egypt CBE Decides 17 Dec; SARB Next Meets 28 Jan (CPI Rise And Core Beat Raise Hike Risk, RMB Expected +25bp)', 'Fed Hiked To 4.00-4.25% On 9 Dec, Two More Seen In 2027; DRC FRN/Uvira Last Verified 7-8 Dec; All Other African FX Stale'],
    regions: [
      { region: 'East Africa', score: 96, trend: '→', color: '#ff3b3b' },
      { region: 'West Africa', score: 78, trend: '→', color: '#f5a623' },
      { region: 'North Africa', score: 78, trend: '→', color: '#f5a623' },
      { region: 'Southern Africa', score: 78, trend: '→', color: '#f5a623' },
      { region: 'Central Africa', score: 99, trend: '→', color: '#ff3b3b' },
    ]
  },

  sovereignAlerts: [
    { country: 'South Africa', flag: '🇿🇦', alert: 'NOVEMBER CPI 5.4%, CORE 4.3% ABOVE FORECASTS; FITCH OUTCOME STILL UNCONFIRMED. Stats SA (Tuesday 15 Dec): annual CPI rose to 5.4% from 5.2% in October, matching forecasts; core 4.3% beat expectations; month-on-month +0.1%. It is the fourth consecutive monthly rise and the highest since February 2024 (5.6%). Drivers: transport +15.6% y/y; fuel inflation 45.2%, a 52-month high (petrol +43.2%, diesel +57.5%) even though fuel prices fell 0.6% m/m; long-distance bus fares +11.9% m/m; hotels +7.3% m/m. Food inflation eased to 1.3% (cereals in deflation for ten months, meat -0.1%). BER fourth-quarter survey: 2026 average CPI 4.5%. Outlook: a R3.52/l petrol cut is expected to bring December inflation below 5%, with about 3.0% possible by end-Q2 2027. SARB is at 7.25% (held 4-3 on 19 Nov), next MPC 28 Jan; the core beat and a fourth rise keep hike risk alive (RMB had pencilled +25bp). Fitch (BB, stable since June) was due to deliver its verdict on 11 Dec; I could not confirm it, so BB stable stays an expectation. Rand last verified R17.45 (11 Dec close, range R17.34-R17.64). SA markets are closed today.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'Egypt', flag: '🇪🇬', alert: 'CBE DECIDES 17 DEC; POUND LAST VERIFIED 54.15 (9 NOV). October urban inflation 12.7% (headline 12.0%), core 13.1%; the CBE hiked 100bp on 29 Oct; S&P expected a hold on 17 Dec. No verified pound quote since 9 Nov.', severity: 'LOW', color: '#00c48c' },
    { country: 'United States / Fed', flag: '🏦', alert: 'FED HIKED TO 4.00-4.25% ON 9 DEC; AT LEAST TWO MORE SEEN IN 2027. The dollar spiked and round-tripped on the day. The hawkish 2027 path keeps US yields high for frontier currencies.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'DRC / Great Lakes', flag: '🇨🇩', alert: 'FRN ADVANCE TOWARD UVIRA (LAST VERIFIED 7-8 DEC). Army accuses the Kabila-led FRN of breaking the ceasefire and Rwanda of planning a Burundi attack (untested); the Contact Group demands the FRN halt and Rwanda withdraw; Burundi denies firing into Congo. No newer verified update this cycle.', severity: 'CRITICAL', color: '#ff3b3b' },
    { country: 'Not Refreshed', flag: '⚠️', alert: 'AFRICAN FX (EXCEPT ZAR), OIL, EBOLA, SUDAN, ETHIOPIA, SENEGAL, NIGERIA, DANGOTE. Naira last verified NFEM 1,353.97 (13 Nov; 1,394.12 on 24 Nov is single-source). Cedi 11.73 (18 Nov), shilling 129.96 (12 Nov), pound 54.15 (9 Nov). Ebola last verified Congo government 11,042 cases / 5,387 deaths (10 Nov). Oil last quotes $83-88 (24-27 Nov). Gold last ~$3,748 (4 Dec). Treat these fields as stale.', severity: 'LOW', color: '#00c48c' },
  ],

  featuredSignal: {
    title: 'SA NOVEMBER CPI 5.4%, CORE 4.3% ABOVE FORECASTS, HIGHEST SINCE FEB 2024 — FITCH OUTCOME STILL UNCONFIRMED — EGYPT CBE TOMORROW — AFRICAN FX STALE',
    body: 'December 16, 2026 (Wednesday; South African markets closed for the Day of Reconciliation). Stats SA published November CPI on 15 Dec: 5.4% (October 5.2%), the fourth monthly rise and highest since February 2024; core came in at 4.3%, above forecasts; fuel inflation was 45.2% and transport 15.6%, while food eased to 1.3%. A R3.52/l petrol cut is expected to bring December inflation below 5%. Fitch was due to deliver its South Africa verdict on 11 Dec and I cannot confirm it (BB stable expected). The rand was last verified at R17.45 (11 Dec). Egypt CBE decides tomorrow. No other African FX is verified after 4 Dec; oil, Ebola, Sudan and Ethiopia are stale. 15 days to 31 Dec.',
    tag: 'DECEMBER 16 SIGNAL',
    color: '#f5a623',
    author: 'Lord Fiifi Quayle',
    date: 'December 16, 2026',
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
    { title: 'SOUTH AFRICA: CPI 5.4%, CORE 4.3%, SARB 28 JAN', body: 'Headline matched forecasts but core beat them, and headline is at a near three-year high even though month-on-month prices rose only 0.1%. The petrol cut due in December should lower the headline, which makes the January MPC finely balanced between a pause and RMB expected +25bp. Watch the December CPI in January.', icon: '🇿🇦' },
    { title: 'FITCH: CONFIRM THE OUTCOME', body: 'The decision was due 11 Dec. Until the Fitch release or a Treasury statement is read, show the rating as "BB stable (expected, unconfirmed)".', icon: '🏦' },
    { title: 'EGYPT CBE 17 DEC', body: 'First decision since the 29 Oct hike; inflation is easing (urban 12.7%, core 13.1% in October). S&P expected a hold.', icon: '🇪🇬' },
    { title: 'WHAT IS STALE', body: 'All African FX except ZAR (after 4 Dec), oil, Ebola, Sudan, Ethiopia, Senegal, Dangote, DRC after 8 Dec, Fitch outcome.', icon: '⚠️' },
  ],

  insight1: {
    title: 'SOUTH AFRICA INFLATION IS A BASE-EFFECT AND FUEL STORY: 0.1% A MONTH BUT 5.4% A YEAR, WITH A BIG PETROL CUT ALREADY DUE',
    body: 'November prices rose only 0.1% month-on-month and fuel prices fell 0.6%, yet the annual rate rose because November 2025 had a 0.1% fall. Annual fuel inflation is 45.2% because petrol and diesel were far cheaper a year ago. A scheduled R3.52 per litre petrol cut should lower December inflation below 5%, and economists expect it to approach 3% by the end of Q2 2027 as the fuel spike drops out of the annual comparison. The caution is core inflation of 4.3%, which beat forecasts and is closest to the SARB target, plus the November jumps in bus fares and hotels. That is the reason a rate hike on 28 Jan is not ruled out.',
    conclusion: 'HEADLINE INFLATION IS LIKELY TO FALL ON BASE EFFECTS AND THE PETROL CUT. CORE (4.3%) IS THE FIGURE TO WATCH FOR THE SARB.',
  },

  insight2: {
    title: 'I MISDATED A RELEASE THIS WEEK, WHICH IS A REMINDER TO VERIFY EVENT DATES AGAINST THE ISSUER, NOT A PREVIEW',
    body: 'The Dec 15 file said SA CPI was due on Dec 16 because a weekly preview said so; Stats SA published it on Dec 15. The terminal should store the publication date from the source with each data point and flag any scheduled event whose date has passed without a result. A simple "scheduled / released / unconfirmed" status for each calendar item would have caught both this and the Fitch gap.',
    conclusion: 'STORE SOURCE DATES AND SHOW EVENT STATUS (SCHEDULED, RELEASED, UNCONFIRMED). KEEP PENDING ITEMS VISIBLY PENDING.',
  },

  brief: {
    week: '51',
    title: 'WEDNESDAY DECEMBER 16: SA NOVEMBER CPI 5.4% (CORE 4.3%), FITCH OUTCOME UNCONFIRMED, EGYPT CBE TOMORROW, AFRICAN FX STALE',
    body: 'Stats SA published November CPI on 15 Dec: 5.4% (from 5.2%), core 4.3% above forecasts, fuel inflation 45.2%, transport 15.6%, food 1.3%; a R3.52/l petrol cut is expected to take December below 5%. Fitch was due to decide on South Africa on 11 Dec; I cannot confirm the result. The rand was last verified at R17.45 (11 Dec); SA markets are closed today. Egypt CBE decides 17 Dec; SARB 28 Jan. The Fed hiked to 4.00-4.25% on 9 Dec. No other African FX verified after 4 Dec; oil, Ebola, Sudan, Ethiopia and Dangote not refreshed. 15 days to 31 Dec.',
  },

  fxRates: {
    NGN: '1,394.12',
    GHS: '11.73',
    KES: '129.96',
    EGP: '54.15',
    XOF: '587.40',
    ZAR: '17.45',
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
    { time: '09:30:00', signal: 'FX. ZAR R17.45 (Fri 11 Dec close; SA markets closed 16 Dec) | NGN 1,394.12 (24 Nov single source, UNVERIFIED; last NFEM 1,353.97 on 13 Nov) | STALE (NO VERIFIED QUOTES AFTER 4 DEC): GHS 11.73 (18 Nov), KES 129.96 (12 Nov), EGP 54.15 (9 Nov), ZMW 20.57 (29 Oct), UGX ~4,205 (22 Oct), XOF/XAF ~587.4, TZS 2,640, ETB ~161 | MAD, AOA, MZN unverified.', detail: 'MEDIUM', type: 'INFO', tag: 'FX UPDATE', country: 'AFRICA' },
    { time: '09:15:00', signal: 'SA CPI (Stats SA, 15 Dec). Headline 5.4% (Oct 5.2%; forecast 5.4%); core 4.3% (above forecast); m/m +0.1%; highest since Feb 2024; fourth straight rise. Fuel 45.2% y/y (-0.6% m/m); transport 15.6%; food 1.3%; long-distance bus fares +11.9% m/m; hotels +7.3% m/m. Petrol cut R3.52/l expected to take December below 5%; ~3.0% possible by end-Q2 2027. BER Q4 survey: 2026 average CPI 4.5%.', detail: 'HIGH', type: 'ALERT', tag: 'MACRO SIGNAL', country: 'ZAR' },
    { time: '09:00:00', signal: 'FITCH SOUTH AFRICA. Verdict due Fri 11 Dec; outcome NOT confirmed in sources. Pre-decision expectation: retain BB stable; political uncertainty after local coalition formation cited. S&P BBB- local / BB+ foreign (27 Nov); Moody Ba2 positive.', detail: 'HIGH', type: 'ALERT', tag: 'MACRO SIGNAL', country: 'ZAR' },
    { time: '08:45:00', signal: 'FED (9 Dec). 25bp hike to 4.00-4.25%; 17 of 18 see at least two more in 2027. SARB 7.25% (4-3 hold on 19 Nov), next MPC 28 Jan; RMB had expected +25bp.', detail: 'MEDIUM', type: 'ALERT', tag: 'MARKET FLOW', country: 'AFRICA' },
    { time: '08:30:00', signal: 'EGYPT. CBE meets 17 Dec. Oct urban inflation 12.7%, core 13.1%; CBE +100bp on 29 Oct; pound last verified 54.15 (9 Nov).', detail: 'LOW', type: 'INFO', tag: 'MACRO SIGNAL', country: 'EGP' },
    { time: '08:15:00', signal: 'DRC (last verified 7-8 Dec). FRN advancing toward Uvira near Burundi; army accuses Rwanda of planning a Burundi attack (untested); Contact Group demands FRN halt and Rwanda withdraw; Burundi denies firing into Congo.', detail: 'HIGH', type: 'ALERT', tag: 'SECURITY RISK', country: 'AFRICA' },
    { time: '08:00:00', signal: 'NOT REFRESHED THIS CYCLE: Ebola (last Congo govt 11,042 cases / 5,387 deaths on 10 Nov), Sudan, Ethiopia, Senegal, Dangote allotment, oil (last $83-88), gold after 4 Dec (~$3,748), Nigeria, all African FX except ZAR after 4 Dec.', detail: 'LOW', type: 'INFO', tag: 'MARKET FLOW', country: 'AFRICA' },
    { time: '07:45:00', signal: 'SOURCE NOTES: CPI details from Stats SA release page and Rio Times, EWN, Africa Insider (15 Dec). Fitch outcome not confirmed. Naira 1,394.12 single-source. Several search results from other years were ignored. Scores are computed from editorial component estimates; weights are proposals.', detail: 'LOW', type: 'INFO', tag: 'MARKET FLOW', country: 'AFRICA' },
  ],

  heatMap,

  currencyStress: [
    { code: 'NGN', country: 'Nigeria', rate: '1,394.12', change: '-2.9% vs 13 Nov (unverified)', stress: 'ELEVATED', ytd: '+3.5%', color: '#f5a623' },
    { code: 'GHS', country: 'Ghana', rate: '11.73', change: '-10.6% YTD (BoG, 18 Nov)', stress: 'MODERATE', ytd: '-10.6%', color: '#f5a623' },
    { code: 'KES', country: 'Kenya', rate: '129.96', change: 'flat 3 weeks (12 Nov)', stress: 'LOW', ytd: '—', color: '#00c48c' },
    { code: 'EGP', country: 'Egypt', rate: '54.15', change: 'last verified 9 Nov (stale)', stress: 'ELEVATED', ytd: '-12%', color: '#f5a623' },
    { code: 'ZAR', country: 'South Africa', rate: '17.45', change: '+0.2% weaker w/w (11 Dec)', stress: 'HIGH', ytd: '—', color: '#ff3b3b' },
    { code: 'UGX', country: 'Uganda', rate: '4,205', change: '-6.6% 30d (22 Oct, stale)', stress: 'HIGH', ytd: '—', color: '#ff3b3b' },
    { code: 'ZMW', country: 'Zambia', rate: '20.57', change: '-9% 90d (29 Oct, stale)', stress: 'ELEVATED', ytd: '—', color: '#f5a623' },
    { code: 'XOF', country: 'WAEMU', rate: '587.40', change: 'EUR peg', stress: 'LOW', ytd: '—', color: '#00c48c' },
  ],

  elections: [
    { country: 'South Africa', flag: '🇿🇦', date: 'CPI Published 15 Dec (5.4%) — SARB 28 Jan', type: 'Ratings / Data', risk: 'MEDIUM', note: 'Fitch outcome unconfirmed (BB stable expected). Core 4.3% above forecasts. Rand R17.45 (11 Dec).', color: '#f5a623' },
    { country: 'Egypt', flag: '🇪🇬', date: 'CBE 17 Dec', type: 'Central Bank', risk: 'LOW', note: 'Inflation easing; pound last verified 54.15 (9 Nov).', color: '#00c48c' },
    { country: 'United States', flag: '🇺🇸', date: 'Fed Hiked 9 Dec — Two More Seen In 2027', type: 'Central Bank', risk: 'HIGH', note: 'Rates 4.00-4.25%.', color: '#ff3b3b' },
    { country: 'DRC / Burundi / Rwanda', flag: '🇨🇩', date: 'FRN Advance On Uvira (7-8 Dec)', type: 'Conflict', risk: 'CRITICAL', note: 'Contact Group demands FRN halt and Rwanda withdraw.', color: '#ff3b3b' },
    { country: 'Nigeria', flag: '🇳🇬', date: 'CBN Held 23% (24 Nov)', type: 'Central Bank / Politics', risk: 'MEDIUM', note: 'Naira unverified.', color: '#f5a623' },
    { country: 'Ebola Response', flag: '🦠', date: 'Status Not Refreshed', type: 'Public Health', risk: 'CRITICAL', note: 'Last: Congo govt 11,042 cases / 5,387 deaths (10 Nov).', color: '#ff3b3b' },
    { country: 'Ethiopia', flag: '🇪🇹', date: 'Status Not Refreshed', type: 'Conflict', risk: 'CRITICAL', note: 'Last: drone strikes 25+ civilians 29-30 Oct.', color: '#ff3b3b' },
  ],

  debtMaturities: [
    { country: 'South Africa', flag: '🇿🇦', amount: 'Rand debt', instrument: 'S&P Local-Currency Rating', maturity: 'BBB- (27 NOV) — MOODY BA2 POSITIVE — FITCH 11 DEC OUTCOME UNCONFIRMED', risk: 'LOW', color: '#00c48c' },
    { country: 'Nigeria', flag: '🇳🇬', amount: '$1.6bn', instrument: 'Dangote Refinery IPO', maturity: 'ALLOTMENT/DEBUT STATUS NOT CONFIRMED', risk: 'LOW', color: '#00c48c' },
    { country: 'Ghana', flag: '🇬🇭', amount: 'Policy rate 11%', instrument: 'Monetary Policy Rate', maturity: 'CUT 300BP 18 NOV', risk: 'LOW', color: '#00c48c' },
    { country: 'Egypt', flag: '🇪🇬', amount: '$5.3bn', instrument: 'Saudi Deposits At CBE (maturing in October)', maturity: 'ROLLOVER STATUS NOT CONFIRMED', risk: 'MEDIUM', color: '#f5a623' },
    { country: 'Ethiopia', flag: '🇪🇹', amount: '$1.0bn', instrument: 'Eurobond 6.625%', maturity: 'Defaulted — Conflict', risk: 'CRITICAL', color: '#ff3b3b' },
    { country: 'Senegal', flag: '🇸🇳', amount: 'NEW BOND 7.25%', instrument: 'Government Bond', maturity: 'US WANTS DEBT RESTRUCTURING WITHIN A YEAR', risk: 'CRITICAL', color: '#ff3b3b' },
    { country: 'Angola', flag: '🇦🇴', amount: '$1.8bn', instrument: 'Eurobond', maturity: 'Q4 2026 — OIL NOT REFRESHED (LAST $83-88)', risk: 'MEDIUM', color: '#f5a623' },
    { country: 'Zambia', flag: '🇿🇲', amount: 'Post-Restructuring + $255m Lobito AfDB', instrument: 'Bilateral + Eurobond + AfDB', maturity: 'ZMW ~20.6 (29 OCT, STALE)', risk: 'MEDIUM', color: '#f5a623' },
  ],

  commodityExposure: [
    { country: 'Nigeria', flag: '🇳🇬', primary: 'Oil/Gas', exposure: 'HIGH', gdpShare: '8%', revenueShare: '65%', price2026: 'Last $83-88 (24-27 Nov)', fiscalBreakeven: '$92/bbl (est.)', breakevenNote: 'OIL NOT REFRESHED — LAST QUOTES BELOW EST. BREAKEVEN', trend: '↓', risk: 'MEDIUM' },
    { country: 'Angola', flag: '🇦🇴', primary: 'Oil', exposure: 'VERY HIGH', gdpShare: '45%', revenueShare: '80%', price2026: 'Last $83-88', fiscalBreakeven: '$78/bbl (est.)', breakevenNote: 'NEAR EST. BREAKEVEN — STALE PRICE', trend: '↓', risk: 'MEDIUM' },
    { country: 'Ghana', flag: '🇬🇭', primary: 'Gold/Oil/Cocoa', exposure: 'MEDIUM', gdpShare: '15%', revenueShare: '35%', price2026: '~$3,748/oz (4 Dec, stale)', fiscalBreakeven: '$1,800/oz (est.)', breakevenNote: 'GOLD NOT REFRESHED — FAR BELOW JAN RECORD', trend: '↔️', risk: 'MEDIUM' },
    { country: 'Zambia', flag: '🇿🇲', primary: 'Copper', exposure: 'VERY HIGH', gdpShare: '12%', revenueShare: '70%', price2026: '~$12,950/t (26 Oct, stale)', fiscalBreakeven: '$5.50/lb (est.)', breakevenNote: 'COPPER NOT RE-CHECKED SINCE 26 OCT', trend: '→', risk: 'MEDIUM' },
    { country: 'South Africa', flag: '🇿🇦', primary: 'Gold/Platinum', exposure: 'HIGH', gdpShare: '8%', revenueShare: '40%', price2026: '~$3,748/oz (4 Dec, stale)', fiscalBreakeven: '$1,600/oz (est.)', breakevenNote: 'FUEL INFLATION 45.2% — PETROL CUT R3.52/L DUE — RAND R17.45 (11 DEC)', trend: '↓', risk: 'MEDIUM' },
    { country: 'DRC', flag: '🇨🇩', primary: 'Cobalt/Copper/Gold', exposure: 'VERY HIGH', gdpShare: '35%', revenueShare: '70%', price2026: 'Cobalt not re-checked', fiscalBreakeven: 'N/A', breakevenNote: 'FRN ADVANCE ON UVIRA (7-8 DEC) — EBOLA STATUS NOT REFRESHED', trend: '↓', risk: 'CRITICAL' },
    { country: 'Egypt', flag: '🇪🇬', primary: 'Gas/Suez/Tourism', exposure: 'MEDIUM', gdpShare: '12%', revenueShare: '35%', price2026: 'EGP 54.15 (9 Nov, stale)', fiscalBreakeven: 'N/A', breakevenNote: 'POUND LEVEL NOT VERIFIED SINCE 9 NOV — CBE 17 DEC', trend: '→', risk: 'MEDIUM' },
  ],

  riskTable: [
    { country: 'DRC', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'FRN ADVANCE ON UVIRA (7-8 DEC) — CONTACT GROUP DEMANDS RWANDA WITHDRAW', color: '#ff3b3b' },
    { country: 'SUDAN', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'EGYPT BORDER BUILD-UP WARNING (7 DEC) — UNVERIFIED', color: '#ff3b3b' },
    { country: 'ETHIOPIA', cds: 550, delta: '+98', bond: '-5.4pts', fx: '-0.9%', signal: 'STATUS NOT REFRESHED', color: '#ff3b3b' },
    { country: 'SOUTH AFRICA', cds: 185, delta: '+18', bond: '+0.8pts', fx: '-6.4%', signal: 'CPI 5.4% — CORE 4.3% — FITCH OUTCOME UNCONFIRMED — RAND R17.45 (11 DEC)', color: '#f5a623' },
    { country: 'NIGERIA', cds: 350, delta: '+20', bond: '-1.0pts', fx: '-2.9%', signal: 'CBN HOLD 23% — NAIRA UNVERIFIED (1,394 SINGLE SOURCE)', color: '#f5a623' },
    { country: 'KENYA', cds: 205, delta: '+35', bond: '-1.9pts', fx: '0.0%', signal: 'SHILLING FLAT 129.96 (12 NOV) — CPI 7.3%', color: '#f5a623' },
    { country: 'EGYPT', cds: 0, delta: 'N/A', bond: 'N/A', fx: '-1%', signal: 'POUND LAST VERIFIED 54.15 (9 NOV) — CBE 17 DEC', color: '#f5a623' },
    { country: 'GAMBIA', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'BARROW THIRD TERM 39.3% — DARBOE CONCEDED', color: '#00c48c' },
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
    { date: 'Dec 4', NGN: 1394.12, GHS: 11.73, KES: 129.96, EGP: 54.15, ZAR: 17.42, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
    { date: 'Dec 11', NGN: 1394.12, GHS: 11.73, KES: 129.96, EGP: 54.15, ZAR: 17.45, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
  ],
}
