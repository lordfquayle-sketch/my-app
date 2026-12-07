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
    updated: 'December 7, 2026 (Monday; NO verified FX after early 4 Dec — all FX fields carry earlier values; Ebola, Sudan, Ethiopia NOT refreshed)',
    overallScore: riskIndexValue,
    trend: 'STABLE',
    drivers: ['Fed Meets 8-9 Dec — A 25bp Hike Was About 88% Priced On 4 Dec — Dollar Strength Is The Main Driver Of African FX', 'South Africa Q3 GDP +0.4% q/q (Q2 Revised To -0.1%), Mining -5.9% — Rand About 17.55 On 4 Dec — Fitch Reviews 11 Dec', 'Gambia: Barrow Wins Third Term With 39.3% (Darboe 34%, Conceded) — ECOWAS Observers Praise A Calm Vote', 'Gold About $3,748 (4 Dec) — Oil, Naira, Cedi, Shilling, Egypt Pound Not Refreshed'],
    regions: [
      { region: 'East Africa', score: 96, trend: '→', color: '#ff3b3b' },
      { region: 'West Africa', score: 78, trend: '↓', color: '#f5a623' },
      { region: 'North Africa', score: 78, trend: '→', color: '#f5a623' },
      { region: 'Southern Africa', score: 78, trend: '→', color: '#f5a623' },
      { region: 'Central Africa', score: 99, trend: '→', color: '#ff3b3b' },
    ]
  },

  sovereignAlerts: [
    { country: 'United States / Fed', flag: '🏦', alert: 'FED DECIDES 8-9 DEC; A 25BP HIKE WAS ABOUT 88% PRICED ON 4 DEC. This is the dominant external driver for African currencies: the dollar has been near a 22-month high and the rand, naira and other frontier currencies have weakened with it. I have no verified post-4 Dec market pricing, so confirm the odds before quoting them. A hawkish signal for 2027 would matter as much as the decision itself.', severity: 'HIGH', color: '#ff3b3b' },
    { country: 'South Africa', flag: '🇿🇦', alert: 'Q3 GDP +0.4% q/q, MINING DOWN 5.9%; RAND ABOUT 17.55; FITCH 11 DEC. Stats SA (2 Dec): the economy returned to growth in Q3 (+0.4% q/q) after a revised -0.1% in Q2, but mining fell 5.9% in the quarter. The rand was about 17.55 per dollar early on 4 Dec, down roughly 1% ahead of the US jobs report (Business Recorder). S&P upgraded rand debt to BBB- on 27 Nov; Moody kept Ba2 with a positive outlook; Fitch (BB) reviews on 11 Dec. SARB held 7.25% on a 4-3 vote on 19 Nov; next MPC 28 Jan. I have no quote after early 4 Dec.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'Gambia', flag: '🇬🇲', alert: 'BARROW WINS A THIRD TERM WITH 39.3%; DARBOE CONCEDES. The IEC declared Adama Barrow (NPP) the winner on 6 Dec with 309,774 votes (39.3%), ahead of Ousainou Darboe (UDP) with 272,222 (34%), in a seven-candidate field with 1,146,474 registered voters and 1,773 polling stations. Darboe conceded and congratulated Barrow; the ECOWAS observer mission praised turnout and calm. The outcome follows criticism over a broken two-term pledge, high prices and irregular migration. A plurality win without a majority threshold keeps legitimacy questions alive for the opposition.', severity: 'LOW', color: '#00c48c' },
    { country: 'Nigeria', flag: '🇳🇬', alert: 'CBN HELD 23% ON 24 NOV; NAIRA NOT VERIFIED AFTER 13 NOV. The only post-13 Nov naira quote I have is a single-source 1,394.12 on 24 Nov (interbank turnover down 82%); the last verified NFEM was 1,353.97 on 13 Nov. Dangote IPO allotment status not refreshed. Use the CBN NFEM close before quoting any naira level.', severity: 'MEDIUM', color: '#f5a623' },
    { country: 'Not Refreshed', flag: '⚠️', alert: 'EBOLA, SUDAN, ETHIOPIA, EGYPT FX, KENYA, GHANA, SENEGAL, OIL. Ebola last verified: Congo government 11,042 cases / 5,387 deaths on 10 Nov. Egypt pound 54.15 (9 Nov), cedi 11.73 (18 Nov), shilling 129.96 (12 Nov). Oil last quotes $83-88 (24-27 Nov). Headlines I did not verify: a boat capsizing off Mauritania with about 224 dead; a Swiss court reportedly raising the sentence of Gambian ex-minister Ousman Sonko to life. Treat these fields as stale.', severity: 'LOW', color: '#00c48c' },
  ],

  featuredSignal: {
    title: 'FED 8-9 DEC (HIKE ~88% PRICED ON 4 DEC) — SA Q3 GDP +0.4%, MINING -5.9%, RAND ~17.55 — GAMBIA: BARROW THIRD TERM 39.3% — FITCH 11 DEC',
    body: 'December 7, 2026. The Fed decides on 8-9 Dec with a 25bp hike about 88% priced as of 4 Dec; the dollar is the main driver of African FX. South Africa grew 0.4% in Q3 after a revised -0.1% in Q2, with mining down 5.9%, and the rand was about 17.55 early on 4 Dec; Fitch reviews on 11 Dec after S&P upgraded and Moody held. In The Gambia, Adama Barrow won a third term with 39.3% against 34% for Darboe, who conceded. Gold was about $3,748 on 4 Dec. I have no verified FX after early 4 Dec, and Ebola, Sudan, Ethiopia, oil and the naira, cedi, shilling and Egyptian pound were not refreshed. 24 days to 31 Dec.',
    tag: 'DECEMBER 7 SIGNAL',
    color: '#f5a623',
    author: 'Lord Fiifi Quayle',
    date: 'December 7, 2026',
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
    { title: 'FED 8-9 DEC', body: 'The hike itself was largely priced; the guidance for 2027 is the swing factor for the dollar and for emerging-market currencies. Watch the dot plot and any language on the pace of hikes.', icon: '🏦' },
    { title: 'SOUTH AFRICA: GROWTH BACK, MINING WEAK, FITCH 11 DEC', body: 'Q3 growth of 0.4% reversed Q2, but mining contracted 5.9%. A third agency action (Fitch) on 11 Dec would complete the sequence after S&P upgraded and Moody held. The rand tends to follow gold, platinum and the dollar more than ratings in the short run.', icon: '🇿🇦' },
    { title: 'GAMBIA: THIRD TERM, PLURALITY WIN', body: 'Barrow won 39.3% with the opposition conceding. Watch the post-election handling of a broken term-limit pledge and the 2020 draft constitution debate.', icon: '🗳️' },
    { title: 'WHAT IS STALE', body: 'All FX after early 4 Dec, oil, Ebola, Sudan, Ethiopia, Senegal, Dangote allotment, Moody and Fitch outcomes. Use the dates in each field.', icon: '⚠️' },
  ],

  insight1: {
    title: 'A BROAD DOLLAR MOVE, NOT AFRICAN NEWS, HAS DRIVEN FX FOR TWO MONTHS, SO THE FED MEETING IS THE KEY EVENT FOR THE TERMINAL',
    body: 'Since early November the rand has gone from about 16.4 to 17.5-17.7, the naira reportedly weakened, and gold fell from about $4,000 to below $3,500 before recovering to about $3,750. The common factor is a stronger dollar on expectations of Fed hikes, not events inside Africa. South African domestic news was positive (S&P upgrade, return to growth) yet the rand weakened. A Fed decision that signals a quicker pace in 2027 would extend the pressure, while a softer tone could reverse part of it. Countries with managed or tightly supervised exchange rates (Kenya, Egypt) have moved less.',
    conclusion: 'FOR THE NEXT WEEK, READ AFRICAN FX THROUGH THE DOLLAR AND THE FED RATHER THAN THROUGH LOCAL NEWS.',
  },

  insight2: {
    title: 'GAMBIA SHOWS A PATTERN: PLURALITY WINS, CONCEDED RESULTS AND BROKEN TERM-LIMIT PLEDGES CAN COEXIST WITH A CALM VOTE',
    body: 'Barrow won with 39.3% of the vote, 5.3 points ahead of Darboe, in a seven-candidate race where the opposition was split. Darboe conceded and ECOWAS observers praised the calm. That is a positive sign for stability, but the low winning share, the abandoned pledge not to seek a third term and the migration pressure behind the vote point to a mandate that depends on opposition fragmentation. Nothing in my sources indicates unrest after the result.',
    conclusion: 'A PEACEFUL VOTE AND A CONCEDED RESULT ARE POSITIVE; THE LOW VOTE SHARE AND THE BROKEN TERM-LIMIT PLEDGE ARE THE POLITICAL WEAKNESSES TO WATCH.',
  },

  brief: {
    week: '50',
    title: 'MONDAY DECEMBER 7: FED 8-9 DEC, SA Q3 GDP +0.4%, GAMBIA BARROW THIRD TERM, FITCH 11 DEC, FX NOT REFRESHED AFTER 4 DEC',
    body: 'The Fed decides on 8-9 Dec; a 25bp hike was about 88% priced on 4 Dec. South Africa grew 0.4% in Q3 (Q2 revised to -0.1%) with mining down 5.9%; the rand was about 17.55 early on 4 Dec; Fitch reviews on 11 Dec after S&P upgraded and Moody held. The Gambian IEC declared Barrow winner of a third term with 39.3% against 34% for Darboe, who conceded. Gold was about $3,748 on 4 Dec. No verified FX after early 4 Dec; naira, cedi, shilling, Egypt pound, oil, Ebola, Sudan and Ethiopia not refreshed. 24 days to 31 Dec.',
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
    { time: '09:30:00', signal: 'FX (NO VERIFIED QUOTES AFTER EARLY 4 DEC). ZAR ~17.55 (early Fri 4 Dec, -1% ahead of US jobs data) | NGN 1,394.12 (24 Nov single source, UNVERIFIED; last NFEM 1,353.97 on 13 Nov) | STALE: GHS 11.73 (18 Nov), KES 129.96 (12 Nov), EGP 54.15 (9 Nov), ZMW 20.57 (29 Oct), UGX ~4,205 (22 Oct), XOF/XAF ~587.4, TZS 2,640, ETB ~161 | MAD, AOA, MZN unverified.', detail: 'MEDIUM', type: 'INFO', tag: 'FX UPDATE', country: 'AFRICA' },
    { time: '09:15:00', signal: 'FED 8-9 DEC. 25bp hike ~88% priced on 4 Dec (confirm current pricing). Dollar near multi-month highs through November. Gold ~$3,748 (4 Dec; below $3,500 earlier in late November). Oil not refreshed (last quotes $83-88).', detail: 'HIGH', type: 'ALERT', tag: 'MARKET FLOW', country: 'AFRICA' },
    { time: '09:00:00', signal: 'SOUTH AFRICA. Q3 GDP +0.4% q/q; Q2 revised -0.1%; mining -5.9% in Q3 (Stats SA, 2 Dec). S&P BBB- local / BB+ foreign (27 Nov); Moody Ba2 positive kept; Fitch BB reviews 11 Dec. SARB 7.25% (4-3 hold), next MPC 28 Jan; RMB expects +25bp.', detail: 'MEDIUM', type: 'INFO', tag: 'MACRO SIGNAL', country: 'ZAR' },
    { time: '08:45:00', signal: 'GAMBIA (6 Dec). IEC: Barrow (NPP) 309,774 votes / 39.3%; Darboe (UDP) 272,222 / 34%; seven candidates; 1,146,474 registered; Darboe conceded; ECOWAS observers praised turnout and calm. Barrow in office since 2017; third term despite earlier pledge.', detail: 'LOW', type: 'INFO', tag: 'POLITICAL RISK', country: 'AFRICA' },
    { time: '08:30:00', signal: 'NIGERIA. CBN MPR 23% (held 24 Nov); inflation 14.06% (Oct). Naira after 13 Nov unverified. Dangote allotment status not refreshed.', detail: 'MEDIUM', type: 'INFO', tag: 'MACRO SIGNAL', country: 'NGN' },
    { time: '08:15:00', signal: 'GHANA/EGYPT/KENYA. Ghana: BoG 11% (cut 300bp 18 Nov), cedi 11.73 (18 Nov), CPI 5.5%. Egypt: CBE 17 Dec; pound 54.15 (9 Nov). Kenya: shilling 129.96 (12 Nov); CPI 7.3% (Oct).', detail: 'LOW', type: 'INFO', tag: 'MACRO SIGNAL', country: 'GHS' },
    { time: '08:00:00', signal: 'NOT REFRESHED THIS CYCLE: Ebola (last Congo govt 11,042 cases / 5,387 deaths on 10 Nov), Sudan, Ethiopia, Senegal, Dangote allotment, oil, all FX after 4 Dec. Unverified headlines: boat capsizing off Mauritania ~224 dead; Swiss court raising Ousman Sonko sentence to life.', detail: 'LOW', type: 'INFO', tag: 'MARKET FLOW', country: 'AFRICA' },
    { time: '07:45:00', signal: 'SOURCE NOTES: Fed odds from 4 Dec reporting. Rand level approximate and time-stamped. Naira 1,394.12 single-source. Scores are computed from editorial component estimates; weights are proposals.', detail: 'LOW', type: 'INFO', tag: 'MARKET FLOW', country: 'AFRICA' },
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
    { country: 'United States', flag: '🇺🇸', date: 'Fed 8-9 Dec — Hike Priced', type: 'Central Bank', risk: 'HIGH', note: 'A 25bp hike about 88% priced on 4 Dec. Guidance on 2027 is the swing factor.', color: '#ff3b3b' },
    { country: 'South Africa', flag: '🇿🇦', date: '11 Dec Fitch — 28 Jan SARB', type: 'Ratings / Growth', risk: 'MEDIUM', note: 'Q3 GDP +0.4%, mining -5.9%. S&P upgraded, Moody held.', color: '#f5a623' },
    { country: 'Gambia', flag: '🇬🇲', date: 'Barrow Third Term (6 Dec)', type: 'Presidential Election', risk: 'LOW', note: '39.3% vs 34%; Darboe conceded; ECOWAS observers praised calm.', color: '#00c48c' },
    { country: 'Egypt', flag: '🇪🇬', date: 'CBE 17 Dec', type: 'Central Bank', risk: 'LOW', note: 'Pound last verified 54.15 (9 Nov).', color: '#00c48c' },
    { country: 'Nigeria', flag: '🇳🇬', date: 'CBN Held 23% (24 Nov)', type: 'Central Bank / Politics', risk: 'MEDIUM', note: 'Election spending risk. Naira unverified.', color: '#f5a623' },
    { country: 'Ebola Response', flag: '🦠', date: 'Status Not Refreshed', type: 'Public Health', risk: 'CRITICAL', note: 'Last: Congo govt 11,042 cases / 5,387 deaths (10 Nov).', color: '#ff3b3b' },
    { country: 'Ethiopia', flag: '🇪🇹', date: 'Status Not Refreshed', type: 'Conflict', risk: 'CRITICAL', note: 'Last: drone strikes 25+ civilians 29-30 Oct.', color: '#ff3b3b' },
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
    { country: 'Ghana', flag: '🇬🇭', primary: 'Gold/Oil/Cocoa', exposure: 'MEDIUM', gdpShare: '15%', revenueShare: '35%', price2026: '~$3,748/oz (4 Dec)', fiscalBreakeven: '$1,800/oz (est.)', breakevenNote: 'GOLD WELL ABOVE EST. BREAKEVEN BUT FAR BELOW JAN RECORD', trend: '↔️', risk: 'MEDIUM' },
    { country: 'Zambia', flag: '🇿🇲', primary: 'Copper', exposure: 'VERY HIGH', gdpShare: '12%', revenueShare: '70%', price2026: '~$12,950/t (26 Oct, stale)', fiscalBreakeven: '$5.50/lb (est.)', breakevenNote: 'COPPER NOT RE-CHECKED SINCE 26 OCT', trend: '→', risk: 'MEDIUM' },
    { country: 'South Africa', flag: '🇿🇦', primary: 'Gold/Platinum', exposure: 'HIGH', gdpShare: '8%', revenueShare: '40%', price2026: '~$3,748/oz (4 Dec)', fiscalBreakeven: '$1,600/oz (est.)', breakevenNote: 'MINING -5.9% IN Q3 — RAND ~17.55', trend: '↓', risk: 'MEDIUM' },
    { country: 'DRC', flag: '🇨🇩', primary: 'Cobalt/Copper/Gold', exposure: 'VERY HIGH', gdpShare: '35%', revenueShare: '70%', price2026: 'Cobalt not re-checked', fiscalBreakeven: 'N/A', breakevenNote: 'EBOLA STATUS NOT REFRESHED (LAST 5,387 DEAD, 10 NOV)', trend: '↓', risk: 'CRITICAL' },
    { country: 'Egypt', flag: '🇪🇬', primary: 'Gas/Suez/Tourism', exposure: 'MEDIUM', gdpShare: '12%', revenueShare: '35%', price2026: 'EGP 54.15 (9 Nov, stale)', fiscalBreakeven: 'N/A', breakevenNote: 'POUND LEVEL NOT VERIFIED SINCE 9 NOV', trend: '→', risk: 'MEDIUM' },
  ],

  riskTable: [
    { country: 'SUDAN', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'STATUS NOT REFRESHED THIS CYCLE', color: '#ff3b3b' },
    { country: 'DRC', cds: 0, delta: 'N/A', bond: 'N/A', fx: 'N/A', signal: 'EBOLA LAST 5,387 DEAD (10 NOV) — NOT REFRESHED', color: '#ff3b3b' },
    { country: 'ETHIOPIA', cds: 550, delta: '+98', bond: '-5.4pts', fx: '-0.9%', signal: 'STATUS NOT REFRESHED — DRONE WAR', color: '#ff3b3b' },
    { country: 'SOUTH AFRICA', cds: 185, delta: '+18', bond: '+0.8pts', fx: '-7.0%', signal: 'Q3 GDP +0.4% — RAND ~17.55 (4 DEC) — FITCH 11 DEC', color: '#f5a623' },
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
