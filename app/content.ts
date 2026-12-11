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
  { country: 'South Africa', flag: '🇿🇦', fiscal: 40, fx: 64, debt: 46, political: 80, external: 64 },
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
    updated: 'December 10, 2026 (Thursday; NO verified African FX after early 4 Dec — all FX fields carry earlier values; Ebola, Ethiopia, oil NOT refreshed)',
    overallScore: riskIndexValue,
    trend: 'STABLE',
    drivers: ['Fed Hiked 25bp To 4.00-4.25% On 9 Dec (Unanimous 12-0, Second Hike Of 2026) And 17 Of 18 Officials See At Least Two More Hikes In 2027 — Dollar Jumped Then Gave Back The Whole Move During The Press Conference', 'Fitch Reviews South Africa 11 Dec (BB) After S&P Upgrade And Moody Hold; Egypt CBE 17 Dec; SARB 28 Jan', 'DRC: FRN Advance Toward Uvira And Rwanda-Burundi Tension (Last Verified 7-8 Dec); Sudan Border Build-Up Claims Unverified', 'No Verified African FX Since 4 Dec: Rand ~17.55, Naira Single-Source, Cedi 18 Nov, Shilling 12 Nov, Pound 9 Nov'],
    regions: [
      { region: 'East Africa', score: 96, trend: '→', color: '#ff3b3b' },
      { region: 'West Africa', score: 78, trend: '→', color: '#f5a623' },
      { region: 'North Africa', score: 78, trend: '→', color: '#f5a623' },
      { region: 'Southern Africa', score: 78, trend: '→', color: '#f5a623' },
      { region: 'Central Africa', score: 99, trend: '→', color: '#ff3b3b' },
    ]
  },

  sovereignAlerts: [
    { country: 'United States / Fed', flag: '🏦', alert: 'FED HIKES 25BP TO 4.00-4.25%, SIGNALS AT LEAST TWO MORE IN 2027; DOLLAR GAVE BACK ITS SPIKE. On 9 Dec the FOMC raised rates unanimously (12-0), the second hike of 2026 after 25bp in September, defying President Trump calls for cuts. Projections: 17 of 18 officials expect at least another half-point of hikes in 2027 (nine see two, eight see three); inflation is projected above target through 2028. Market reaction: the dollar jumped on a hawkish statement, then gave back the whole move as Chair Warsh spoke (DXY finished slightly lower; USD/CAD +0.31% was the weakest major versus the dollar); the 10-year yield closed near 4.96% (-5.5bp); stocks and gold recovered from early losses. Warsh said financial conditions have tightened since September and called for confidence that underlying inflation is moving to target. For African currencies the relevant points are that the dollar spike did not hold on the day, while the 2027 hiking path keeps US yields high. I have no verified African FX after the decision.', severity: 'HIGH', color: '#ff3b3b' },
    { country: 'South Africa', flag: '🇿🇦', alert: 'FITCH 11 DEC; RAND LAST SEEN 17.55 (4 DEC). Fitch (BB, upgraded from BB- in June) reviews South Africa tomorrow, after S&P raised rand debt to BBB- on 27 Nov and Moody kept Ba2 with a positive outlook. Q3 GDP grew 0.4% q/q (Q2 revised -0.1%) with mining -5.9%. The SARB held 7.25% on a 4-3 vote on 19 Nov; next MPC 28 Jan (RMB expects +25bp). A Fed that keeps hiking in 2027 narrows the rate differential and sustains rand pressure. No rand quote after early 4 Dec.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'DRC / Great Lakes', flag: '🇨🇩', alert: 'FRN ADVANCE TOWARD UVIRA; RWANDA-BURUNDI TENSION (LAST VERIFIED 7-8 DEC). Congolese army accuses the Kabila-led FRN of breaking the ceasefire near Uvira and Rwanda of planning an attack on Burundi (untested); the International Contact Group demanded the FRN halt and Rwanda withdraw; Burundi denies firing into Congo; no response from Rwanda or Kabila had been found. No newer verified update this cycle.', severity: 'CRITICAL', color: '#ff3b3b' },
    { country: 'Nigeria', flag: '🇳🇬', alert: 'CBN HELD 23% ON 24 NOV; NAIRA NOT VERIFIED AFTER 13 NOV. The only post-13 Nov naira quote I have is a single-source 1,394.12 on 24 Nov (interbank turnover down 82%); last verified NFEM 1,353.97 on 13 Nov. Dangote IPO allotment status not refreshed.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'Not Refreshed', flag: '⚠️', alert: 'AFRICAN FX, OIL, EBOLA, SUDAN, ETHIOPIA, SENEGAL, DANGOTE. Cedi 11.73 (18 Nov), shilling 129.96 (12 Nov), pound 54.15 (9 Nov). Ebola last verified Congo government 11,042 cases / 5,387 deaths (10 Nov). Sudan: army claim of about 10,000 RSF fighters near the Gedaref border and Egypt border warning are unverified (7 Dec). Oil last quotes $83-88 (24-27 Nov). Treat these fields as stale.', severity: 'LOW', color: '#00c48c' },
  ],

  featuredSignal: {
    title: 'FED HIKES TO 4.00-4.25%, SEES AT LEAST TWO MORE IN 2027 — DOLLAR GAVE BACK ITS SPIKE — FITCH SOUTH AFRICA TOMORROW — NO VERIFIED AFRICAN FX SINCE 4 DEC',
    body: 'December 10, 2026. The Fed raised rates 25bp to 4.00-4.25% unanimously on 9 Dec and 17 of 18 officials project at least two more hikes in 2027; the dollar jumped on the statement but gave back the whole move during Warsh press conference, and the 10-year yield closed near 4.96%. Fitch reviews South Africa on 11 Dec after S&P upgraded and Moody held; the rand was about 17.55 on 4 Dec. In eastern Congo the Kabila-led FRN pushed toward Uvira (last verified 7-8 Dec). I have no verified African FX after early 4 Dec; the naira, cedi, shilling and pound are 1 to 4 weeks old and Ebola, Sudan, Ethiopia and oil were not refreshed. 21 days to 31 Dec.',
    tag: 'DECEMBER 10 SIGNAL',
    color: '#f5a623',
    author: 'Lord Fiifi Quayle',
    date: 'December 10, 2026',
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
    { title: 'FED: HIKE DONE, 2027 PATH HAWKISH, DOLLAR REACTION FADED', body: 'The rate move was expected. The new information is the path: nearly all officials see at least two more hikes in 2027, with inflation above target through 2028. The dollar round-trip on the day suggests the market had already priced much of it. For African FX the question is whether the dollar stays flat after the first reaction; I have no post-decision African quotes.', icon: '🏦' },
    { title: 'FITCH 11 DEC', body: 'A third agency action on South Africa. Fitch is at BB after its June upgrade; S&P is at BBB- local and BB+ foreign; Moody is Ba2 positive. Any move from Fitch would complete the sequence; no change is also plausible given its June action.', icon: '🇿🇦' },
    { title: 'DRC: WATCH UVIRA', body: 'Last verified: FRN pushing toward Uvira, Contact Group calling for the FRN to halt and for Rwanda to withdraw, Burundi denying incursions. Verify before quoting any claim about Rwandan plans.', icon: '🇨🇩' },
    { title: 'WHAT IS STALE', body: 'All African FX after early 4 Dec, oil, Ebola, Sudan, Ethiopia, Senegal, Dangote allotment. Use dates in each field.', icon: '⚠️' },
  ],

  insight1: {
    title: 'THE FED DELIVERED THE HIKE EVERYONE EXPECTED AND THE DOLLAR ROUND-TRIPPED, WHICH IS A POSITIVE SURPRISE FOR EMERGING-MARKET CURRENCIES, BUT THE 2027 DOT PLOT IS HAWKISH',
    body: 'Markets read the statement as more hawkish than expected, then Warsh press conference calmed them: the dollar finished slightly lower, long yields fell and stocks and gold recovered. That pattern is what emerging-market holders wanted, since a dollar that fails to extend gains eases pressure on frontier currencies. The offset is the projection that nearly all officials expect at least two more hikes in 2027, with inflation above target through 2028 and 52% of PCE components running above 3%. Together that implies higher US rates for longer. South Africa, Ghana, Nigeria and Egypt all face the same backdrop; the difference between them will be local policy credibility and gold and oil prices.',
    conclusion: 'THE DOLLAR REACTION WAS BENIGN BUT THE US RATE PATH IS NOT. WATCH WHETHER AFRICAN CURRENCIES HOLD THEIR LEVELS OVER THE NEXT WEEK.',
  },

  insight2: {
    title: 'A DATA GAP IS ITSELF A RISK SIGNAL: THIS TERMINAL HAS NOT HAD A VERIFIED AFRICAN FX QUOTE SINCE EARLY 4 DEC, AND THE FED MOVE HAPPENED INSIDE THE GAP',
    body: 'The most important market event of the month, the Fed hike with a hawkish 2027 path, occurred after the last verified rand print (about 17.55 on 4 Dec). Any chart or score that shows the rand at 17.55 today is implicitly saying nothing changed. A good control is to refuse to display a number older than a set threshold as current: show the number with its date in grey, or show a dash. For daily use I would add an automatic stale flag when a quote is more than two trading days old.',
    conclusion: 'ADD A STALE-DATA FLAG IN THE UI SO OLD QUOTES ARE NEVER SHOWN AS CURRENT. UNTIL THEN, USE THE SOURCE DATES PRINTED IN EACH FIELD.',
  },

  brief: {
    week: '50',
    title: 'THURSDAY DECEMBER 10: FED HIKES TO 4.00-4.25% AND SEES TWO MORE IN 2027, FITCH SOUTH AFRICA TOMORROW, NO VERIFIED AFRICAN FX SINCE 4 DEC',
    body: 'The Fed raised rates 25bp to 4.00-4.25% unanimously on 9 Dec; 17 of 18 officials project at least two more hikes in 2027. The dollar jumped on the statement but gave back the whole move during the press conference; the 10-year yield closed near 4.96%. Fitch reviews South Africa on 11 Dec after S&P upgraded and Moody held; the rand was about 17.55 on 4 Dec. DRC: FRN advance toward Uvira and Rwanda-Burundi tension (last verified 7-8 Dec). No verified African FX after early 4 Dec; Ebola, Sudan, Ethiopia and oil not refreshed. 21 days to 31 Dec.',
  },

  fxRates: {
    NGN: '1,394.12',
    GHS: '11.73',
    KES: '129.96',
    EGP: '54.15',
    XOF: '587.40',
    ZAR: '17.55',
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
    { time: '09:30:00', signal: 'FX (NO VERIFIED AFRICAN QUOTES AFTER EARLY 4 DEC). ZAR ~17.55 (early Fri 4 Dec) | NGN 1,394.12 (24 Nov single source, UNVERIFIED; last NFEM 1,353.97 on 13 Nov) | STALE: GHS 11.73 (18 Nov), KES 129.96 (12 Nov), EGP 54.15 (9 Nov), ZMW 20.57 (29 Oct), UGX ~4,205 (22 Oct), XOF/XAF ~587.4, TZS 2,640, ETB ~161 | MAD, AOA, MZN unverified.', detail: 'MEDIUM', type: 'INFO', tag: 'FX UPDATE', country: 'AFRICA' },
    { time: '09:15:00', signal: 'FED (9 Dec). Funds rate raised 25bp to 4.00-4.25%, unanimous 12-0, second hike of 2026 (first was September to 3.75-4.00%). Projections: 17 of 18 see at least 2 more hikes in 2027 (9 see two, 8 see three); inflation above target through 2028; 52% of PCE components above 3%. Market: dollar spiked then reversed (DXY slightly lower on the day), 10-year ~4.96% (-5.5bp), stocks and gold recovered after early drops; Trump criticised the decision.', detail: 'HIGH', type: 'ALERT', tag: 'MARKET FLOW', country: 'AFRICA' },
    { time: '09:00:00', signal: 'SOUTH AFRICA. Fitch BB review 11 Dec. S&P BBB- local / BB+ foreign (27 Nov); Moody Ba2 positive. Q3 GDP +0.4% q/q; mining -5.9%. SARB 7.25% (4-3), next MPC 28 Jan; RMB expects +25bp.', detail: 'MEDIUM', type: 'INFO', tag: 'MACRO SIGNAL', country: 'ZAR' },
    { time: '08:45:00', signal: 'DRC (last verified 7-8 Dec). FRN advancing toward Uvira near Burundi; Congo army accuses Rwanda of planning a Burundi attack (untested); Contact Group demands FRN halt and Rwanda withdraw; Burundi denies firing into Congo.', detail: 'HIGH', type: 'ALERT', tag: 'SECURITY RISK', country: 'AFRICA' },
    { time: '08:30:00', signal: 'SUDAN/HORN (last verified 7 Dec). Egypt border build-up warning; army claim of ~10,000 RSF fighters near Gedaref unverified; Sudan accuses neighbours of backing RSF (denied).', detail: 'MEDIUM', type: 'ALERT', tag: 'SECURITY RISK', country: 'AFRICA' },
    { time: '08:15:00', signal: 'NIGERIA/GHANA/EGYPT/KENYA. Nigeria CBN MPR 23% (held 24 Nov). Ghana BoG policy rate 11% (cut 18 Nov). Egypt CBE 17 Dec. Kenya CPI 7.3% (Oct). All FX stale.', detail: 'LOW', type: 'INFO', tag: 'MACRO SIGNAL', country: 'NGN' },
    { time: '08:00:00', signal: 'NOT REFRESHED THIS CYCLE: Ebola (last Congo govt 11,042 cases / 5,387 deaths on 10 Nov), Ethiopia, Senegal, Dangote allotment, oil (last $83-88), gold after 4 Dec (~$3,748), all African FX after 4 Dec.', detail: 'LOW', type: 'INFO', tag: 'MARKET FLOW', country: 'AFRICA' },
    { time: '07:45:00', signal: 'SOURCE NOTES: Fed details from Reuters, Axios, Al Jazeera, Babypips and CNBC live coverage (9 Dec). Rand level approximate and time-stamped. Naira 1,393.12 single-source. Scores are computed from editorial component estimates; weights are proposals.', detail: 'LOW', type: 'INFO', tag: 'MARKET FLOW', country: 'AFRICA' },
  ],

  heatMap,

  currencyStress: [
    { code: 'NGN', country: 'Nigeria', rate: '1,394.12', change: '-2.9% vs 13 Nov (unverified)', stress: 'ELEVATED', ytd: '+3.5%', color: '#f5a623' },
    { code: 'GHS', country: 'Ghana', rate: '11.73', change: '-10.6% YTD (BoG, 18 Nov)', stress: 'MODERATE', ytd: '-10.6%', color: '#f5a623' },
    { code: 'KES', country: 'Kenya', rate: '129.96', change: 'flat 3 weeks (12 Nov)', stress: 'LOW', ytd: '—', color: '#00c48c' },
    { code: 'EGP', country: 'Egypt', rate: '54.15', change: 'last verified 9 Nov (stale)', stress: 'ELEVATED', ytd: '-12%', color: '#f5a623' },
    { code: 'ZAR', country: 'South Africa', rate: '17.55', change: '-7.0% since 10 Nov (4 Dec)', stress: 'HIGH', ytd: '—', color: '#ff3b3b' },
    { code: 'UGX', country: 'Uganda', rate: '4,205', change: '-6.6% 30d (22 Oct, stale)', stress: 'HIGH', ytd: '—', color: '#ff3b3b' },
    { code: 'ZMW', country: 'Zambia', rate: '20.57', change: '-9% 90d (29 Oct, stale)', stress: 'ELEVATED', ytd: '—', color: '#f5a623' },
    { code: 'XOF', country: 'WAEMU', rate: '587.40', change: 'EUR peg', stress: 'LOW', ytd: '—', color: '#00c48c' },
  ],

  elections: [
    { country: 'United States', flag: '🇺🇸', date: 'Fed Hiked 9 Dec — Two More Seen In 2027', type: 'Central Bank', risk: 'HIGH', note: 'Rates 4.00-4.25%. Dollar round-tripped on the day. 10-year ~4.96%.', color: '#ff3b3b' },
    { country: 'South Africa', flag: '🇿🇦', date: '11 Dec Fitch — 28 Jan SARB', type: 'Ratings / Growth', risk: 'MEDIUM', note: 'Q3 GDP +0.4%, mining -5.9%. S&P upgraded, Moody held.', color: '#f5a623' },
    { country: 'DRC / Burundi / Rwanda', flag: '🇨🇩', date: 'FRN Advance On Uvira (7-8 Dec)', type: 'Conflict', risk: 'CRITICAL', note: 'Contact Group demands FRN halt and Rwanda withdraw. Burundi denies incursions.', color: '#ff3b3b' },
    { country: 'Sudan / Egypt / Ethiopia', flag: '🇸🇩', date: 'Gedaref Border Build-Up Claims (7 Dec)', type: 'Conflict', risk: 'HIGH', note: 'Army claim of ~10,000 RSF fighters unverified.', color: '#ff3b3b' },
    { country: 'Egypt', flag: '🇪🇬', date: 'CBE 17 Dec', type: 'Central Bank', risk: 'LOW', note: 'Pound last verified 54.15 (9 Nov).', color: '#00c48c' },
    { country: 'Nigeria', flag: '🇳🇬', date: 'CBN Held 23% (24 Nov)', type: 'Central Bank / Politics', risk: 'MEDIUM', note: 'Naira unverified.', color: '#f5a623' },
    { country: 'Ebola Response', flag: '🦠', date: 'Status Not Refreshed', type: 'Public Health', risk: 'CRITICAL', note: 'Last: Congo govt 11,042 cases / 5,387 deaths (10 Nov).', color: '#ff3b3b' },
  ],

  debtMaturities: [
    { country: 'South Africa', flag: '🇿🇦', amount: 'Rand debt', instrument: 'S&P Local-Currency Rating', maturity: 'BBB- (27 NOV) — MOODY BA2 POSITIVE — FITCH BB REVIEW 11 DEC', risk: 'LOW', color: '#00c48c' },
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
    { country: 'Ghana', flag: '🇬🇭', primary: 'Gold/Oil/Cocoa', exposure: 'MEDIUM', gdpShare: '15%', revenueShare: '35%', price2026: '~$3,748/oz (4 Dec; recovered after Fed per reports)', fiscalBreakeven: '$1,800/oz (est.)', breakevenNote: 'GOLD WELL ABOVE EST. BREAKEVEN BUT FAR BELOW JAN RECORD', trend: '↔️', risk: 'MEDIUM' },
    { country: 'Zambia', flag: '🇿🇲', primary: 'Copper', exposure: 'VERY HIGH', gdpShare: '12%', revenueShare: '70%', price2026: '~$12,950/t (26 Oct, stale)', fiscalBreakeven: '$5.50/lb (est.)', breakevenNote: 'COPPER NOT RE-CHECKED SINCE 26 OCT', trend: '→', risk: 'MEDIUM' },
    { country: 'South Africa', flag: '🇿🇦', primary: 'Gold/Platinum', exposure: 'HIGH', gdpShare: '8%', revenueShare: '40%', price2026: '~$3,748/oz (4 Dec)', fiscalBreakeven: '$1,600/oz (est.)', breakevenNote: 'MINING -5.9% IN Q3 — RAND ~17.55 (4 DEC)', trend: '↓', risk: 'MEDIUM' },
    { country: 'DRC', flag: '🇨🇩', primary: 'Cobalt/Copper/Gold', exposure: 'VERY HIGH', gdpShare: '35%', revenueShare: '70%', price2026: 'Cobalt not re-checked', fiscalBreakeven: 'N/A', breakevenNote: 'FRN ADVANCE ON UVIRA — EBOLA STATUS NOT REFRESHED', trend: '↓', risk: 'CRITICAL' },
    { country: 'Egypt', flag: '🇪🇬', primary: 'Gas/Suez/Tourism', exposure: 'MEDIUM', gdpShare: '12%', revenueShare: '35%', price2026: 'EGP 54.15 (9 Nov, stale)', fiscalBreakeven: 'N/A', breakevenNote: 'POUND LEVEL NOT VERIFIED SINCE 9 NOV', trend: '→', risk: 'MEDIUM' },
  ],

  riskTable: [
    { country: 'DRC', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'FRN ADVANCE ON UVIRA (7-8 DEC) — CONTACT GROUP DEMANDS RWANDA WITHDRAW', color: '#ff3b3b' },
    { country: 'SUDAN', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'EGYPT BORDER BUILD-UP WARNING — RSF CLAIMS UNVERIFIED', color: '#ff3b3b' },
    { country: 'ETHIOPIA', cds: 550, delta: '+98', bond: '-5.4pts', fx: '-0.9%', signal: 'STATUS NOT REFRESHED', color: '#ff3b3b' },
    { country: 'SOUTH AFRICA', cds: 185, delta: '+18', bond: '+0.8pts', fx: '-7.0%', signal: 'FITCH 11 DEC — RAND ~17.55 (4 DEC) — FED PATH HAWKISH', color: '#f5a623' },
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
    { date: 'Dec 4', NGN: 1394.12, GHS: 11.73, KES: 129.96, EGP: 54.15, ZAR: 17.55, UGX: 4205.00, ZMW: 20.57, XOF: 587.40 },
  ],
}
