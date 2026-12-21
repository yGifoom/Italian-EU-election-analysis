"use strict";

(() => {
  // =========================================================================
  // Color-Blind-Safe Palette (Okabe-Ito + Cividis / Blue-Gold)
  // =========================================================================
  const PARTY_COLORS = {
    LEGA: "#009e73",
    PD: "#d55e00",
    M5S: "#e6b800",
    FI: "#56b4e9",
    FDI: "#005a9c",
    SVP: "#aa3377",
    PEU: "#7f8c8d",
    EV: "#6b8e78",
    SIN: "#8c6d62",
    OTHER: "#8b95a1",
  };

  const PARTY_NAMES = {
    LEGA: "Lega",
    PD: "Partito Democratico",
    M5S: "Movimento 5 Stelle",
    FI: "Forza Italia",
    FDI: "Fratelli d'Italia",
    SVP: "SVP",
    PEU: "+Europa",
    EV: "Europa Verde",
    SIN: "La Sinistra",
    OTHER: "Other lists",
  };

  const MAJOR_PARTIES = ["LEGA", "PD", "M5S", "FI", "FDI"];

  // =========================================================================
  // Complete Bilingual Dictionary (English & Italian)
  // =========================================================================
  const I18N = {
    en: {
      pageTitle: "Italy at the 2019 European Polls · Interactive Study Explorer",
      navBack: "← Repository & notebooks",
      headerEyebrow: "Italian European Elections · 26 May 2019 · All 7,915 Municipalities",
      cbBadge: "Color-blind safe palette",
      cbTitle: "Categorical palette uses Okabe–Ito hues; continuous scales use perceptually uniform Blue–Gold / Viridis ramps with no red-green contrasts.",
      heroTitle: "Candidate Strategies & Representation",
      heroSubtitle: "Click any region on the map of Italy to zoom into every municipality, or toggle study layers to explore party votes, local-born representation, seat waivers in Parliament, and towny candidates.",
      statVotersVal: "27.65M",
      statVotersLbl: "Voters (7,915 comuni)",
      statPrefsVal: "13.03M",
      statPrefsLbl: "Candidate preferences",
      statMepsLbl: "Elected people → MEPs",
      statZeroLbl: "Regions with 0 native MEPs",

      viewParty: "Party Vote",
      viewLocal: "Born Local?",
      viewParliament: "Elected → Parliament",
      viewTowny: "Towny Candidates",
      viewEngagement: "Preferences & Turnout",
      searchPlaceholder: "Search comune, region, or MEP…",
      nationalLayer: "National layer",
      granRegions: "Regions (20)",
      granProvinces: "Provinces (107)",
      granColleges: "Colleges (5)",
      collegeBorders: "College borders",
      collegeBordersTitle: "Toggle the 5 EU electoral college borders",
      backToItaly: "← Back to Italy",
      loadingMunis: "Loading municipalities…",
      loadingDataset: "Loading dataset…",
      preparingData: "Preparing 2019 European election study data…",

      hintRegions: "Click any region to zoom into its municipalities",
      hintProvinces: "Click province to inspect · Double-click for region",
      hintColleges: "Click any college to inspect its seats",
      hintInRegion: "Click any municipality · Neighbor switches region",

      otherLists: "Other lists",
      italy: "Italy",
      italyAllRegions: "Italy (All 20 Regions)",
      collegeWord: "College",
      collegeAbbr: "College",
      colNames: { 1: "North-West", 2: "North-East", 3: "Central", 4: "South", 5: "Islands" },
      colShort: { 1: "NW", 2: "NE", 3: "Ctr", 4: "Sth", 5: "Isl" },
      colCols: ["I · NW", "II · NE", "III · Ctr", "IV · Sth", "V · Isl"],

      statusLabels: {
        0: "Not elected",
        1: "Elected & seated",
        2: "Elected · waived seat",
        3: "Replacement · seated",
      },
      mepStatusLabels: {
        elected_seated: "Elected & seated",
        waived_all: "Waived all 5 seats",
        multi_waived_partial: "Took 1 seat · waived others",
        replacement_seated: "Replacement MEP · seated",
      },

      // Subcontrols
      subShowOnMap: "Show on map",
      subWinningParty: "Winning Party",
      subMargin: "Margin Over #2 (%)",
      subMetric: "Metric",
      subWinReg: "#1 Candidate Born in Region",
      subPrefCol: "% Local-Born Preferences",
      subParty: "Party",
      allParties: "All Parties",
      subRepLens: "Representation lens",
      subBirthplaces: "MEP Birthplaces (Slide 30)",
      subRetention: "Elected → Seated Retention",
      subEffective: "Seated MEP Share of Voters",
      subTownyLens: "Towny lens",
      subNonElected: "Non-Elected Prefs (Slide 18)",
      subNonMep: "Non-Parliament Prefs",
      subDomination: "Local #1 Domination",
      subParticipation: "Participation",
      subPrefRate: "Preferences per 100 Votes",
      subTurnout: "Voter Turnout (%)",

      // Legends
      legPartyTitle: "Winning Party List (Okabe–Ito Palette)",
      legPartyNote: "Colors verified distinguishable under protanopia, deuteranopia, and tritanopia.",
      legMarginTitle: "Victory Margin (#1 minus #2 party)",
      legMarginTicks: ["0% (tie)", "20%", "40%+ landslide"],
      legMarginNote: "Share of valid list votes separating the 1st and 2nd place parties.",
      legLocalBinTitle: (p) => `Most-Voted Candidate Born in Region? · ${p}`,
      legLocalBinYes: "Yes — born in this region",
      legLocalBinNo: "No — outsider / national leader",
      legLocalBinNone: "No preferences cast",
      legLocalBinNote: "Directly reproduces Presentation Slides 22–24 at municipality resolution.",
      legLocalContRegTitle: (p) => `% Municipalities Where #1 Candidate Born in Region (${p})`,
      legLocalContPrefRegTitle: (p) => `% of Preferences Going to Candidates Born in Region (${p})`,
      legLocalContPrefColTitle: (p) => `% of Preferences Going to Candidates Born in College (${p})`,
      legLocalContTicks: ["0% (outsiders)", "50%", "100% (local)"],
      legLocalContNoteIn: "Click any municipality to see its top candidate's birthplace.",
      legLocalContNoteOut: "Click a region to inspect every municipality's binary local-vs-outsider map.",
      legBpMuniTitle: "Municipalities Producing Seated MEPs",
      legBpHome: "Seated MEP (home college)",
      legBpOther: "Seated MEP (other college)",
      legBpWaived: "Elected, waived all seats",
      legBpZero: "0 MEPs born here",
      legBpMuniNote: "Click highlighted municipalities or circles to inspect each MEP born there.",
      legBpNatTitle: "Seated MEPs Born in Area (76 Total · Slide 30)",
      legBpNatZero: "0 MEPs born (6 regions!)",
      legBpNatBubble: "Birthplace city bubble",
      legBpNatTicks: ["1 MEP", "5 MEPs", "15 (Lombardia)"],
      legBpNatNote: "Sardegna, Calabria, Basilicata, Abruzzo, Umbria & Valle d'Aosta had 0 native-born MEPs.",
      legRetTitle: "Elected → Actually Seated Retention (%)",
      legRetTicks: ["25% (heavy waivers)", "55%", "85%+ retained"],
      legRetNote: "Share of preferences for officially elected (E) candidates that went to someone who actually took that college's seat rather than waiving it.",
      legEffTitle: "Preferences to Seated College MEPs ÷ Voters",
      legEffTicks: ["0%", "20%", "40%+"],
      legEffNote: "Nationally, 76 actual MEPs entered Parliament backed by 5.26M preferences out of 27.65M voters.",
      legTwNeTitle: "Preferences to Non-Elected Candidates (Slide 18)",
      legTwNeTicks: ["20% (Lombardia)", "50%", "75%+ (Nuoro / VdA)"],
      legTwNeNote: "Higher = more preferences cast for candidates who did not win election (CODTIPOELETTO = N).",
      legTwNmTitle: "Preferences to Candidates Who Never Entered Parliament",
      legTwNmTicks: ["35%", "60%", "85%+"],
      legTwNmNote: "Includes both non-elected candidates AND leaders who waived all seats (Salvini, Meloni).",
      legTwDomTitle: "Local #1 Candidate Domination Share",
      legTwDomTicks: ["5%", "25%", "50%+ single-candidate sweep"],
      legTwDomNote: "Share of all preferences in the area captured by its single most-voted candidate.",
      legEngPrefTitle: "Candidate Preferences per 100 Valid List Votes",
      legEngPrefTicks: ["15 (low)", "55", "105+ (Sicilia)"],
      legEngPrefNote: "Voters could cast up to 3 candidate preferences per ballot (values above 100 mean >1 preference per voter on average).",
      legEngTurnTitle: "Voter Turnout (% of Eligible Electors)",
      legEngTurnTicks: ["35%", "55%", "75%+"],
      legEngTurnNote: "National turnout on 26 May 2019: 56.1% (27.65M voters out of 49.30M eligible).",

      // Tooltips & Labels
      comuniWord: "comuni",
      seatsWord: "EU Parliament seats",
      votersPerSeat: "voters/seat",
      ttWinner: "Winner",
      ttWinningList: "Winning list",
      ttLeadOver2: "Lead over #2",
      ttMarginOver2: "Margin over #2",
      ttValidVotes: "Valid votes",
      ttTurnout: "Turnout",
      ttVoters: "Voters",
      ttComuniLocal1: "Comuni w/ local #1",
      ttPrefsColBorn: "Prefs to college-born",
      ttPrefsRegBorn: "Prefs to region-born",
      ttSeatedBornHere: "Seated MEPs born here",
      ttElectedBornHere: "Initially elected (E) born here",
      ttRet: "Elected → Seated retention",
      ttWaivedPrefs: "Waived elected prefs",
      ttEffVoter: "Seated MEP prefs / voters",
      ttEffPref: "Seated MEP prefs / total prefs",
      ttNonElected: "Non-elected prefs (Slide 18)",
      ttNonParl: "Non-Parliament prefs",
      ttTopNonElected: "Top non-elected",
      ttPrefRate: "Prefs per 100 votes",
      ttTotPrefs: "Total preferences",
      ttCand1: "#1 Candidate",
      ttBornIn: "Born in",
      ttSameReg: "Same region",
      ttOutReg: "Outside region",
      ttLocalShare: "Local-born pref share",
      ttNoPrefsParty: "No preferences cast for this party",
      ttStatus: "Status",
      ttDomShare: "#1 Domination share",
      ttMepsList: "MEPs",
      ttMore: (n) => ` +${n} more`,

      // Inspector
      eyebrowRegion: "Region",
      eyebrowProvince: "Province",
      eyebrowCollege: "Electoral College",
      eyebrowNational: "National Overview",
      eyebrowMuni: (pr, sg) => `Municipality · ${pr} (${sg})`,
      natSubtitle: "26 May 2019 European Parliament Election · 7,915 municipalities · 76 seats",
      regSubtitle: (colCode, colName, seats, mc) => `${colCode} · ${colName} College (${seats} seats) · ${mc} municipalities`,
      provSubtitle: (regName, mc) => `${regName} · ${mc} municipalities`,
      colSubtitle: (itName, seats, vps) => `${itName} · ${seats} EU Parliament seats · ~${vps} voters/seat`,
      muniSubtitle: (regName, vv, pf) => `${regName} · ${vv} valid list votes · ${pf} candidate preferences`,
      zoomRegionBtn: (regName) => `Zoom into ${regName} municipalities →`,
      backToRegionBtn: (regName) => `← Back to ${regName}`,
      kpiWinningList: "Winning list",
      kpiLeadOver: (p) => `Lead over ${p}`,
      kpiValidVotes: "Valid list votes",
      kpiTurnoutVoters: (v) => `Turnout (${v} voters)`,
      kpiComuniLocal: (p) => `Comuni where #1 born in region (${p})`,
      kpiMunisLocal: "Municipalities with local #1",
      kpiPrefsColBorn: "Prefs to college-born candidates",
      kpiPrefsRegBorn: "Prefs to region-born candidates",
      kpiMepsBornArea: (mc) => `Actual seated MEPs born here (${mc} comuni)`,
      kpiMepsHomeCol: "Born here & representing home college",
      kpiElectedToSeated: "Elected (E) prefs → actually seated here",
      kpiEffMepVoter: "Seated MEP prefs ÷ total voters",
      kpiTwNonElected: "Prefs to non-elected (Slide 18)",
      kpiTwNonParl: "Prefs to non-Parliament candidates",
      kpiTwDom: "Single #1 candidate share",
      kpiTotPrefs: "Total candidate preferences",
      kpiPrefRate: "Preferences per 100 valid votes",
      kpiTurnout: "Voter turnout",
      kpiElectors: "Eligible electors",
      kpiMuniMepsBorn: "Seated MEPs born in this comune",
      kpiMuniRet: "Elected (E) prefs → actually seated",
      kpiMuniMepPref: "All prefs → seated college MEPs",
      kpiMuniMepVoter: "Seated MEP prefs ÷ voters",
      kpiMuniLocalQ: (regName) => `#1 born in ${regName}?`,
      kpiMuniLocalYes: "Yes (Local)",
      kpiMuniLocalNo: "No (Outsider)",
      kpiMuniBirth1: "Birthplace of #1 candidate",
      kpiMuniPrefsCast: "Total preferences cast",
      kpiMuniDom: "#1 candidate share of town prefs",
      kpiMuniWinner: (mg) => `Winner (+${mg} margin)`,
      kpiMuniTurnout: (vo, el) => `Turnout (${vo} / ${el})`,
      kpiMuniRetShort: "Elected → seated retention",

      secLeadingLists: "Leading Party Lists",
      secPartyShares: "Party Vote Shares",
      secTopCands: "Top Voted Candidates",
      secTopCandsArea: "Top Candidates in Area",
      secMostPrefCands: "Most Preferred Candidates",
      secTopCandsMuni: "Top Voted Candidates in Municipality",
      secLocalByParty: "Local #1 Candidate Share by Party (Slides 22–24)",
      secElectedSplit: "Elected Candidates → Who Actually Took the Seat",
      secBornHere: (n) => `Elected & Seated MEPs Born Here (${n})`,
      secBornInMuni: (n) => `Elected / Seated MEPs Born in ${n}`,
      seatedInCollegeLbl: "Seated in college:",
      waivedSeatLbl: "Waived seat:",
      bornInRegionBadge: "Born in region",
      bornPrefix: "Born:",
      bornInPrefix: "Born in",
      seatedInColMeta: (code) => `Seated in College ${code}`,
      waivedAllMeta: "Waived all 5 colleges",
      prefsWord: "prefs",
      zeroMepsCallout: "<strong>0 native-born MEPs.</strong> No elected candidate who took a seat in the 2019–2024 European Parliament was born in this area.",
      whyGapCallout: "<strong>Why the gap?</strong> In 2019, Lega (Salvini, born in Milan) and Fratelli d'Italia (Meloni, born in Rome) ran their national leaders in all 5 colleges, pushing native-born #1 rates down sharply outside their home regions—while M5S and PD drew mostly local winners.",
      natBornCallout: (mb, eb, zLen, zList) => `<strong>${mb} seated MEPs</strong> and <strong>${eb} initially elected leaders</strong> were born across Italy (${zLen} regions had 0: ${zList}). Click any region or orange birthplace bubble on the map to list its MEPs.`,
      topNeAreaCallout: (name, party, prefs, share) => `<strong>Top non-elected candidate here:</strong> ${name} (${party}) won <strong>${prefs} preferences</strong> (${share} of all preferences in this area) without obtaining a seat.`,
      topNeMuniCallout: (muni, name, party, birth, prefs, share) => `<strong>Top non-elected candidate in ${muni}:</strong> ${name} (${party}, born in ${birth}) received <strong>${prefs} preferences</strong> (${share} of the town's preferences).`,
      townyTakeawayCallout: "<strong>Study takeaway:</strong> Even in regions with huge non-elected preference shares (like Sardinia at 66.1% non-elected / 81.8% non-MEP and Valle d'Aosta at 67.3%), preferences fragment across dozens of local contenders and rarely shift seat totals.",

      // Search
      searchTagRegion: "Region",
      searchTagMep: "MEP",
      searchTagWaived: "Waived",
      searchTagComune: "Comune",
      searchSubMunis: (n) => `${n} municipalities`,
      searchSubMep: (party, city, prefs) => `${party} · Born ${city} · ${prefs} prefs`,
      searchEmpty: "No matching region, MEP, or municipality.",

      // Study Deck
      studyDeckTitle: "Explore Every Finding from the Study",
      studyDeckSubtitle: "Interactive charts reproducing all four research questions from the presentation—click MEPs, switch years, and compare party strategies.",
      tabLeaders: "I. Leaders & Seat Waivers",
      tabTowny: "II. Towny Candidates & Local Impact",
      tabRep: "III. Trends & College Representation",
      tabWhy: "IV. Polarization, Search & Conclusions",

      ch1TmTitle: "Before vs. After Seat Waivers: Who Actually Entered Parliament?",
      ch1TmDesc: "Tile area is proportional to candidate preferences. Toggle between the <strong>65 people initially elected</strong> (7.50M preferences) and the <strong>76 MEPs who actually took seats</strong> (5.26M preferences) after Salvini (2.36M) and Meloni (490k) waived all 5 colleges. Click any candidate to locate their birthplace on the map.",
      tmBtnElected: "Initially Elected (65 people · 7.50M prefs)",
      tmBtnSeated: "Actually Seated in Parliament (76 MEPs · 5.26M prefs)",
      tmTagWaived: " · WAIVED",
      tmTagRepl: " · REPL.",
      tmTipTotal: "Total preferences (all colleges)",
      tmTipSeated: "Seated college preferences",
      tmTipClick: "Locate birthplace on Italy map",
      tmTipClickKey: "Click",
      tmFootElected: "<strong>Striped tiles waived all 5 seats:</strong> Matteo Salvini (2.36M prefs, 58.6% of Lega) and Giorgia Meloni (490k prefs, 40.5% of FdI) never entered the EU Parliament. Switch to <em>Actually Seated</em> to see the 13 replacements step in.",
      tmFootSeated: "<strong>After seat waivers:</strong> Lega shrinks dramatically without Salvini's 2.36M block, and 13 replacement candidates (combined 509k prefs) take seats vacated by Salvini, Meloni, Berlusconi (South/Islands) and Bartolo (Central).",

      ch1StackTitle: "List Votes vs. Preferences & Leader Concentration",
      ch1StackDesc: "Comparison of total list votes, total candidate preferences, and the single #1 candidate's share across the 5 main parties (Slide 9).",
      stackLegVotes: "List votes",
      stackLegPrefs: "All preferences",
      stackLegTop1: "#1 candidate share (% of party prefs)",

      ch1IneqTitle: "Preference Inequality: Median vs. 50% Cumulative Threshold",
      ch1IneqDesc: "Candidates normalized against each party's top vote-getter (Slide 12). In Lega and SVP, a single leader alone crosses the 50% cumulative threshold (1.0).",
      ineqLegCands: "Candidates",
      ineqLegMed: "Median candidate",
      ineqLeg50: "50% cumulative preferences threshold",

      ch2SeatsTitle: "Seats Contributed by Non-Elected Candidates",
      ch2SeatsDesc: "Estimated seats per electoral college attributable to preferences cast for non-elected candidates (Slides 19–20). Values stay well below 1 seat in nearly every cell, showing towny candidates rarely sway seat totals.",
      smExclMeps: "Excl. MEPs",
      smAllNonElected: "All Non-Elected",
      smLowerBound: "Lower Bound (÷3)",
      tableParty: "Party",
      seatsMatrixNote: "Values show estimated equivalent EU seats = (preferences to non-elected candidates) ÷ (voters per seat in college). Lower bound divides by 3 since voters may cast up to 3 preferences per ballot.",

      ch2DomTitle: "Local Domination: Elected Candidates × 107 Provinces",
      ch2DomDesc: "Share of a province's total preferences won by individual candidates (Slides 15–17). Notice Salvini's nationwide band vs. sharp local spikes like Dorfmann (Bolzano), Ciocca (Pavia), and De Meo (Latina).",
      all5Colleges: "All 5 Colleges",
      domProvsInCol: (n, code) => `${n} Provinces in College ${code}`,
      domFoot: "Hover any cell to inspect exact share · Click to open its region on the map. Peak outliers: Dorfmann (Bolzano 45.7%), Salvini (nationwide band), Ciocca (Pavia 28.4%).",
      domTipProv: (p) => `Province: ${p}`,
      domTipShare: "Share of province preferences",
      domTipClick: "Open province's region on Italy map",

      ch3TsTitle: "20 Years of Italian European Elections (1999–2019)",
      ch3TsDesc: "Total list votes and candidate preferences have declined since 2004, while preferences going to native-college candidates spiked in 2014 (81%) before dropping back in 2019 (68%).",
      tsItaly: "Italy",
      colShort1: "NW",
      colShort2: "NE",
      colShort3: "Ctr",
      colShort4: "Sth",
      colShort5: "Isl",
      tsPeak: "2014 Peak",
      tsVotesWord: "votes",
      tsLegPref: "% Prefs to native-college candidates",
      tsLegCand: "% Candidates native to college",
      tsLegRatio: "Prefs/Votes",

      ch3NatTitle: "Native Representation by Party & College",
      ch3NatDesc: "Compare the share of <strong>preferences going to native-born candidates</strong> (Slide 26) vs. the share of <strong>party candidates native to the college</strong> (Slide 27) across 2019 and 2014.",
      nmPrefs: "Preferences",
      nmCands: "Candidates",
      natAllPartiesRow: "All Parties (Italy)",
      natMatrixNote: (pct) => `Notice Lega in 2019: 82% of candidates on the ballot were native to their college, yet only <strong>${pct}%</strong> of Lega preferences went to native candidates (30–38% outside North-West!) because Salvini absorbed votes nationwide.`,

      ch4ScatTitle: "Margin Between Top 2 Parties vs. Municipality Size",
      ch4ScatDesc: "Reproduces Slide 7 across the 5 colleges: northern municipalities show large Lega leads across town sizes, while southern & island races are tighter and more fragmented.",
      allShort: "All",
      scatAxis: "Voters in municipality (log scale) · Click any dot to open it on the map",

      ch4GtTitle: "Search Interest: Party Programs vs. Leader Personas",
      ch4GtDesc: "Google Trends search interest around election day, May 17–31, 2019 (digitized from Slide 33). Solid lines track party programs; dashed lines track leader searches (notice Meloni exceeding FdI's program).",
      gtElectionDay: "Election Day (May 26)",
      gtLegSolid: "Solid: Party program",
      gtLegDashed: "Dashed: Leader search (Salvini, Meloni, Berlusconi)",
      gtDateFmt: (d) => d.replace(" (Vote)", ""),

      conc1Num: "Conclusion I · Party Leaders",
      conc1Title: "Leaders lift minor candidates into Parliament",
      conc1Body: "By concentrating huge shares of preferences (Salvini 58.6% of Lega; Meloni 40.5% of FdI) and then waiving seats, national leaders secure European Parliament seats for lower-vote candidates—especially in right-wing lists.",
      conc2Num: "Conclusion II · Towny Candidates",
      conc2Title: "Local filler candidates rarely swing seat counts",
      conc2Body: "Even where non-elected preferences are highest (Sardinia 66.1% non-elected / 81.8% non-MEP; Valle d'Aosta 67.3%), votes split across many candidates and seldom contribute a full seat per college.",
      conc3Num: "Conclusion III · Representation",
      conc3Title: "Regional representation erodes—especially in the South",
      conc3Body: "Multi-college candidacies let parties win votes without fielding locally elected MEPs: 76 seated MEPs entered Parliament backed by 5.26M preferences out of 27.65M voters, and 6 of 20 regions had zero native-born MEPs.",
      conc4Num: "Conclusion IV · Why It Happens",
      conc4Title: "Voter attention gravitates toward party personas",
      conc4Body: "Pre-election search data indicates that for leader-centric parties, voters frequently look up the leader directly rather than the party program—creating an incentive to place secretaries at the top of every college ballot.",

      footerAuthors: `<strong>Study authors:</strong> Lorenzo Marinelli, Alessandro Romania &amp; Giovanni Santantonio · <a href="https://github.com/yGifoom/Italian-EU-election-analysis">Source code &amp; notebooks on GitHub</a>`,
      footerSources: `<strong>Primary datasets:</strong> Italian Ministry of the Interior (<a href="https://elezionistorico.interno.gov.it/">Eligendo Open Data</a>, European Elections 26 May 2019, 7,915 municipalities &amp; 1999–2019 historical series) and ISTAT (<a href="https://www.istat.it/">Limiti01012019_g</a> administrative boundaries, harmonized for early-2019 municipal mergers).`,
      loadErrorTitle: "Could not load election data",
    },

    it: {
      pageTitle: "Elezioni Europee 2019 in Italia · Esploratore Interattivo dello Studio",
      navBack: "← Repository e notebook",
      headerEyebrow: "Elezioni Europee in Italia · 26 Maggio 2019 · Tutti i 7.915 Comuni",
      cbBadge: "Palette accessibile (daltonismo)",
      cbTitle: "La palette categoriale usa tonalità Okabe–Ito; le scale continue usano rampe uniformi Blu–Oro / Cividis senza contrasti rosso-verde.",
      heroTitle: "Strategie di Candidatura e Rappresentanza",
      heroSubtitle: "Clicca su qualsiasi regione della mappa d'Italia per esplorare ogni singolo comune, oppure cambia vista per analizzare i voti ai partiti, i candidati nati nel territorio, le rinunce al seggio al Parlamento Europeo e i candidati «towny».",
      statVotersVal: "27,65M",
      statVotersLbl: "Votanti (7.915 comuni)",
      statPrefsVal: "13,03M",
      statPrefsLbl: "Preferenze espresse",
      statMepsLbl: "Eletti → Europarlamentari",
      statZeroLbl: "Regioni con 0 europarl. nativi",

      viewParty: "Voto ai Partiti",
      viewLocal: "Nati nel Territorio?",
      viewParliament: "Eletti → Parlamento",
      viewTowny: "Candidati Towny",
      viewEngagement: "Preferenze e Affluenza",
      searchPlaceholder: "Cerca comune, regione o europarl…",
      nationalLayer: "Livello nazionale",
      granRegions: "Regioni (20)",
      granProvinces: "Province (107)",
      granColleges: "Circoscrizioni (5)",
      collegeBorders: "Confini circoscrizioni",
      collegeBordersTitle: "Mostra o nascondi i confini delle 5 circoscrizioni europee",
      backToItaly: "← Torna all'Italia",
      loadingMunis: "Caricamento comuni…",
      loadingDataset: "Caricamento dati…",
      preparingData: "Preparazione dei dati delle Europee 2019…",

      hintRegions: "Clicca una regione per vedere tutti i suoi comuni",
      hintProvinces: "Clicca una provincia · Doppio clic per la regione",
      hintColleges: "Clicca una circoscrizione per esplorarne i seggi",
      hintInRegion: "Clicca un comune · Una regione vicina cambia vista",

      otherLists: "Altre liste",
      italy: "Italia",
      italyAllRegions: "Italia (tutte le 20 regioni)",
      collegeWord: "Circoscrizione",
      collegeAbbr: "Circ.",
      colNames: { 1: "Nord-Ovest", 2: "Nord-Est", 3: "Centro", 4: "Sud", 5: "Isole" },
      colShort: { 1: "NO", 2: "NE", 3: "Ctr", 4: "Sud", 5: "Isl" },
      colCols: ["I · NO", "II · NE", "III · Ctr", "IV · Sud", "V · Isl"],

      statusLabels: {
        0: "Non eletto",
        1: "Eletto e insediato",
        2: "Eletto · rinuncia",
        3: "Subentrato · insediato",
      },
      mepStatusLabels: {
        elected_seated: "Eletto e insediato",
        waived_all: "Rinunciato a tutti i 5 seggi",
        multi_waived_partial: "1 seggio preso · altri rinunciati",
        replacement_seated: "Subentrato · Europarlamentare",
      },

      // Subcontrols
      subShowOnMap: "Mostra sulla mappa",
      subWinningParty: "Partito vincente",
      subMargin: "Scarto sul 2° (%)",
      subMetric: "Metrica",
      subWinReg: "1° candidato nato in regione",
      subPrefCol: "% preferenze a candidati locali",
      subParty: "Partito",
      allParties: "Tutti i partiti",
      subRepLens: "Chiave di lettura",
      subBirthplaces: "Origine Europarlamentari (Slide 30)",
      subRetention: "Eletti → Effettivi in Parlamento",
      subEffective: "Quota Europarl. sui votanti",
      subTownyLens: "Analisi towny",
      subNonElected: "Preferenze a non eletti (Slide 18)",
      subNonMep: "Preferenze fuori dal Parlamento",
      subDomination: "Dominio del 1° candidato",
      subParticipation: "Partecipazione",
      subPrefRate: "Preferenze ogni 100 voti",
      subTurnout: "Affluenza (%)",

      // Legends
      legPartyTitle: "Lista più votata (Palette Okabe–Ito)",
      legPartyNote: "Colori verificati e distinguibili per protanopia, deuteranopia e tritanopia.",
      legMarginTitle: "Scarto tra 1° e 2° partito",
      legMarginTicks: ["0% (parità)", "20%", "40%+ distacco netto"],
      legMarginNote: "Differenza in punti percentuali sui voti validi di lista tra primo e secondo partito.",
      legLocalBinTitle: (p) => `Il candidato più votato è nato nella regione? · ${p}`,
      legLocalBinYes: "Sì — nato in questa regione",
      legLocalBinNo: "No — candidato esterno / leader nazionale",
      legLocalBinNone: "Nessuna preferenza espressa",
      legLocalBinNote: "Riproduce direttamente le Slide 22–24 della presentazione a livello comunale.",
      legLocalContRegTitle: (p) => `% Comuni in cui il 1° candidato è nato nella regione (${p})`,
      legLocalContPrefRegTitle: (p) => `% preferenze a candidati nati nella regione (${p})`,
      legLocalContPrefColTitle: (p) => `% preferenze a candidati nati nella circoscrizione (${p})`,
      legLocalContTicks: ["0% (esterni)", "50%", "100% (locali)"],
      legLocalContNoteIn: "Clicca un comune per vedere il luogo di nascita del candidato più votato.",
      legLocalContNoteOut: "Clicca una regione per vedere la mappa binaria locale/esterno di ogni comune.",
      legBpMuniTitle: "Comuni di nascita degli Europarlamentari",
      legBpHome: "Europarlamentare (propria circoscrizione)",
      legBpOther: "Europarlamentare (altra circoscrizione)",
      legBpWaived: "Eletto, ha rinunciato a tutti i seggi",
      legBpZero: "0 europarlamentari nati qui",
      legBpMuniNote: "Clicca i comuni evidenziati o i cerchi per vedere chi è nato lì.",
      legBpNatTitle: "Europarlamentari effettivi nati nell'area (76 totali · Slide 30)",
      legBpNatZero: "0 europarl. nati (6 regioni!)",
      legBpNatBubble: "Comune di nascita (dimensione = numero)",
      legBpNatTicks: ["1 europarl.", "5 europarl.", "15 (Lombardia)"],
      legBpNatNote: "Sardegna, Calabria, Basilicata, Abruzzo, Umbria e Valle d'Aosta hanno 0 europarlamentari nativi.",
      legRetTitle: "Trattenimento Eletti → Insediati in Parlamento (%)",
      legRetTicks: ["25% (molte rinunce)", "55%", "85%+ confermati"],
      legRetNote: "Quota di preferenze agli eletti (E) andata a chi ha realmente occupato il seggio di quella circoscrizione anziché rinunciarvi.",
      legEffTitle: "Preferenze agli Europarlamentari insediati ÷ Votanti",
      legEffTicks: ["0%", "20%", "40%+"],
      legEffNote: "In tutta Italia, i 76 europarlamentari effettivi rappresentano 5,26M di preferenze su 27,65M di votanti.",
      legTwNeTitle: "Preferenze a candidati non eletti (Slide 18)",
      legTwNeTicks: ["20% (Lombardia)", "50%", "75%+ (Nuoro / VdA)"],
      legTwNeNote: "Valori più alti = più preferenze assegnate a candidati non eletti (CODTIPOELETTO = N).",
      legTwNmTitle: "Preferenze a candidati mai entrati al Parlamento Europeo",
      legTwNmTicks: ["35%", "60%", "85%+"],
      legTwNmNote: "Include sia i non eletti sia i leader che hanno rinunciato a tutti i seggi (Salvini, Meloni).",
      legTwDomTitle: "Quota di dominio locale del 1° candidato",
      legTwDomTicks: ["5%", "25%", "50%+ dominio singolo"],
      legTwDomNote: "Percentuale di tutte le preferenze dell'area concentrata sul candidato più votato.",
      legEngPrefTitle: "Preferenze espresse ogni 100 voti validi di lista",
      legEngPrefTicks: ["15 (bassa)", "55", "105+ (Sicilia)"],
      legEngPrefNote: "Ogni elettore poteva esprimere fino a 3 preferenze (valori oltre 100 indicano in media >1 preferenza per voto).",
      legEngTurnTitle: "Affluenza alle urne (% sugli aventi diritto)",
      legEngTurnTicks: ["35%", "55%", "75%+"],
      legEngTurnNote: "Affluenza nazionale il 26 maggio 2019: 56,1% (27,65M votanti su 49,30M elettori).",

      // Tooltips & Labels
      comuniWord: "comuni",
      seatsWord: "seggi al Parlamento UE",
      votersPerSeat: "votanti/seggio",
      ttWinner: "Primo partito",
      ttWinningList: "Lista vincente",
      ttLeadOver2: "Scarto sul 2°",
      ttMarginOver2: "Scarto sul 2°",
      ttValidVotes: "Voti validi",
      ttTurnout: "Affluenza",
      ttVoters: "Votanti",
      ttComuniLocal1: "Comuni con 1° locale",
      ttPrefsColBorn: "Pref. a nati in circoscrizione",
      ttPrefsRegBorn: "Pref. a nati in regione",
      ttSeatedBornHere: "Europarlamentari nati qui",
      ttElectedBornHere: "Eletti (E) nati qui",
      ttRet: "Eletti → insediati nel seggio",
      ttWaivedPrefs: "Pref. ad eletti rinunciatari",
      ttEffVoter: "Pref. europarl. / votanti",
      ttEffPref: "Pref. europarl. / tot. pref.",
      ttNonElected: "Pref. a non eletti (Slide 18)",
      ttNonParl: "Pref. fuori dal Parlamento",
      ttTopNonElected: "1° non eletto",
      ttPrefRate: "Preferenze ogni 100 voti",
      ttTotPrefs: "Preferenze totali",
      ttCand1: "1° Candidato",
      ttBornIn: "Nato a",
      ttSameReg: "Stessa regione",
      ttOutReg: "Fuori regione",
      ttLocalShare: "Quota preferenze locali",
      ttNoPrefsParty: "Nessuna preferenza per questo partito",
      ttStatus: "Esito",
      ttDomShare: "Quota 1° candidato",
      ttMepsList: "Europarlamentari",
      ttMore: (n) => ` +altri ${n}`,

      // Inspector
      eyebrowRegion: "Regione",
      eyebrowProvince: "Provincia",
      eyebrowCollege: "Circoscrizione Elettorale",
      eyebrowNational: "Panoramica Nazionale",
      eyebrowMuni: (pr, sg) => `Comune · ${pr} (${sg})`,
      natSubtitle: "Elezioni Europee 26 maggio 2019 · 7.915 comuni · 76 seggi",
      regSubtitle: (colCode, colName, seats, mc) => `Circoscrizione ${colCode} · ${colName} (${seats} seggi) · ${mc} comuni`,
      provSubtitle: (regName, mc) => `${regName} · ${mc} comuni`,
      colSubtitle: (itName, seats, vps) => `${itName} · ${seats} seggi UE · ~${vps} votanti/seggio`,
      muniSubtitle: (regName, vv, pf) => `${regName} · ${vv} voti validi di lista · ${pf} preferenze`,
      zoomRegionBtn: (regName) => `Esplora i comuni di ${regName} →`,
      backToRegionBtn: (regName) => `← Torna a ${regName}`,
      kpiWinningList: "Lista vincente",
      kpiLeadOver: (p) => `Scarto su ${p}`,
      kpiValidVotes: "Voti validi di lista",
      kpiTurnoutVoters: (v) => `Affluenza (${v} votanti)`,
      kpiComuniLocal: (p) => `Comuni con 1° nato in regione (${p})`,
      kpiMunisLocal: "Comuni con 1° candidato locale",
      kpiPrefsColBorn: "Preferenze a nati in circoscrizione",
      kpiPrefsRegBorn: "Preferenze a nati nella regione",
      kpiMepsBornArea: (mc) => `Europarlamentari nati qui (${mc} comuni)`,
      kpiMepsHomeCol: "Nati qui e insediati nella propria circ.",
      kpiElectedToSeated: "Pref. agli eletti (E) → insediati qui",
      kpiEffMepVoter: "Pref. europarlamentari ÷ votanti",
      kpiTwNonElected: "Pref. a non eletti (Slide 18)",
      kpiTwNonParl: "Pref. a chi non entra in Parlamento",
      kpiTwDom: "Quota del singolo 1° candidato",
      kpiTotPrefs: "Preferenze totali ai candidati",
      kpiPrefRate: "Preferenze ogni 100 voti validi",
      kpiTurnout: "Affluenza elettorale",
      kpiElectors: "Elettori aventi diritto",
      kpiMuniMepsBorn: "Europarlamentari nati in questo comune",
      kpiMuniRet: "Pref. agli eletti (E) → insediati",
      kpiMuniMepPref: "Tutte le pref. → europarl. della circ.",
      kpiMuniMepVoter: "Pref. europarlamentari ÷ votanti",
      kpiMuniLocalQ: (regName) => `1° nato in ${regName}?`,
      kpiMuniLocalYes: "Sì (Locale)",
      kpiMuniLocalNo: "No (Esterno)",
      kpiMuniBirth1: "Luogo di nascita del 1° candidato",
      kpiMuniPrefsCast: "Preferenze espresse nel comune",
      kpiMuniDom: "Quota del 1° candidato nel comune",
      kpiMuniWinner: (mg) => `Vincente (+${mg} di scarto)`,
      kpiMuniTurnout: (vo, el) => `Affluenza (${vo} / ${el})`,
      kpiMuniRetShort: "Eletti → insediati nel seggio",

      secLeadingLists: "Principali Liste",
      secPartyShares: "Voti di Lista nel Comune",
      secTopCands: "Candidati più Votati",
      secTopCandsArea: "Candidati più Votati nell'Area",
      secMostPrefCands: "Candidati con più Preferenze",
      secTopCandsMuni: "Candidati più Votati nel Comune",
      secLocalByParty: "Quota 1° Candidato Locale per Partito (Slide 22–24)",
      secElectedSplit: "Candidati Eletti → Chi ha Davvero Preso il Seggio",
      secBornHere: (n) => `Eletti ed Europarlamentari Nati Qui (${n})`,
      secBornInMuni: (n) => `Eletti ed Europarlamentari Nati a ${n}`,
      seatedInCollegeLbl: "Insediati nella circ.:",
      waivedSeatLbl: "Rinuncia al seggio:",
      bornInRegionBadge: "Nato in regione",
      bornPrefix: "Nato a:",
      bornInPrefix: "Nato a",
      seatedInColMeta: (code) => `Insediato nella Circoscrizione ${code}`,
      waivedAllMeta: "Rinunciato a tutte le 5 circoscrizioni",
      prefsWord: "pref.",
      zeroMepsCallout: "<strong>0 europarlamentari nativi.</strong> Nessun candidato effettivamente entrato al Parlamento Europeo 2019–2024 è nato in questa zona.",
      whyGapCallout: "<strong>Perché questo divario?</strong> Nel 2019 Lega (Salvini, nato a Milano) e Fratelli d'Italia (Meloni, nata a Roma) hanno candidato i segretari nazionali in tutte e 5 le circoscrizioni, abbattendo la quota di primi candidati locali fuori dalla regione d'origine—mentre M5S e PD hanno eletto soprattutto candidati locali.",
      natBornCallout: (mb, eb, zLen, zList) => `<strong>${mb} europarlamentari effettivi</strong> e <strong>${eb} leader inizialmente eletti</strong> sono nati in Italia (${zLen} regioni ne hanno 0: ${zList}). Clicca una regione o un cerchio arancione sulla mappa per vedere i nomi.`,
      topNeAreaCallout: (name, party, prefs, share) => `<strong>Primo candidato non eletto qui:</strong> ${name} (${party}) ha ottenuto <strong>${prefs} preferenze</strong> (${share} delle preferenze nell'area) senza ottenere un seggio.`,
      topNeMuniCallout: (muni, name, party, birth, prefs, share) => `<strong>Primo candidato non eletto a ${muni}:</strong> ${name} (${party}, nato a ${birth}) ha ricevuto <strong>${prefs} preferenze</strong> (${share} delle preferenze del comune).`,
      townyTakeawayCallout: "<strong>Risultato dello studio:</strong> Anche nelle regioni con altissime preferenze ai non eletti (come Sardegna 66,1% non eletti / 81,8% non europarl. e Valle d'Aosta 67,3%), i voti si frammentano su decine di candidati locali e incidono pochissimo sui seggi.",

      // Search
      searchTagRegion: "Regione",
      searchTagMep: "Europarl.",
      searchTagWaived: "Rinuncia",
      searchTagComune: "Comune",
      searchSubMunis: (n) => `${n} comuni`,
      searchSubMep: (party, city, prefs) => `${party} · Nato a ${city} · ${prefs} pref.`,
      searchEmpty: "Nessuna regione, europarlamentare o comune trovato.",

      // Study Deck
      studyDeckTitle: "Esplora Tutti i Risultati dello Studio",
      studyDeckSubtitle: "Grafici interattivi che riproducono le quattro domande di ricerca della presentazione: clicca sugli europarlamentari, cambia anno e confronta le strategie dei partiti.",
      tabLeaders: "I. Leader e Rinunce",
      tabTowny: "II. Candidati Towny",
      tabRep: "III. Serie Storica (1999–2019)",
      tabWhy: "IV. Polarizzazione e Conclusioni",

      ch1TmTitle: "Prima e Dopo le Rinunce: Chi è Davvero Entrato al Parlamento Europeo?",
      ch1TmDesc: "L'area di ogni riquadro è proporzionale alle preferenze ricevute. Confronta le <strong>65 persone inizialmente elette</strong> (7,50M preferenze) con i <strong>76 europarlamentari effettivi</strong> (5,26M preferenze) dopo le rinunce di Salvini (2,36M) e Meloni (490k) in tutte le 5 circoscrizioni. Clicca un candidato per localizzarne il comune di nascita sulla mappa.",
      tmBtnElected: "Inizialmente Eletti (65 persone · 7,50M pref.)",
      tmBtnSeated: "Effettivi in Parlamento (76 europarl. · 5,26M pref.)",
      tmTagWaived: " · RINUNCIA",
      tmTagRepl: " · SUB.",
      tmTipTotal: "Preferenze totali (tutte le circ.)",
      tmTipSeated: "Preferenze nella circ. di elezione",
      tmTipClick: "Mostra luogo di nascita sulla mappa",
      tmTipClickKey: "Clic",
      tmFootElected: "<strong>I riquadri a righe hanno rinunciato a tutti i 5 seggi:</strong> Matteo Salvini (2,36M pref., 58,6% della Lega) e Giorgia Meloni (490k pref., 40,5% di FdI) non sono entrati al Parlamento Europeo. Passa a <em>Effettivi in Parlamento</em> per vedere subentrare i 13 sostituti.",
      tmFootSeated: "<strong>Dopo le rinunce:</strong> la Lega si ridimensiona nettamente senza il blocco da 2,36M di Salvini, e 13 candidati subentrati (509k preferenze in totale) occupano i seggi lasciati da Salvini, Meloni, Berlusconi (Sud/Isole) e Bartolo (Centro).",

      ch1StackTitle: "Voti di Lista vs. Preferenze e Concentrazione sul Leader",
      ch1StackDesc: "Confronto tra voti di lista totali, preferenze complessive e quota assorbita dal singolo 1° candidato nei 5 principali partiti (Slide 9).",
      stackLegVotes: "Voti di lista",
      stackLegPrefs: "Tutte le preferenze",
      stackLegTop1: "Quota 1° candidato (% pref. partito)",

      ch1IneqTitle: "Disuguaglianza delle Preferenze: Mediana vs. Soglia Cumulata del 50%",
      ch1IneqDesc: "Candidati normalizzati rispetto al più votato del partito (Slide 12). In Lega e SVP un solo leader basta da solo a superare il 50% delle preferenze totali (1.0).",
      ineqLegCands: "Candidati",
      ineqLegMed: "Mediana candidati",
      ineqLeg50: "Soglia 50% preferenze cumulate",

      ch2SeatsTitle: "Seggi Apportati dai Candidati Non Eletti",
      ch2SeatsDesc: "Stima dei seggi per circoscrizione riconducibili alle preferenze ai non eletti (Slide 19–20). Quasi ogni cella resta ben sotto 1 seggio, dimostrando che i candidati towny spostano raramente l'esito.",
      smExclMeps: "Escl. Europarl.",
      smAllNonElected: "Tutti i Non Eletti",
      smLowerBound: "Limite Inferiore (÷3)",
      tableParty: "Partito",
      seatsMatrixNote: "I valori stimano i seggi UE equivalenti = (preferenze ai non eletti) ÷ (votanti per seggio nella circoscrizione). Il limite inferiore divide per 3 poiché ogni scheda consente fino a 3 preferenze.",

      ch2DomTitle: "Dominio Locale: Candidati Eletti × 107 Province",
      ch2DomDesc: "Quota delle preferenze provinciali ottenuta dai singoli candidati (Slide 15–17). Si nota la fascia nazionale di Salvini rispetto a picchi strettamente locali come Dorfmann (Bolzano), Ciocca (Pavia) e De Meo (Latina).",
      all5Colleges: "Tutte le 5 Circ.",
      domProvsInCol: (n, code) => `${n} Province nella Circoscrizione ${code}`,
      domFoot: "Passa col mouse su una cella per la quota esatta · Clicca per aprire la regione sulla mappa. Picchi principali: Dorfmann (Bolzano 45,7%), Salvini (fascia nazionale), Ciocca (Pavia 28,4%).",
      domTipProv: (p) => `Provincia: ${p}`,
      domTipShare: "Quota preferenze provinciali",
      domTipClick: "Apri la regione della provincia sulla mappa",

      ch3TsTitle: "20 Anni di Elezioni Europee in Italia (1999–2019)",
      ch3TsDesc: "Voti validi e preferenze calano dal 2004, mentre le preferenze ai candidati nati nella circoscrizione toccano un picco nel 2014 (81%) per poi scendere al 68% nel 2019.",
      tsItaly: "Italia",
      colShort1: "NO",
      colShort2: "NE",
      colShort3: "Ctr",
      colShort4: "Sud",
      colShort5: "Isl",
      tsPeak: "Picco 2014",
      tsVotesWord: "voti",
      tsLegPref: "% Pref. a candidati nati nella circ.",
      tsLegCand: "% Candidati nati nella circ.",
      tsLegRatio: "Pref./Voti",

      ch3NatTitle: "Rappresentanza Nativa per Partito e Circoscrizione",
      ch3NatDesc: "Confronta la quota di <strong>preferenze a candidati nati nella circoscrizione</strong> (Slide 26) con la quota di <strong>candidati in lista nati nella circoscrizione</strong> (Slide 27) tra 2019 e 2014.",
      nmPrefs: "Preferenze",
      nmCands: "Candidati",
      natAllPartiesRow: "Tutti i Partiti (Italia)",
      natMatrixNote: (pct) => `Nota sulla Lega nel 2019: l'82% dei candidati in lista era nato nella propria circoscrizione, ma solo il <strong>${pct}%</strong> delle preferenze è andato a candidati nativi (30–38% fuori dal Nord-Ovest!) perché Salvini ha catalizzato voti ovunque.`,

      ch4ScatTitle: "Scarto tra i Primi 2 Partiti vs. Dimensione del Comune",
      ch4ScatDesc: "Riproduce la Slide 7 nelle 5 circoscrizioni: al Nord la Lega ottiene ampi margini in comuni di ogni dimensione, mentre al Sud e nelle Isole le sfide sono più serrate e frammentate.",
      allShort: "Tutte",
      scatAxis: "Votanti nel comune (scala log) · Clicca un punto per aprirlo sulla mappa",

      ch4GtTitle: "Interesse di Ricerca: Programmi di Partito vs. Leader",
      ch4GtDesc: "Ricerche Google Trends attorno al voto del 17–31 maggio 2019 (digitalizzate dalla Slide 33). Linee continue = programma del partito; tratteggiate = ricerche sul leader (Meloni supera il programma di FdI).",
      gtElectionDay: "Giorno del voto (26 mag)",
      gtLegSolid: "Continua: Programma del partito",
      gtLegDashed: "Tratteggiata: Ricerca leader (Salvini, Meloni, Berlusconi)",
      gtDateFmt: (d) => d.replace("May ", "").replace(" (Vote)", "") + " mag",

      conc1Num: "Conclusione I · Leader di Partito",
      conc1Title: "I leader trascinano in Parlamento candidati minori",
      conc1Body: "Concentrando quote enormi di preferenze (Salvini 58,6% della Lega; Meloni 40,5% di FdI) e rinunciando poi al seggio, i segretari nazionali garantiscono il Parlamento Europeo a candidati con basi locali ridotte—soprattutto nel centro-destra.",
      conc2Num: "Conclusione II · Candidati Towny",
      conc2Title: "I candidati riempi-lista locali spostano raramente i seggi",
      conc2Body: "Anche dove le preferenze ai non eletti sono altissime (Sardegna 66,1% non eletti / 81,8% non europarl.; Valle d'Aosta 67,3%), i voti si disperdono tra molti candidati e raramente raggiungono un intero seggio.",
      conc3Num: "Conclusione III · Rappresentanza",
      conc3Title: "La rappresentanza territoriale si indebolisce, specie al Sud",
      conc3Body: "Le pluricandidature consentono di raccogliere voti senza eleggere rappresentanti locali: i 76 europarlamentari effettivi corrispondono a 5,26M di preferenze su 27,65M di votanti, e 6 regioni su 20 non hanno alcun europarlamentare nativo.",
      conc4Num: "Conclusione IV · Perché Accade",
      conc4Title: "L'attenzione degli elettori converge sui leader",
      conc4Body: "I dati di ricerca pre-elettorali suggeriscono che nei partiti fortemente personalizzati gli elettori cercano spesso il leader più del programma—creando un forte incentivo a schierare i segretari in ogni circoscrizione.",

      footerAuthors: `<strong>Autori dello studio:</strong> Lorenzo Marinelli, Alessandro Romania &amp; Giovanni Santantonio · <a href="https://github.com/yGifoom/Italian-EU-election-analysis">Codice sorgente e notebook su GitHub</a>`,
      footerSources: `<strong>Fonti primarie:</strong> Ministero dell'Interno (<a href="https://elezionistorico.interno.gov.it/">Eligendo Open Data</a>, Elezioni Europee 26 maggio 2019, 7.915 comuni e serie storica 1999–2019) e ISTAT (<a href="https://www.istat.it/">Limiti01012019_g</a> confini amministrativi, armonizzati per le fusioni comunali del 2019).`,
      loadErrorTitle: "Impossibile caricare i dati elettorali",
    },
  };

  // Perceptually uniform, color-blind-safe sequential stops
  const RAMPS = {
    blue: ["#edf4f9", "#c2dced", "#7eb6d9", "#2b7cb3", "#0b3b66"],
    cividis: ["#f6ecc8", "#d7c37c", "#839fa8", "#2d6d8e", "#0c2d52"],
    tealAmber: ["#d55e00", "#e69f00", "#ede9da", "#56b4e9", "#005a9c"],
    warmGold: ["#fdf6e2", "#f5d782", "#e6a62e", "#cc6c0a", "#7a3300"],
  };

  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function interpRamp(rampKey, t) {
    const stops = RAMPS[rampKey] || RAMPS.blue;
    const clamped = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
    const scaled = clamped * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(scaled));
    const f = scaled - i;
    const c0 = hexToRgb(stops[i]);
    const c1 = hexToRgb(stops[i + 1]);
    const r = Math.round(c0[0] + (c1[0] - c0[0]) * f);
    const g = Math.round(c0[1] + (c1[1] - c0[1]) * f);
    const b = Math.round(c0[2] + (c1[2] - c0[2]) * f);
    return `rgb(${r},${g},${b})`;
  }

  function rampGradientCss(rampKey) {
    return `linear-gradient(90deg, ${(RAMPS[rampKey] || RAMPS.blue).join(", ")})`;
  }

  function contrastText(rgbOrHex) {
    let r, g, b;
    if (rgbOrHex.startsWith("#")) {
      [r, g, b] = hexToRgb(rgbOrHex);
    } else {
      const m = rgbOrHex.match(/\d+/g);
      [r, g, b] = m ? m.map(Number) : [255, 255, 255];
    }
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.57 ? "#16212c" : "#ffffff";
  }

  function detectInitialLang() {
    try {
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      if (urlLang === "it" || urlLang === "en") return urlLang;
      const saved = localStorage.getItem("italy_eu2019_lang");
      if (saved === "it" || saved === "en") return saved;
    } catch {
      // ignore storage restrictions
    }
    return "en";
  }

  // =========================================================================
  // Application State
  // =========================================================================
  const state = {
    lang: detectInitialLang(),
    summary: null,
    regionCache: new Map(),
    muniIndex: null,
    muniIndexLoading: false,

    view: "party",
    subModes: {
      party: "winner",
      local: "muni_win_reg",
      parliament: "birthplaces",
      towny: "non_elected",
      engagement: "pref_rate",
    },
    localParty: "ALL",
    granularity: "regions",
    showCollegeLines: false,

    activeRegionSlug: null,
    selectedMuniId: null,
    selectedProvCode: null,
    selectedCollegeId: null,
    selectedMepId: null,

    activeChapter: "leaders",
    treemapMode: "elected",
    seatsMatrixMode: "exclMepUpper",
    domCollege: "ALL",
    tsCollege: "ALL",
    nativeMetric: "pref",
    nativeYear: "2019",
    scatterCollege: "ALL",

    currentVB: [0, 0, 800, 960],
    vbAnimId: null,
  };

  function tr() {
    return I18N[state.lang] || I18N.en;
  }

  function partyLabel(code) {
    if (code === "OTHER") return tr().otherLists;
    return PARTY_NAMES[code] || code;
  }

  function collegeName(id) {
    return tr().colNames[id] || state.collegeById.get(id)?.name || "";
  }

  const fmtIntEn = new Intl.NumberFormat("en-US");
  const fmtIntIt = new Intl.NumberFormat("it-IT");
  function fmtInt(n) {
    return (state.lang === "it" ? fmtIntIt : fmtIntEn).format(n);
  }
  function fmtDec(v, d = 1) {
    const s = Number(v || 0).toFixed(d);
    return state.lang === "it" ? s.replace(".", ",") : s;
  }
  function fmtPct(v, d = 1) {
    return `${fmtDec(v, d)}%`;
  }
  function fmtShort(n) {
    if (n >= 1e6) return `${fmtDec(n / 1e6, 2)}M`;
    if (n >= 1e3) return `${fmtDec(n / 1e3, 1)}k`;
    return fmtInt(n);
  }

  function escHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeText(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase()
      .trim();
  }

  function applyStaticTranslations() {
    const t = tr();
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof t[key] === "string") el.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (typeof t[key] === "string") el.innerHTML = t[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (typeof t[key] === "string") el.setAttribute("placeholder", t[key]);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.dataset.i18nTitle;
      if (typeof t[key] === "string") el.setAttribute("title", t[key]);
    });

    document.querySelectorAll("#lang-switch .lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function setLanguage(lang) {
    if (lang !== "en" && lang !== "it") return;
    state.lang = lang;
    try {
      localStorage.setItem("italy_eu2019_lang", lang);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // ignore
    }
    applyStaticTranslations();
    updateMapHint();
    if (state.summary) {
      renderSubControls();
      renderBreadcrumbs();
      renderLegend();
      renderBaseLayer();
      renderInspector();
      renderActiveChapter();
    }
  }

  function updateMapHint() {
    const t = tr();
    if (state.activeRegionSlug) {
      els.hint.textContent = t.hintInRegion;
    } else if (state.granularity === "regions") {
      els.hint.textContent = t.hintRegions;
    } else if (state.granularity === "provinces") {
      els.hint.textContent = t.hintProvinces;
    } else {
      els.hint.textContent = t.hintColleges;
    }
  }

  // DOM refs
  const els = {
    svg: document.getElementById("italy-svg"),
    layerBase: document.getElementById("layer-base"),
    layerMunis: document.getElementById("layer-munis"),
    layerColOutline: document.getElementById("layer-colleges-outline"),
    layerOverlays: document.getElementById("layer-overlays"),
    layerLabels: document.getElementById("layer-labels"),
    breadcrumbs: document.getElementById("map-breadcrumbs"),
    btnBackItaly: document.getElementById("btn-back-italy"),
    btnCollegeLines: document.getElementById("btn-college-lines"),
    loader: document.getElementById("map-loader"),
    legend: document.getElementById("map-legend"),
    hint: document.getElementById("map-hint"),
    tooltip: document.getElementById("map-tooltip"),
    inspector: document.getElementById("inspector-pane"),
    submodeSlot: document.getElementById("submode-slot"),
    granularitySlot: document.getElementById("granularity-slot"),
    searchInput: document.getElementById("global-search"),
    searchClear: document.getElementById("search-clear"),
    searchDropdown: document.getElementById("search-dropdown"),
  };

  const SVG_NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  // =========================================================================
  // Data Loading
  // =========================================================================
  async function loadSummary() {
    const res = await fetch("data/italy_summary.json");
    if (!res.ok) throw new Error("Failed to load italy_summary.json");
    state.summary = await res.json();
    state.regionBySlug = new Map(state.summary.regions.map((r) => [r.slug, r]));
    state.collegeById = new Map(state.summary.colleges.map((c) => [c.id, c]));
    state.provByCode = new Map(state.summary.provinces.map((p) => [p.code, p]));
    state.mepById = new Map(state.summary.meps.map((m) => [m.id, m]));
  }

  async function loadRegionPack(slug) {
    if (state.regionCache.has(slug)) return state.regionCache.get(slug);
    els.loader.classList.add("visible");
    try {
      const res = await fetch(`data/regions/${slug}.json`);
      if (!res.ok) throw new Error(`Failed to load region ${slug}`);
      const pack = await res.json();
      pack.muniById = new Map(pack.municipalities.map((m) => [m.id, m]));
      state.regionCache.set(slug, pack);
      return pack;
    } finally {
      els.loader.classList.remove("visible");
    }
  }

  async function ensureMuniIndex() {
    if (state.muniIndex || state.muniIndexLoading) return;
    state.muniIndexLoading = true;
    try {
      const res = await fetch("data/muni_index.json");
      if (res.ok) state.muniIndex = await res.json();
    } finally {
      state.muniIndexLoading = false;
    }
  }

  // =========================================================================
  // SVG ViewBox Smooth Animation
  // =========================================================================
  function computeRegionViewBox(bbox) {
    const [x0, y0, x1, y1] = bbox;
    const w = Math.max(12, x1 - x0);
    const h = Math.max(12, y1 - y0);
    const padFactor = 0.16;
    let pw = w * (1 + padFactor * 2);
    let ph = h * (1 + padFactor * 2);
    const targetAspect = 800 / 960;
    if (pw / ph > targetAspect) {
      ph = pw / targetAspect;
    } else {
      pw = ph * targetAspect;
    }
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    return [cx - pw / 2, cy - ph / 2, pw, ph];
  }

  function animateViewBox(target) {
    if (state.vbAnimId) cancelAnimationFrame(state.vbAnimId);
    const start = [...state.currentVB];
    const t0 = performance.now();
    const duration = 380;

    function tick(now) {
      const p = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      const cur = start.map((s, i) => s + (target[i] - s) * ease);
      state.currentVB = cur;
      els.svg.setAttribute("viewBox", cur.map((n) => n.toFixed(2)).join(" "));
      if (p < 1) {
        state.vbAnimId = requestAnimationFrame(tick);
      } else {
        state.vbAnimId = null;
      }
    }
    state.vbAnimId = requestAnimationFrame(tick);
  }

  // =========================================================================
  // Coloring Logic for Every Map View (National & Municipality Levels!)
  // =========================================================================
  function getAreaColor(metrics) {
    const sm = state.subModes[state.view];
    if (state.view === "party") {
      if (sm === "winner") return PARTY_COLORS[metrics.winnerParty] || PARTY_COLORS.OTHER;
      return interpRamp("blue", metrics.marginPct / 40);
    }
    if (state.view === "local") {
      const lp = state.localParty;
      const loc = metrics.local[lp] || metrics.local.ALL;
      const val = sm === "muni_win_reg" ? loc.pctMuniBornReg : (loc.pctPrefBornCol ?? metrics.pctPrefBornCol);
      return interpRamp("tealAmber", val / 100);
    }
    if (state.view === "parliament") {
      if (sm === "birthplaces") {
        const cnt = metrics.parliament.mepBornCount;
        if (cnt === 0) return "url(#hatch-zero)";
        return interpRamp("blue", Math.min(1, 0.25 + (Math.log1p(cnt) / Math.log1p(15)) * 0.75));
      }
      if (sm === "retention") {
        return interpRamp("tealAmber", (metrics.parliament.electedToSeatedPct - 25) / 60);
      }
      return interpRamp("blue", metrics.parliament.effectiveMepVoterPct / 40);
    }
    if (state.view === "towny") {
      if (sm === "non_elected") return interpRamp("cividis", (metrics.towny.nonElectedPrefPct - 20) / 55);
      if (sm === "non_mep") return interpRamp("cividis", (metrics.towny.nonMepPrefPct - 35) / 55);
      return interpRamp("warmGold", (metrics.towny.topCandDominancePct || 0) / 45);
    }
    if (state.view === "engagement") {
      if (sm === "pref_rate") return interpRamp("blue", metrics.prefRate / 105);
      return interpRamp("cividis", (metrics.turnoutPct - 35) / 40);
    }
    return "#cccccc";
  }

  function getMuniColor(m) {
    const sm = state.subModes[state.view];
    if (state.view === "party") {
      if (sm === "winner") return PARTY_COLORS[m.wp] || PARTY_COLORS.OTHER;
      return interpRamp("blue", m.mg / 50);
    }
    if (state.view === "local") {
      const lp = state.localParty;
      const rec = m.loc[lp];
      if (!rec) return "#e7e5dd";
      if (sm === "muni_win_reg") {
        return rec[0] === 1 ? "#1565a0" : "#e69f00";
      }
      return interpRamp("tealAmber", rec[5] / 100);
    }
    if (state.view === "parliament") {
      if (sm === "birthplaces") {
        if (m.ep.mb > 0) return m.ep.mbs > 0 ? "#0b4f6c" : "#009e73";
        if (m.ep.eb > 0) return "#d55e00";
        return "#eef0f2";
      }
      if (sm === "retention") {
        return interpRamp("tealAmber", (m.ep.es - 15) / 75);
      }
      return interpRamp("blue", m.ep.mv / 45);
    }
    if (state.view === "towny") {
      if (sm === "non_elected") return interpRamp("cividis", (m.tw.ne - 15) / 70);
      if (sm === "non_mep") return interpRamp("cividis", (m.tw.nm - 25) / 70);
      return interpRamp("warmGold", m.tw.dm / 60);
    }
    if (state.view === "engagement") {
      if (sm === "pref_rate") {
        const rate = m.vv > 0 ? (100 * m.pf) / m.vv : 0;
        return interpRamp("blue", rate / 120);
      }
      const turn = m.el > 0 ? (100 * m.vo) / m.el : 0;
      return interpRamp("cividis", (turn - 30) / 45);
    }
    return "#cccccc";
  }

  // =========================================================================
  // Sub-Controls & Legend Rendering
  // =========================================================================
  function renderSubControls() {
    const t = tr();
    const v = state.view;
    const sm = state.subModes[v];
    let html = "";

    if (v === "party") {
      html = `
        <span class="sub-label">${escHtml(t.subShowOnMap)}</span>
        <div class="seg-control">
          <button class="seg-btn ${sm === "winner" ? "active" : ""}" data-sub="winner">${escHtml(t.subWinningParty)}</button>
          <button class="seg-btn ${sm === "margin" ? "active" : ""}" data-sub="margin">${escHtml(t.subMargin)}</button>
        </div>`;
    } else if (v === "local") {
      const partyChips = ["ALL", ...MAJOR_PARTIES]
        .map((code) => {
          const label = code === "ALL" ? t.allParties : partyLabel(code);
          const dot = code === "ALL" ? "" : `<span class="party-dot" style="background:${PARTY_COLORS[code]}"></span>`;
          return `<button class="party-chip ${state.localParty === code ? "active" : ""}" data-lparty="${code}">${dot}${escHtml(label)}</button>`;
        })
        .join("");
      html = `
        <span class="sub-label">${escHtml(t.subMetric)}</span>
        <div class="seg-control">
          <button class="seg-btn ${sm === "muni_win_reg" ? "active" : ""}" data-sub="muni_win_reg">${escHtml(t.subWinReg)}</button>
          <button class="seg-btn ${sm === "pref_born_col" ? "active" : ""}" data-sub="pref_born_col">${escHtml(t.subPrefCol)}</button>
        </div>
        <span class="sub-label" style="margin-left:6px">${escHtml(t.subParty)}</span>
        <div class="sub-group">${partyChips}</div>`;
    } else if (v === "parliament") {
      html = `
        <span class="sub-label">${escHtml(t.subRepLens)}</span>
        <div class="seg-control">
          <button class="seg-btn ${sm === "birthplaces" ? "active" : ""}" data-sub="birthplaces">${escHtml(t.subBirthplaces)}</button>
          <button class="seg-btn ${sm === "retention" ? "active" : ""}" data-sub="retention">${escHtml(t.subRetention)}</button>
          <button class="seg-btn ${sm === "effective" ? "active" : ""}" data-sub="effective">${escHtml(t.subEffective)}</button>
        </div>`;
    } else if (v === "towny") {
      html = `
        <span class="sub-label">${escHtml(t.subTownyLens)}</span>
        <div class="seg-control">
          <button class="seg-btn ${sm === "non_elected" ? "active" : ""}" data-sub="non_elected">${escHtml(t.subNonElected)}</button>
          <button class="seg-btn ${sm === "non_mep" ? "active" : ""}" data-sub="non_mep">${escHtml(t.subNonMep)}</button>
          <button class="seg-btn ${sm === "domination" ? "active" : ""}" data-sub="domination">${escHtml(t.subDomination)}</button>
        </div>`;
    } else if (v === "engagement") {
      html = `
        <span class="sub-label">${escHtml(t.subParticipation)}</span>
        <div class="seg-control">
          <button class="seg-btn ${sm === "pref_rate" ? "active" : ""}" data-sub="pref_rate">${escHtml(t.subPrefRate)}</button>
          <button class="seg-btn ${sm === "turnout" ? "active" : ""}" data-sub="turnout">${escHtml(t.subTurnout)}</button>
        </div>`;
    }

    els.submodeSlot.innerHTML = html;
    els.granularitySlot.style.display = state.activeRegionSlug ? "none" : "flex";

    els.submodeSlot.querySelectorAll("[data-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.subModes[state.view] = btn.dataset.sub;
        renderSubControls();
        recolorMap();
        renderLegend();
        renderInspector();
      });
    });

    els.submodeSlot.querySelectorAll("[data-lparty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.localParty = btn.dataset.lparty;
        renderSubControls();
        recolorMap();
        renderLegend();
        renderInspector();
      });
    });
  }

  function renderLegend() {
    const t = tr();
    const v = state.view;
    const sm = state.subModes[v];
    const inRegion = Boolean(state.activeRegionSlug);
    let html = "";

    if (v === "party" && sm === "winner") {
      const items = ["LEGA", "PD", "M5S", "FI", "FDI", "SVP", "OTHER"]
        .map((c) => `<span class="legend-swatch"><span class="legend-box" style="background:${PARTY_COLORS[c]}"></span>${escHtml(partyLabel(c))}</span>`)
        .join("");
      html = `
        <div class="legend-title">${escHtml(t.legPartyTitle)}</div>
        <div class="legend-swatches">${items}</div>
        <div class="legend-note">${escHtml(t.legPartyNote)}</div>`;
    } else if (v === "party" && sm === "margin") {
      html = `
        <div class="legend-title">${escHtml(t.legMarginTitle)}</div>
        <div class="legend-gradient-bar" style="background:${rampGradientCss("blue")}"></div>
        <div class="legend-ticks">${t.legMarginTicks.map((s) => `<span>${escHtml(s)}</span>`).join("")}</div>
        <div class="legend-note">${escHtml(t.legMarginNote)}</div>`;
    } else if (v === "local") {
      const pLbl = state.localParty === "ALL" ? t.allParties : partyLabel(state.localParty);
      if (inRegion && sm === "muni_win_reg") {
        html = `
          <div class="legend-title">${escHtml(t.legLocalBinTitle(pLbl))}</div>
          <div class="legend-swatches">
            <span class="legend-swatch"><span class="legend-box" style="background:#1565a0"></span>${escHtml(t.legLocalBinYes)}</span>
            <span class="legend-swatch"><span class="legend-box" style="background:#e69f00"></span>${escHtml(t.legLocalBinNo)}</span>
            <span class="legend-swatch"><span class="legend-box" style="background:#e7e5dd"></span>${escHtml(t.legLocalBinNone)}</span>
          </div>
          <div class="legend-note">${escHtml(t.legLocalBinNote)}</div>`;
      } else {
        const title = sm === "muni_win_reg"
          ? t.legLocalContRegTitle(pLbl)
          : inRegion
            ? t.legLocalContPrefRegTitle(pLbl)
            : t.legLocalContPrefColTitle(pLbl);
        html = `
          <div class="legend-title">${escHtml(title)}</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("tealAmber")}"></div>
          <div class="legend-ticks">${t.legLocalContTicks.map((s) => `<span>${escHtml(s)}</span>`).join("")}</div>
          <div class="legend-note">${escHtml(inRegion ? t.legLocalContNoteIn : t.legLocalContNoteOut)}</div>`;
      }
    } else if (v === "parliament") {
      if (sm === "birthplaces") {
        if (inRegion) {
          html = `
            <div class="legend-title">${escHtml(t.legBpMuniTitle)}</div>
            <div class="legend-swatches">
              <span class="legend-swatch"><span class="legend-box" style="background:#0b4f6c"></span>${escHtml(t.legBpHome)}</span>
              <span class="legend-swatch"><span class="legend-box" style="background:#009e73"></span>${escHtml(t.legBpOther)}</span>
              <span class="legend-swatch"><span class="legend-box" style="background:#d55e00"></span>${escHtml(t.legBpWaived)}</span>
              <span class="legend-swatch"><span class="legend-box" style="background:#eef0f2"></span>${escHtml(t.legBpZero)}</span>
            </div>
            <div class="legend-note">${escHtml(t.legBpMuniNote)}</div>`;
        } else {
          html = `
            <div class="legend-title">${escHtml(t.legBpNatTitle)}</div>
            <div class="legend-swatches" style="margin-bottom:5px">
              <span class="legend-swatch"><span class="legend-box" style="background:repeating-linear-gradient(45deg,#ebe9e1,#ebe9e1 3px,#c5c2b6 3px,#c5c2b6 5px)"></span>${escHtml(t.legBpNatZero)}</span>
              <span class="legend-swatch"><span class="legend-box" style="background:#d55e00;border-radius:50%"></span>${escHtml(t.legBpNatBubble)}</span>
            </div>
            <div class="legend-gradient-bar" style="background:${rampGradientCss("blue")}"></div>
            <div class="legend-ticks">${t.legBpNatTicks.map((s) => `<span>${escHtml(s)}</span>`).join("")}</div>
            <div class="legend-note">${escHtml(t.legBpNatNote)}</div>`;
        }
      } else if (sm === "retention") {
        html = `
          <div class="legend-title">${escHtml(t.legRetTitle)}</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("tealAmber")}"></div>
          <div class="legend-ticks">${t.legRetTicks.map((s) => `<span>${escHtml(s)}</span>`).join("")}</div>
          <div class="legend-note">${escHtml(t.legRetNote)}</div>`;
      } else {
        html = `
          <div class="legend-title">${escHtml(t.legEffTitle)}</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("blue")}"></div>
          <div class="legend-ticks">${t.legEffTicks.map((s) => `<span>${escHtml(s)}</span>`).join("")}</div>
          <div class="legend-note">${escHtml(t.legEffNote)}</div>`;
      }
    } else if (v === "towny") {
      if (sm === "non_elected") {
        html = `
          <div class="legend-title">${escHtml(t.legTwNeTitle)}</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("cividis")}"></div>
          <div class="legend-ticks">${t.legTwNeTicks.map((s) => `<span>${escHtml(s)}</span>`).join("")}</div>
          <div class="legend-note">${escHtml(t.legTwNeNote)}</div>`;
      } else if (sm === "non_mep") {
        html = `
          <div class="legend-title">${escHtml(t.legTwNmTitle)}</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("cividis")}"></div>
          <div class="legend-ticks">${t.legTwNmTicks.map((s) => `<span>${escHtml(s)}</span>`).join("")}</div>
          <div class="legend-note">${escHtml(t.legTwNmNote)}</div>`;
      } else {
        html = `
          <div class="legend-title">${escHtml(t.legTwDomTitle)}</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("warmGold")}"></div>
          <div class="legend-ticks">${t.legTwDomTicks.map((s) => `<span>${escHtml(s)}</span>`).join("")}</div>
          <div class="legend-note">${escHtml(t.legTwDomNote)}</div>`;
      }
    } else if (v === "engagement") {
      if (sm === "pref_rate") {
        html = `
          <div class="legend-title">${escHtml(t.legEngPrefTitle)}</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("blue")}"></div>
          <div class="legend-ticks">${t.legEngPrefTicks.map((s) => `<span>${escHtml(s)}</span>`).join("")}</div>
          <div class="legend-note">${escHtml(t.legEngPrefNote)}</div>`;
      } else {
        html = `
          <div class="legend-title">${escHtml(t.legEngTurnTitle)}</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("cividis")}"></div>
          <div class="legend-ticks">${t.legEngTurnTicks.map((s) => `<span>${escHtml(s)}</span>`).join("")}</div>
          <div class="legend-note">${escHtml(t.legEngTurnNote)}</div>`;
      }
    }

    els.legend.innerHTML = html;
  }

  // =========================================================================
  // Map Rendering (National & Regional Municipality Drill-Down)
  // =========================================================================
  function renderBaseLayer() {
    els.layerBase.innerHTML = "";
    els.layerColOutline.innerHTML = "";
    els.layerLabels.innerHTML = "";

    const t = tr();
    const s = state.summary;
    const inRegion = Boolean(state.activeRegionSlug);

    if (inRegion || state.granularity === "regions") {
      for (const r of s.regions) {
        const path = svgEl("path", {
          d: r.path,
          class: `map-region${inRegion && r.slug !== state.activeRegionSlug ? " dimmed" : ""}`,
          "data-slug": r.slug,
          fill: inRegion && r.slug === state.activeRegionSlug ? "#f8fafc" : getAreaColor(r.metrics),
        });
        path.addEventListener("mousemove", (e) => showAreaTooltip(e, r.name, `${collegeName(r.collegeId)} (${t.collegeWord}) · ${fmtInt(r.muniCount)} ${t.comuniWord}`, r.metrics));
        path.addEventListener("mouseleave", hideTooltip);
        path.addEventListener("click", () => enterRegion(r.slug));
        els.layerBase.appendChild(path);

        if (!inRegion) {
          const lbl = svgEl("text", { x: r.centroid[0], y: r.centroid[1], class: "region-label" });
          lbl.textContent = r.name.replace("Friuli Venezia Giulia", "Friuli V.G.").replace("Trentino-Alto Adige", "Trentino-A.A.").replace("Emilia-Romagna", "Emilia-R.");
          els.layerLabels.appendChild(lbl);
        }
      }
    } else if (state.granularity === "provinces") {
      for (const p of s.provinces) {
        const path = svgEl("path", {
          d: p.path,
          class: "map-province",
          "data-pcode": p.code,
          fill: getAreaColor(p.metrics),
        });
        path.addEventListener("mousemove", (e) => showAreaTooltip(e, `${p.name} (${p.sigla})`, `${p.regionName} · ${fmtInt(p.muniCount)} ${t.comuniWord}`, p.metrics));
        path.addEventListener("mouseleave", hideTooltip);
        path.addEventListener("click", () => {
          state.selectedProvCode = p.code;
          state.selectedCollegeId = null;
          state.selectedMepId = null;
          renderBreadcrumbs();
          renderInspector();
        });
        path.addEventListener("dblclick", () => enterRegion(p.regionSlug));
        els.layerBase.appendChild(path);
      }
    } else if (state.granularity === "colleges") {
      for (const c of s.colleges) {
        const path = svgEl("path", {
          d: c.path,
          class: "map-college",
          "data-cid": c.id,
          fill: getAreaColor(c.metrics),
        });
        path.addEventListener("mousemove", (e) => showAreaTooltip(e, `${c.code} · ${collegeName(c.id)}`, `${c.itName} · ${c.seats} ${t.seatsWord}`, c.metrics));
        path.addEventListener("mouseleave", hideTooltip);
        path.addEventListener("click", () => {
          state.selectedCollegeId = c.id;
          state.selectedProvCode = null;
          state.selectedMepId = null;
          renderBreadcrumbs();
          renderInspector();
        });
        els.layerBase.appendChild(path);

        const lbl = svgEl("text", { x: c.centroid[0], y: c.centroid[1], class: "region-label", style: "font-size:12px" });
        lbl.textContent = `${c.code} · ${collegeName(c.id)} (${c.seats})`;
        els.layerLabels.appendChild(lbl);
      }
    }

    if (state.showCollegeLines && !inRegion) {
      for (const c of s.colleges) {
        els.layerColOutline.appendChild(svgEl("path", { d: c.path, class: "college-outline" }));
      }
    }

    renderOverlays();
  }

  function renderOverlays() {
    els.layerOverlays.innerHTML = "";
    const showPins = state.view === "parliament" && state.subModes.parliament === "birthplaces";
    if (!showPins) return;

    const t = tr();
    const inRegion = Boolean(state.activeRegionSlug);
    const scaleFactor = inRegion ? (state.currentVB[2] / 800) : 1;
    const bps = inRegion
      ? state.summary.mepBirthplaces.filter((b) => b.regSlug === state.activeRegionSlug)
      : state.summary.mepBirthplaces;

    for (const bp of bps) {
      if (bp.mepCount === 0 && bp.electedCount === 0) continue;
      const count = bp.mepCount;
      const baseR = count > 0 ? Math.max(5.5, Math.min(18, 4.5 + Math.sqrt(count) * 4.2)) : 5;
      const r = inRegion ? baseR * Math.max(0.28, scaleFactor * 0.9) : baseR;
      const fill = count > 0 ? "#d55e00" : "#e69f00";

      const g = svgEl("g", { class: "mep-pin", transform: `translate(${bp.xy[0]},${bp.xy[1]})` });
      const circle = svgEl("circle", { r: r.toFixed(2), fill, "stroke-width": (inRegion ? Math.max(0.35, scaleFactor * 1.1) : 1.4).toFixed(2) });
      g.appendChild(circle);

      if (count >= 2 || inRegion) {
        const txt = svgEl("text", { "font-size": (r * 1.05).toFixed(2) });
        txt.textContent = String(count > 0 ? count : "R");
        g.appendChild(txt);
      }

      g.addEventListener("mousemove", (e) => {
        const names = bp.mepIds.slice(0, 6).map((id) => state.mepById.get(id)?.name).filter(Boolean);
        const extra = bp.mepIds.length > 6 ? t.ttMore(bp.mepIds.length - 6) : "";
        showRawTooltip(
          e,
          `${bp.city} (${bp.prov})`,
          bp.reg,
          [
            [t.ttSeatedBornHere, `${bp.mepCount}`],
            [t.ttElectedBornHere, `${bp.electedCount}`],
            ...(names.length ? [[t.ttMepsList, names.join(", ") + extra]] : []),
          ]
        );
      });
      g.addEventListener("mouseleave", hideTooltip);
      g.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpToMunicipality(bp.regSlug, bp.proCom);
      });

      els.layerOverlays.appendChild(g);
    }
  }

  async function renderRegionMunicipalities(slug) {
    const pack = await loadRegionPack(slug);
    if (state.activeRegionSlug !== slug) return;

    els.layerMunis.innerHTML = "";
    const frag = document.createDocumentFragment();
    const vbWidth = computeRegionViewBox(pack.bbox)[2];
    const strokeW = Math.max(0.14, (vbWidth / 800) * 0.65).toFixed(2);

    for (const m of pack.municipalities) {
      const path = svgEl("path", {
        d: m.d,
        class: `map-muni${state.selectedMuniId === m.id ? " selected" : ""}`,
        "data-mid": m.id,
        fill: getMuniColor(m),
        style: `stroke-width:${strokeW}`,
      });
      path.addEventListener("mousemove", (e) => showMuniTooltip(e, m, pack.name));
      path.addEventListener("mouseleave", hideTooltip);
      path.addEventListener("click", (e) => {
        e.stopPropagation();
        selectMunicipality(m.id);
      });
      frag.appendChild(path);
    }
    els.layerMunis.appendChild(frag);
    renderOverlays();
  }

  function recolorMap() {
    if (!state.summary) return;
    if (state.activeRegionSlug) {
      const pack = state.regionCache.get(state.activeRegionSlug);
      if (pack) {
        els.layerMunis.querySelectorAll(".map-muni").forEach((el) => {
          const m = pack.muniById.get(Number(el.dataset.mid));
          if (m) el.setAttribute("fill", getMuniColor(m));
        });
      }
      renderOverlays();
      return;
    }

    if (state.granularity === "regions") {
      els.layerBase.querySelectorAll(".map-region").forEach((el) => {
        const r = state.regionBySlug.get(el.dataset.slug);
        if (r) el.setAttribute("fill", getAreaColor(r.metrics));
      });
    } else if (state.granularity === "provinces") {
      els.layerBase.querySelectorAll(".map-province").forEach((el) => {
        const p = state.provByCode.get(Number(el.dataset.pcode));
        if (p) el.setAttribute("fill", getAreaColor(p.metrics));
      });
    } else {
      els.layerBase.querySelectorAll(".map-college").forEach((el) => {
        const c = state.collegeById.get(Number(el.dataset.cid));
        if (c) el.setAttribute("fill", getAreaColor(c.metrics));
      });
    }
    renderOverlays();
  }

  // =========================================================================
  // Navigation Transitions (Italy <-> Region <-> Municipality)
  // =========================================================================
  async function enterRegion(slug, muniIdToSelect = null) {
    const reg = state.regionBySlug.get(slug);
    if (!reg) return;
    state.activeRegionSlug = slug;
    state.selectedMuniId = muniIdToSelect;
    state.selectedProvCode = null;
    state.selectedCollegeId = null;
    state.selectedMepId = null;

    els.btnBackItaly.hidden = false;
    updateMapHint();
    renderSubControls();
    renderBreadcrumbs();
    renderLegend();
    renderBaseLayer();
    animateViewBox(computeRegionViewBox(reg.bbox));

    await renderRegionMunicipalities(slug);
    if (muniIdToSelect) {
      highlightSelectedMuni();
    }
    renderBreadcrumbs();
    renderInspector();
  }

  function exitToItaly() {
    state.activeRegionSlug = null;
    state.selectedMuniId = null;
    state.selectedProvCode = null;
    state.selectedCollegeId = null;
    state.selectedMepId = null;

    els.layerMunis.innerHTML = "";
    els.btnBackItaly.hidden = true;
    updateMapHint();

    renderSubControls();
    renderBreadcrumbs();
    renderLegend();
    renderBaseLayer();
    animateViewBox([0, 0, 800, 960]);
    renderInspector();
  }

  function selectMunicipality(muniId) {
    state.selectedMuniId = state.selectedMuniId === muniId ? null : muniId;
    state.selectedMepId = null;
    highlightSelectedMuni();
    renderBreadcrumbs();
    renderInspector();
  }

  function highlightSelectedMuni() {
    els.layerMunis.querySelectorAll(".map-muni.selected").forEach((el) => el.classList.remove("selected"));
    if (state.selectedMuniId != null) {
      const target = els.layerMunis.querySelector(`.map-muni[data-mid="${state.selectedMuniId}"]`);
      if (target) {
        target.classList.add("selected");
        target.parentNode.appendChild(target);
      }
    }
  }

  async function jumpToMunicipality(regSlug, muniId) {
    if (state.activeRegionSlug === regSlug) {
      state.selectedMuniId = muniId;
      highlightSelectedMuni();
      renderBreadcrumbs();
      renderInspector();
    } else {
      await enterRegion(regSlug, muniId);
    }
    document.querySelector(".workbench-card").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function jumpToMep(mepId) {
    const mep = state.mepById.get(mepId);
    if (!mep) return;
    state.view = "parliament";
    state.subModes.parliament = "birthplaces";
    syncViewPills();
    if (mep.birthRegSlug && mep.birthProCom) {
      await enterRegion(mep.birthRegSlug, mep.birthProCom);
    } else {
      renderSubControls();
      recolorMap();
      renderLegend();
    }
    state.selectedMepId = mepId;
    renderInspector();
    document.querySelector(".workbench-card").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderBreadcrumbs() {
    const t = tr();
    const parts = [];
    if (!state.activeRegionSlug && !state.selectedProvCode && !state.selectedCollegeId) {
      parts.push(`<span class="crumb-current">${escHtml(t.italyAllRegions)}</span>`);
    } else {
      parts.push(`<button class="crumb-btn" id="bc-italy">${escHtml(t.italy)}</button>`);
      if (state.activeRegionSlug) {
        const reg = state.regionBySlug.get(state.activeRegionSlug);
        const col = state.collegeById.get(reg.collegeId);
        parts.push(`<span class="crumb-sep">›</span><span class="crumb-sep">${escHtml(col.code)} · ${escHtml(collegeName(col.id))}</span>`);
        if (state.selectedMuniId) {
          parts.push(`<span class="crumb-sep">›</span><button class="crumb-btn" id="bc-reg">${escHtml(reg.name)}</button>`);
          const pack = state.regionCache.get(state.activeRegionSlug);
          const m = pack?.muniById.get(state.selectedMuniId);
          if (m) parts.push(`<span class="crumb-sep">›</span><span class="crumb-current">${escHtml(m.n)} (${escHtml(m.sg)})</span>`);
        } else {
          parts.push(`<span class="crumb-sep">›</span><span class="crumb-current">${escHtml(reg.name)}</span>`);
        }
      } else if (state.selectedProvCode) {
        const p = state.provByCode.get(state.selectedProvCode);
        parts.push(`<span class="crumb-sep">›</span><span class="crumb-current">${escHtml(p.name)} (${escHtml(p.sigla)})</span>`);
      } else if (state.selectedCollegeId) {
        const c = state.collegeById.get(state.selectedCollegeId);
        parts.push(`<span class="crumb-sep">›</span><span class="crumb-current">${escHtml(c.code)} · ${escHtml(collegeName(c.id))}</span>`);
      }
    }
    els.breadcrumbs.innerHTML = parts.join("");
    const bi = document.getElementById("bc-italy");
    if (bi) bi.addEventListener("click", exitToItaly);
    const br = document.getElementById("bc-reg");
    if (br) br.addEventListener("click", () => { state.selectedMuniId = null; highlightSelectedMuni(); renderBreadcrumbs(); renderInspector(); });
  }

  // =========================================================================
  // Hover Tooltips
  // =========================================================================
  function showRawTooltip(event, title, subtitle, rows) {
    els.tooltip.innerHTML = `
      <div class="tt-title">${escHtml(title)}</div>
      <div class="tt-sub">${escHtml(subtitle)}</div>
      ${rows.map(([k, v]) => `<div class="tt-row"><span class="tt-key">${escHtml(k)}</span><span class="tt-val">${escHtml(v)}</span></div>`).join("")}
    `;
    els.tooltip.classList.add("visible");
    positionTooltip(event);
  }

  function showAreaTooltip(event, title, subtitle, m) {
    const t = tr();
    const v = state.view;
    let rows = [];
    if (v === "party") {
      rows = [
        [t.ttWinner, partyLabel(m.winnerParty)],
        [t.ttLeadOver2, `+${fmtPct(m.marginPct)}`],
        [t.ttValidVotes, fmtInt(m.validVotes)],
        [t.ttTurnout, fmtPct(m.turnoutPct)],
      ];
    } else if (v === "local") {
      const lp = state.localParty;
      const loc = m.local[lp] || m.local.ALL;
      rows = [
        [t.ttComuniLocal1, `${fmtPct(loc.pctMuniBornReg)} (${fmtInt(loc.muniBornRegCount)}/${fmtInt(loc.muniTotal)})`],
        [t.ttPrefsColBorn, fmtPct(loc.pctPrefBornCol ?? m.pctPrefBornCol)],
        [t.ttPrefsRegBorn, fmtPct(loc.pctPrefBornReg ?? m.pctPrefBornReg)],
      ];
    } else if (v === "parliament") {
      rows = [
        [t.ttSeatedBornHere, `${m.parliament.mepBornCount} (${m.parliament.muniWithMepCount} ${t.comuniWord})`],
        [t.ttRet, fmtPct(m.parliament.electedToSeatedPct)],
        [t.ttWaivedPrefs, fmtShort(m.parliament.waivedElectedPrefs)],
        [t.ttEffVoter, fmtPct(m.parliament.effectiveMepVoterPct)],
      ];
    } else if (v === "towny") {
      rows = [
        [t.ttNonElected, fmtPct(m.towny.nonElectedPrefPct)],
        [t.ttNonParl, fmtPct(m.towny.nonMepPrefPct)],
        ...(m.towny.topNonElected ? [[t.ttTopNonElected, `${m.towny.topNonElected.name} (${fmtPct(m.towny.topNonElected.sharePct)})`]] : []),
      ];
    } else {
      rows = [
        [t.ttPrefRate, fmtDec(m.prefRate, 1)],
        [t.ttTotPrefs, fmtInt(m.totalPrefs)],
        [t.ttTurnout, fmtPct(m.turnoutPct)],
      ];
    }
    showRawTooltip(event, title, subtitle, rows);
  }

  function showMuniTooltip(event, m, regName) {
    const t = tr();
    const v = state.view;
    let rows = [];
    if (v === "party") {
      const winShare = m.vv > 0 && m.pv.length ? (100 * m.pv[0][1]) / m.vv : 0;
      rows = [
        [t.ttWinningList, `${partyLabel(m.wp)} (${fmtPct(winShare)})`],
        [t.ttMarginOver2, `+${fmtPct(m.mg)}`],
        [t.ttVoters, fmtInt(m.vo)],
      ];
    } else if (v === "local") {
      const rec = m.loc[state.localParty];
      if (rec) {
        rows = [
          [t.ttCand1, `${rec[2]} (${fmtInt(rec[4])})`],
          [t.ttBornIn, `${rec[3]} (${rec[0] ? t.ttSameReg : t.ttOutReg})`],
          [t.ttLocalShare, fmtPct(rec[5])],
        ];
      } else {
        rows = [[t.ttStatus, t.ttNoPrefsParty]];
      }
    } else if (v === "parliament") {
      rows = [
        [t.ttSeatedBornHere, String(m.ep.mb)],
        [t.ttRet, fmtPct(m.ep.es)],
        [t.ttEffPref, fmtPct(m.ep.mp)],
        [t.ttEffVoter, fmtPct(m.ep.mv)],
      ];
    } else if (v === "towny") {
      rows = [
        [t.ttNonElected, fmtPct(m.tw.ne)],
        [t.ttNonParl, fmtPct(m.tw.nm)],
        [t.ttDomShare, fmtPct(m.tw.dm)],
        ...(m.tw.tn ? [[t.ttTopNonElected, `${m.tw.tn[0]} (${fmtPct(m.tw.tn[3])})`]] : []),
      ];
    } else {
      const rate = m.vv > 0 ? (100 * m.pf) / m.vv : 0;
      const turn = m.el > 0 ? (100 * m.vo) / m.el : 0;
      rows = [
        [t.ttPrefRate, fmtDec(rate, 1)],
        [t.ttTotPrefs, fmtInt(m.pf)],
        [t.ttTurnout, fmtPct(turn)],
      ];
    }
    showRawTooltip(event, `${m.n} (${m.sg})`, `${m.pr} · ${regName}`, rows);
  }

  function positionTooltip(e) {
    const pad = 14;
    const tw = els.tooltip.offsetWidth || 240;
    const th = els.tooltip.offsetHeight || 110;
    let x = e.clientX + pad;
    let y = e.clientY + pad;
    if (x + tw > window.innerWidth - 10) x = e.clientX - tw - pad;
    if (y + th > window.innerHeight - 10) y = e.clientY - th - pad;
    els.tooltip.style.left = `${Math.max(8, x)}px`;
    els.tooltip.style.top = `${Math.max(8, y)}px`;
  }

  function hideTooltip() {
    els.tooltip.classList.remove("visible");
  }

  // =========================================================================
  // Synchronized Right Inspector Panel
  // =========================================================================
  function renderInspector() {
    if (!state.summary) return;
    const t = tr();

    if (state.activeRegionSlug && state.selectedMuniId != null) {
      const reg = state.regionBySlug.get(state.activeRegionSlug);
      const pack = state.regionCache.get(state.activeRegionSlug);
      const m = pack?.muniById.get(state.selectedMuniId);
      if (m) {
        renderMunicipalityInspector(m, reg);
        return;
      }
    }

    if (state.activeRegionSlug) {
      const reg = state.regionBySlug.get(state.activeRegionSlug);
      const col = state.collegeById.get(reg.collegeId);
      renderAreaInspector(
        reg.name,
        t.regSubtitle(col.code, collegeName(col.id), col.seats, fmtInt(reg.muniCount)),
        t.eyebrowRegion,
        reg.metrics,
        null
      );
      return;
    }

    if (state.selectedProvCode != null) {
      const p = state.provByCode.get(state.selectedProvCode);
      renderAreaInspector(
        `${p.name} (${p.sigla})`,
        t.provSubtitle(p.regionName, fmtInt(p.muniCount)),
        t.eyebrowProvince,
        p.metrics,
        { label: t.zoomRegionBtn(p.regionName), onClick: () => enterRegion(p.regionSlug) }
      );
      return;
    }

    if (state.selectedCollegeId != null) {
      const c = state.collegeById.get(state.selectedCollegeId);
      renderAreaInspector(
        `${c.code} · ${collegeName(c.id)}`,
        t.colSubtitle(c.itName, c.seats, fmtInt(c.votersPerSeat)),
        t.eyebrowCollege,
        c.metrics,
        null
      );
      return;
    }

    renderAreaInspector(
      t.italyAllRegions,
      t.natSubtitle,
      t.eyebrowNational,
      state.summary.meta.national,
      null
    );
  }

  function renderPartyBarsHtml(partyVotes, totalValid) {
    return `<ul class="bar-list">${partyVotes
      .slice(0, 6)
      .map(([code, cnt]) => {
        const pct = totalValid > 0 ? (100 * cnt) / totalValid : 0;
        return `<li class="bar-row">
          <span class="bar-name"><span class="party-dot" style="background:${PARTY_COLORS[code] || PARTY_COLORS.OTHER}"></span>${escHtml(partyLabel(code))}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, pct * 1.65).toFixed(1)}%;background:${PARTY_COLORS[code] || PARTY_COLORS.OTHER}"></div></div>
          <span class="bar-pct">${fmtPct(pct)}</span>
        </li>`;
      })
      .join("")}</ul>`;
  }

  function statusBadgeCls(code) {
    return ["badge-none", "badge-seated", "badge-waived", "badge-repl"][code] || "badge-none";
  }

  function mepStatusCls(st) {
    return {
      elected_seated: "badge-seated",
      waived_all: "badge-waived",
      multi_waived_partial: "badge-waived",
      replacement_seated: "badge-repl",
    }[st] || "badge-none";
  }

  function renderMepCardsHtml(ids) {
    const t = tr();
    if (!ids || !ids.length) {
      return `<div class="callout-box">${t.zeroMepsCallout}</div>`;
    }
    return `<div class="cand-list">${ids
      .map((id) => {
        const m = state.mepById.get(id);
        if (!m) return "";
        const stLbl = t.mepStatusLabels[m.status] || m.status;
        const colNote = m.seatedCollege ? t.seatedInColMeta(state.collegeById.get(m.seatedCollege).code) : t.waivedAllMeta;
        return `<div class="cand-row clickable" data-jump-mep="${m.id}">
          <div class="cand-left">
            <div class="cand-name">
              <span class="party-dot" style="background:${PARTY_COLORS[m.party] || PARTY_COLORS.OTHER}"></span>
              ${escHtml(m.name)}
              <span class="status-badge ${mepStatusCls(m.status)}">${escHtml(stLbl)}</span>
            </div>
            <div class="cand-meta">${escHtml(t.bornInPrefix)} ${escHtml(m.birthCity)} (${escHtml(m.birthProv)}) · ${escHtml(colNote)}</div>
          </div>
          <div class="cand-right">
            <div class="cand-prefs">${fmtShort(m.totalPrefs)}</div>
            <div class="cand-meta">${escHtml(t.prefsWord)}</div>
          </div>
        </div>`;
      })
      .join("")}</div>`;
  }

  function renderAreaInspector(title, subtitle, eyebrow, m, actionBtn) {
    const t = tr();
    const v = state.view;
    let kpis = [];
    let bodyHtml = "";

    if (v === "party") {
      kpis = [
        { val: partyLabel(m.winnerParty), lbl: t.kpiWinningList, cls: "accent-box" },
        { val: `+${fmtPct(m.marginPct)}`, lbl: t.kpiLeadOver(partyLabel(m.runnerUpParty)) },
        { val: fmtShort(m.validVotes), lbl: t.kpiValidVotes },
        { val: fmtPct(m.turnoutPct), lbl: t.kpiTurnoutVoters(fmtShort(m.voters)) },
      ];
      bodyHtml = `
        <div>
          <h3 class="insp-section-title">${escHtml(t.secLeadingLists)}</h3>
          ${renderPartyBarsHtml(m.partyVotes, m.validVotes)}
        </div>
        ${m.topCandidates ? renderTopCandidatesBlock(m.topCandidates, t.secTopCands) : ""}`;
    } else if (v === "local") {
      const lp = state.localParty;
      const loc = m.local[lp] || m.local.ALL;
      const pLbl = lp === "ALL" ? t.allParties : partyLabel(lp);
      kpis = [
        { val: fmtPct(loc.pctMuniBornReg), lbl: t.kpiComuniLocal(pLbl), cls: "accent-box" },
        { val: `${fmtInt(loc.muniBornRegCount)} / ${fmtInt(loc.muniTotal)}`, lbl: t.kpiMunisLocal },
        { val: fmtPct(loc.pctPrefBornCol ?? m.pctPrefBornCol), lbl: t.kpiPrefsColBorn },
        { val: fmtPct(loc.pctPrefBornReg ?? m.pctPrefBornReg), lbl: t.kpiPrefsRegBorn },
      ];
      const partyRows = MAJOR_PARTIES.map((pc) => {
        const pl = m.local[pc];
        if (!pl) return "";
        return `<li class="bar-row">
          <span class="bar-name"><span class="party-dot" style="background:${PARTY_COLORS[pc]}"></span>${escHtml(partyLabel(pc))}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${pl.pctMuniBornReg}%;background:${PARTY_COLORS[pc]}"></div></div>
          <span class="bar-pct">${fmtPct(pl.pctMuniBornReg)}</span>
        </li>`;
      }).join("");
      bodyHtml = `
        <div>
          <h3 class="insp-section-title">${escHtml(t.secLocalByParty)}</h3>
          <ul class="bar-list">${partyRows}</ul>
        </div>
        <div class="callout-box">${t.whyGapCallout}</div>`;
    } else if (v === "parliament") {
      const p = m.parliament;
      const retainedPct = p.electedToSeatedPct;
      const waivedPct = p.waivedShareOfElectedPct;
      kpis = [
        { val: `${p.mepBornCount}`, lbl: t.kpiMepsBornArea(p.muniWithMepCount), cls: p.mepBornCount === 0 ? "warn-box" : "accent-box" },
        { val: `${p.mepBornSameCollegeCount} / ${p.mepBornCount}`, lbl: t.kpiMepsHomeCol },
        { val: fmtPct(retainedPct), lbl: t.kpiElectedToSeated },
        { val: fmtPct(p.effectiveMepVoterPct), lbl: t.kpiEffMepVoter },
      ];
      const allBornIds = Array.from(new Set([...(p.mepBornIds || []), ...(p.electedBornIds || [])]));
      bodyHtml = `
        <div>
          <h3 class="insp-section-title">${escHtml(t.secElectedSplit)}</h3>
          <div class="stacked-bar">
            <div class="stacked-seg" style="width:${retainedPct}%;background:#0b5375" title="${escHtml(t.seatedInCollegeLbl)} ${fmtPct(retainedPct)}"></div>
            <div class="stacked-seg" style="width:${waivedPct}%;background:#d55e00" title="${escHtml(t.waivedSeatLbl)} ${fmtPct(waivedPct)}"></div>
          </div>
          <div class="stacked-legend">
            <span><span class="party-dot" style="display:inline-block;background:#0b5375;margin-right:4px"></span>${escHtml(t.seatedInCollegeLbl)} <strong>${fmtShort(p.seatedElectedPrefs)}</strong> (${fmtPct(retainedPct)})</span>
            <span><span class="party-dot" style="display:inline-block;background:#d55e00;margin-right:4px"></span>${escHtml(t.waivedSeatLbl)} <strong>${fmtShort(p.waivedElectedPrefs)}</strong> (${fmtPct(waivedPct)})</span>
          </div>
        </div>
        <div>
          <h3 class="insp-section-title">${escHtml(t.secBornHere(allBornIds.length))}</h3>
          ${allBornIds.length <= 18
            ? renderMepCardsHtml(allBornIds)
            : `<div class="callout-box">${t.natBornCallout(p.mepBornCount, p.electedBornCount, state.summary.meta.zeroMepRegions.length, state.summary.meta.zeroMepRegions.join(", "))}</div>`}
        </div>`;
    } else if (v === "towny") {
      const tw = m.towny;
      kpis = [
        { val: fmtPct(tw.nonElectedPrefPct), lbl: t.kpiTwNonElected, cls: "accent-box" },
        { val: fmtPct(tw.nonMepPrefPct), lbl: t.kpiTwNonParl },
        { val: fmtPct(tw.topCandDominancePct || 0), lbl: t.kpiTwDom },
        { val: fmtShort(m.totalPrefs), lbl: t.kpiTotPrefs },
      ];
      const tne = tw.topNonElected;
      bodyHtml = `
        ${tne ? `<div class="callout-box">${t.topNeAreaCallout(escHtml(tne.name), escHtml(partyLabel(tne.party)), fmtInt(tne.prefs), fmtPct(tne.sharePct))}</div>` : ""}
        ${m.topCandidates ? renderTopCandidatesBlock(m.topCandidates, t.secTopCandsArea) : ""}
        <div class="callout-box">${t.townyTakeawayCallout}</div>`;
    } else {
      kpis = [
        { val: fmtDec(m.prefRate, 1), lbl: t.kpiPrefRate, cls: "accent-box" },
        { val: fmtPct(m.turnoutPct), lbl: t.kpiTurnout },
        { val: fmtShort(m.totalPrefs), lbl: t.kpiTotPrefs },
        { val: fmtShort(m.electors), lbl: t.kpiElectors },
      ];
      bodyHtml = `
        <div>
          <h3 class="insp-section-title">${escHtml(t.secLeadingLists)}</h3>
          ${renderPartyBarsHtml(m.partyVotes, m.validVotes)}
        </div>
        ${m.topCandidates ? renderTopCandidatesBlock(m.topCandidates, t.secMostPrefCands) : ""}`;
    }

    els.inspector.innerHTML = `
      <div class="insp-header fade-in">
        <div class="insp-eyebrow">
          <span>${escHtml(eyebrow)}</span>
          ${actionBtn ? `<button class="crumb-btn" id="insp-action-btn">${escHtml(actionBtn.label)}</button>` : ""}
        </div>
        <h2 class="insp-title">${escHtml(title)}</h2>
        <p class="insp-subtitle">${escHtml(subtitle)}</p>
      </div>
      <div class="kpi-grid">
        ${kpis.map((k) => `<div class="kpi-box ${k.cls || ""}"><div class="kpi-val">${escHtml(k.val)}</div><div class="kpi-lbl">${escHtml(k.lbl)}</div></div>`).join("")}
      </div>
      ${bodyHtml}
    `;

    const ab = document.getElementById("insp-action-btn");
    if (ab && actionBtn) ab.addEventListener("click", actionBtn.onClick);
    els.inspector.querySelectorAll("[data-jump-mep]").forEach((el) => {
      el.addEventListener("click", () => jumpToMep(Number(el.dataset.jumpMep)));
    });
  }

  function renderTopCandidatesBlock(cands, heading) {
    const t = tr();
    return `<div>
      <h3 class="insp-section-title">${escHtml(heading)}</h3>
      <div class="cand-list">${cands
        .slice(0, 5)
        .map((c) => {
          const stLbl = t.statusLabels[c.status] || t.statusLabels[0];
          const locBadge = c.bornInReg
            ? `<span class="status-badge badge-local">${escHtml(t.bornInRegionBadge)}</span>`
            : `<span class="status-badge badge-outside">${escHtml(t.bornPrefix)} ${escHtml(c.birth)}</span>`;
          return `<div class="cand-row">
            <div class="cand-left">
              <div class="cand-name">
                <span class="party-dot" style="background:${PARTY_COLORS[c.party] || PARTY_COLORS.OTHER}"></span>
                ${escHtml(c.name)}
              </div>
              <div class="cand-meta"><span class="status-badge ${statusBadgeCls(c.status)}">${escHtml(stLbl)}</span> ${locBadge}</div>
            </div>
            <div class="cand-right">
              <div class="cand-prefs">${fmtInt(c.prefs)}</div>
              <div class="cand-meta">${fmtPct(c.sharePct)}</div>
            </div>
          </div>`;
        })
        .join("")}</div>
    </div>`;
  }

  function renderMunicipalityInspector(m, reg) {
    const t = tr();
    const turn = m.el > 0 ? (100 * m.vo) / m.el : 0;
    const prefRate = m.vv > 0 ? (100 * m.pf) / m.vv : 0;
    const locAll = m.loc[state.localParty] || m.loc.ALL;

    let kpis = [];
    if (state.view === "parliament") {
      kpis = [
        { val: `${m.ep.mb}`, lbl: t.kpiMuniMepsBorn, cls: m.ep.mb > 0 ? "accent-box" : "" },
        { val: fmtPct(m.ep.es), lbl: t.kpiMuniRet },
        { val: fmtPct(m.ep.mp), lbl: t.kpiMuniMepPref },
        { val: fmtPct(m.ep.mv), lbl: t.kpiMuniMepVoter },
      ];
    } else if (state.view === "local") {
      kpis = [
        { val: locAll ? (locAll[0] ? t.kpiMuniLocalYes : t.kpiMuniLocalNo) : "—", lbl: t.kpiMuniLocalQ(reg.name), cls: locAll && locAll[0] ? "accent-box" : "warn-box" },
        { val: locAll ? fmtPct(locAll[5]) : "—", lbl: t.kpiPrefsRegBorn },
        { val: locAll ? locAll[3] : "—", lbl: t.kpiMuniBirth1 },
        { val: fmtInt(m.pf), lbl: t.kpiMuniPrefsCast },
      ];
    } else if (state.view === "towny") {
      kpis = [
        { val: fmtPct(m.tw.ne), lbl: t.kpiTwNonElected, cls: "accent-box" },
        { val: fmtPct(m.tw.nm), lbl: t.kpiTwNonParl },
        { val: fmtPct(m.tw.dm), lbl: t.kpiMuniDom },
        { val: fmtInt(m.pf), lbl: t.kpiMuniPrefsCast },
      ];
    } else {
      kpis = [
        { val: partyLabel(m.wp), lbl: t.kpiMuniWinner(fmtPct(m.mg)), cls: "accent-box" },
        { val: fmtPct(turn), lbl: t.kpiMuniTurnout(fmtInt(m.vo), fmtInt(m.el)) },
        { val: fmtDec(prefRate, 1), lbl: t.kpiPrefRate },
        { val: fmtPct(m.ep.es), lbl: t.kpiMuniRetShort },
      ];
    }

    const bornBlock = m.ep.ml && m.ep.ml.length
      ? `<div><h3 class="insp-section-title">${escHtml(t.secBornInMuni(m.n))}</h3>${renderMepCardsHtml(m.ep.ml)}</div>`
      : "";

    const townCands = (m.tc || []).map(([name, party, prefs, birth, bornReg, status]) => ({
      name,
      party,
      prefs,
      sharePct: m.pf > 0 ? (100 * prefs) / m.pf : 0,
      birth,
      bornInReg: bornReg === 1,
      status,
    }));

    const neCallout = m.tw.tn
      ? `<div class="callout-box">${t.topNeMuniCallout(escHtml(m.n), escHtml(m.tw.tn[0]), escHtml(partyLabel(m.tw.tn[1])), escHtml(m.tw.tn[4]), fmtInt(m.tw.tn[2]), fmtPct(m.tw.tn[3]))}</div>`
      : "";

    els.inspector.innerHTML = `
      <div class="insp-header fade-in">
        <div class="insp-eyebrow">
          <span>${escHtml(t.eyebrowMuni(m.pr, m.sg))}</span>
          <button class="crumb-btn" id="insp-back-reg">${escHtml(t.backToRegionBtn(reg.name))}</button>
        </div>
        <h2 class="insp-title">${escHtml(m.n)}</h2>
        <p class="insp-subtitle">${escHtml(t.muniSubtitle(reg.name, fmtInt(m.vv), fmtInt(m.pf)))}</p>
      </div>
      <div class="kpi-grid">
        ${kpis.map((k) => `<div class="kpi-box ${k.cls || ""}"><div class="kpi-val">${escHtml(k.val)}</div><div class="kpi-lbl">${escHtml(k.lbl)}</div></div>`).join("")}
      </div>
      ${bornBlock}
      <div>
        <h3 class="insp-section-title">${escHtml(t.secPartyShares)}</h3>
        ${renderPartyBarsHtml(m.pv, m.vv)}
      </div>
      ${townCands.length ? renderTopCandidatesBlock(townCands, t.secTopCandsMuni) : ""}
      ${neCallout}
    `;

    document.getElementById("insp-back-reg")?.addEventListener("click", () => {
      state.selectedMuniId = null;
      highlightSelectedMuni();
      renderBreadcrumbs();
      renderInspector();
    });
    els.inspector.querySelectorAll("[data-jump-mep]").forEach((el) => {
      el.addEventListener("click", () => jumpToMep(Number(el.dataset.jumpMep)));
    });
  }

  // =========================================================================
  // Global Search (Regions + 78 MEPs/Leaders + All 7,915 Municipalities!)
  // =========================================================================
  function setupSearch() {
    els.searchInput.addEventListener("focus", ensureMuniIndex);
    els.searchInput.addEventListener("input", async () => {
      const t = tr();
      const q = normalizeText(els.searchInput.value);
      els.searchClear.classList.toggle("visible", q.length > 0);
      if (q.length < 2) {
        els.searchDropdown.classList.remove("open");
        return;
      }
      await ensureMuniIndex();
      const results = [];

      for (const r of state.summary.regions) {
        if (normalizeText(r.name).includes(q)) {
          results.push({ type: "region", title: r.name, sub: t.searchSubMunis(fmtInt(r.muniCount)), tag: t.searchTagRegion, onPick: () => enterRegion(r.slug) });
        }
      }
      for (const m of state.summary.meps) {
        if (normalizeText(m.name).includes(q) || normalizeText(m.birthCity).includes(q)) {
          results.push({
            type: "mep",
            title: m.name,
            sub: t.searchSubMep(partyLabel(m.party), m.birthCity, fmtShort(m.totalPrefs)),
            tag: m.isMep ? t.searchTagMep : t.searchTagWaived,
            onPick: () => jumpToMep(m.id),
          });
        }
      }
      if (state.muniIndex) {
        const starts = [];
        const contains = [];
        for (const [id, name, sg, slug] of state.muniIndex) {
          const nn = normalizeText(name);
          if (nn.startsWith(q)) starts.push([id, name, sg, slug]);
          else if (nn.includes(q)) contains.push([id, name, sg, slug]);
          if (starts.length >= 10 && contains.length >= 10) break;
        }
        for (const [id, name, sg, slug] of [...starts, ...contains].slice(0, 12)) {
          const reg = state.regionBySlug.get(slug);
          results.push({
            type: "muni",
            title: `${name} (${sg})`,
            sub: reg ? reg.name : slug,
            tag: t.searchTagComune,
            onPick: () => jumpToMunicipality(slug, id),
          });
        }
      }

      if (!results.length) {
        els.searchDropdown.innerHTML = `<div class="search-item"><span class="si-sub">${escHtml(t.searchEmpty)}</span></div>`;
      } else {
        els.searchDropdown.innerHTML = results
          .slice(0, 14)
          .map(
            (r, idx) => `<button class="search-item" data-sidx="${idx}">
              <div><div class="si-title">${escHtml(r.title)}</div><div class="si-sub">${escHtml(r.sub)}</div></div>
              <span class="search-tag">${escHtml(r.tag)}</span>
            </button>`
          )
          .join("");
        els.searchDropdown.querySelectorAll("[data-sidx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const item = results[Number(btn.dataset.sidx)];
            els.searchDropdown.classList.remove("open");
            els.searchInput.value = item.title;
            els.searchClear.classList.add("visible");
            item.onPick();
          });
        });
      }
      els.searchDropdown.classList.add("open");
    });

    els.searchClear.addEventListener("click", () => {
      els.searchInput.value = "";
      els.searchClear.classList.remove("visible");
      els.searchDropdown.classList.remove("open");
      els.searchInput.focus();
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) els.searchDropdown.classList.remove("open");
    });
  }

  // =========================================================================
  // Study Deep-Dive Charts (Chapters I–IV, Slides 5–39)
  // =========================================================================
  function layoutTreemap(items, x, y, w, h) {
    const total = items.reduce((s, d) => s + d.value, 0);
    if (!total || !items.length) return [];
    const sorted = [...items].sort((a, b) => b.value - a.value);
    const rects = [];

    function slice(list, rx, ry, rw, rh, sum) {
      if (!list.length) return;
      if (list.length === 1) {
        rects.push({ ...list[0], x: rx, y: ry, w: rw, h: rh });
        return;
      }
      let acc = 0;
      let splitIdx = 1;
      for (let i = 0; i < list.length - 1; i++) {
        acc += list[i].value;
        splitIdx = i + 1;
        if (acc >= sum * 0.45) break;
      }
      const left = list.slice(0, splitIdx);
      const right = list.slice(splitIdx);
      const leftSum = left.reduce((s, d) => s + d.value, 0);
      const frac = leftSum / sum;
      if (rw >= rh) {
        const lw = rw * frac;
        slice(left, rx, ry, lw, rh, leftSum);
        slice(right, rx + lw, ry, rw - lw, rh, sum - leftSum);
      } else {
        const lh = rh * frac;
        slice(left, rx, ry, rw, lh, leftSum);
        slice(right, rx, ry + lh, rw, rh - lh, sum - leftSum);
      }
    }
    slice(sorted, x, y, w, h, total);
    return rects;
  }

  function renderTreemap() {
    const t = tr();
    const wrap = document.getElementById("treemap-container");
    const foot = document.getElementById("treemap-footnote");
    const mode = state.treemapMode;
    const W = wrap.clientWidth || 1000;
    const H = wrap.clientHeight || 350;

    const people = state.summary.meps.filter((m) => (mode === "elected" ? m.isElected : m.isMep));
    const byParty = new Map();
    for (const p of people) {
      const val = mode === "elected" ? p.totalPrefs : (p.seatedCollegePrefs || p.totalPrefs);
      if (!byParty.has(p.party)) byParty.set(p.party, []);
      byParty.get(p.party).push({ ...p, value: val });
    }

    const partyGroups = [...byParty.entries()].map(([party, list]) => ({
      party,
      list,
      value: list.reduce((s, d) => s + d.value, 0),
    }));

    const partyRects = layoutTreemap(partyGroups, 0, 0, W, H);
    wrap.innerHTML = "";

    const shortDisplayName = (fullName) => {
      const parts = fullName.split(" ");
      return parts.length > 2 ? `${parts[0]} ${parts[parts.length - 1]}` : fullName;
    };

    for (const pr of partyRects) {
      const subRects = layoutTreemap(pr.list, pr.x, pr.y, pr.w, pr.h);
      const bg = PARTY_COLORS[pr.party] || PARTY_COLORS.OTHER;
      const fg = contrastText(bg);
      for (const r of subRects) {
        const div = document.createElement("div");
        const waivedClass = mode === "elected" && r.status === "waived_all" ? " waived-hatch" : "";
        div.className = `tm-cell${waivedClass}`;
        div.style.left = `${r.x}px`;
        div.style.top = `${r.y}px`;
        div.style.width = `${r.w}px`;
        div.style.height = `${r.h}px`;
        div.style.backgroundColor = bg;
        div.style.color = fg;

        if (r.w > 88 && r.h > 34) {
          const labelName = r.w < 130 ? shortDisplayName(r.name) : r.name;
          const tag = mode === "elected" && r.status === "waived_all" && r.w > 130
            ? t.tmTagWaived
            : mode === "seated" && r.status === "replacement_seated" && r.w > 135
              ? t.tmTagRepl
              : "";
          div.innerHTML = `<span class="tm-name">${escHtml(labelName)}${escHtml(tag)}</span>${r.h > 54 && r.w > 92 ? `<span class="tm-val">${fmtShort(r.value)} ${escHtml(t.prefsWord)}</span>` : ""}`;
        } else if (r.w > 44 && r.h > 20) {
          const last = r.name.split(" ").slice(-1)[0];
          div.innerHTML = `<span class="tm-name" style="font-size:0.65rem;white-space:nowrap">${escHtml(last)}</span>`;
        }

        div.addEventListener("mousemove", (e) => {
          const st = t.mepStatusLabels[r.status] || r.status;
          showRawTooltip(e, r.name, `${partyLabel(r.party)} · ${t.bornInPrefix} ${r.birthCity} (${r.birthProv})`, [
            [t.ttStatus, st],
            [mode === "elected" ? t.tmTipTotal : t.tmTipSeated, fmtInt(r.value)],
            [t.tmTipClickKey, t.tmTipClick],
          ]);
        });
        div.addEventListener("mouseleave", hideTooltip);
        div.addEventListener("click", () => jumpToMep(r.id));
        wrap.appendChild(div);
      }
    }

    foot.innerHTML = mode === "elected" ? t.tmFootElected : t.tmFootSeated;
  }

  function renderPartyStackChart() {
    const t = tr();
    const box = document.getElementById("chart-party-stack");
    const parties = state.summary.parties.filter((p) => MAJOR_PARTIES.includes(p.code));
    const W = 560, H = 308, padL = 54, padR = 16, padT = 26, padB = 72;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxV = Math.max(...parties.map((p) => p.votes));
    const bw = (plotW / parties.length) * 0.62;
    const step = plotW / parties.length;

    let svg = `<svg viewBox="0 0 ${W} ${H}">`;
    for (let i = 0; i <= 4; i++) {
      const val = (maxV / 4) * i;
      const y = padT + plotH - (val / maxV) * plotH;
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#6e7d8b">${fmtDec(val / 1e6, 1)}M</text>`;
    }

    parties.forEach((p, idx) => {
      const cx = padL + step * idx + step / 2;
      const x = cx - bw / 2;
      const hVotes = (p.votes / maxV) * plotH;
      const hPrefs = (p.prefs / maxV) * plotH;
      const top1 = p.topCandidates[0]?.prefs || 0;
      const hTop1 = (top1 / maxV) * plotH;
      const col = PARTY_COLORS[p.code];

      svg += `<rect x="${x}" y="${padT + plotH - hVotes}" width="${bw}" height="${hVotes}" rx="4" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-opacity="0.4"/>`;
      svg += `<rect x="${x}" y="${padT + plotH - hPrefs}" width="${bw}" height="${hPrefs}" rx="3" fill="${col}" fill-opacity="0.62"/>`;
      svg += `<rect x="${x}" y="${padT + plotH - hTop1}" width="${bw}" height="${hTop1}" rx="3" fill="${col}"/>`;
      svg += `<text x="${cx}" y="${padT + plotH - hVotes - 6}" text-anchor="middle" font-size="10" font-weight="700" fill="#16212c">${fmtDec(p.votes / 1e6, 1)}M</text>`;
      if (hTop1 > 16) {
        svg += `<text x="${cx}" y="${padT + plotH - hTop1 / 2 + 4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${contrastText(col)}">${fmtPct(p.top1SharePct)}</text>`;
      }
      svg += `<text x="${cx}" y="${padT + plotH + 17}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16212c">${p.code}</text>`;
      svg += `<text x="${cx}" y="${padT + plotH + 30}" text-anchor="middle" font-size="9" fill="#6e7d8b">#1: ${escHtml((p.topCandidates[0]?.name || "").split(" ").slice(-1)[0])}</text>`;
    });

    svg += `<g transform="translate(${padL},${H - 12})" font-size="9.8" fill="#4a5968">
      <rect x="0" y="-9" width="11" height="10" rx="2" fill="#0b5375" fill-opacity="0.22" stroke="#0b5375"/><text x="15" y="0">${escHtml(t.stackLegVotes)}</text>
      <rect x="88" y="-9" width="11" height="10" rx="2" fill="#0b5375" fill-opacity="0.62"/><text x="103" y="0">${escHtml(t.stackLegPrefs)}</text>
      <rect x="210" y="-9" width="11" height="10" rx="2" fill="#0b5375"/><text x="225" y="0">${escHtml(t.stackLegTop1)}</text>
    </g></svg>`;
    box.innerHTML = svg;
  }

  function renderInequalityChart() {
    const t = tr();
    const box = document.getElementById("chart-inequality");
    const order = ["SVP", "LEGA", "FDI", "FI", "M5S", "PD"];
    const parties = order.map((c) => state.summary.parties.find((p) => p.code === c)).filter(Boolean);
    const W = 560, H = 290, padL = 74, padR = 24, padT = 22, padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const rowH = plotH / parties.length;

    let svg = `<svg viewBox="0 0 ${W} ${H}">`;
    for (let i = 0; i <= 5; i++) {
      const x = padL + (i / 5) * plotW;
      svg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${x}" y="${padT + plotH + 16}" text-anchor="middle" font-size="10" fill="#6e7d8b">${fmtDec(i * 0.2, 1)}</text>`;
    }

    parties.forEach((p, idx) => {
      const cy = padT + rowH * idx + rowH / 2;
      svg += `<line x1="${padL}" y1="${cy}" x2="${W - padR}" y2="${cy}" stroke="#eceae3" stroke-width="1.5"/>`;
      svg += `<text x="${padL - 10}" y="${cy + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#16212c">${p.code}</text>`;
      for (const d of p.normDots) {
        const cx = padL + d * plotW;
        svg += `<circle cx="${cx.toFixed(1)}" cy="${cy}" r="2.6" fill="${PARTY_COLORS[p.code]}" fill-opacity="0.55"/>`;
      }
      const mx = padL + p.medianNorm * plotW;
      svg += `<circle cx="${mx.toFixed(1)}" cy="${cy}" r="5.5" fill="#d55e00" stroke="#ffffff" stroke-width="1.5"/>`;
      const tx = padL + p.cum50Threshold * plotW;
      svg += `<polygon points="${tx},${cy - 7} ${tx + 6.5},${cy} ${tx},${cy + 7} ${tx - 6.5},${cy}" fill="#0b3b66" stroke="#ffffff" stroke-width="1.5"/>`;
    });

    svg += `<g transform="translate(${padL},${H - 10})" font-size="9.8" fill="#4a5968">
      <circle cx="5" cy="-3" r="3" fill="#56b4e9"/><text x="13" y="0">${escHtml(t.ineqLegCands)}</text>
      <circle cx="88" cy="-3" r="5" fill="#d55e00"/><text x="98" y="0">${escHtml(t.ineqLegMed)}</text>
      <polygon points="214,-9 220,-3 214,3 208,-3" fill="#0b3b66"/><text x="226" y="0">${escHtml(t.ineqLeg50)}</text>
    </g></svg>`;
    box.innerHTML = svg;
  }

  function renderSeatsMatrix() {
    const t = tr();
    const wrap = document.getElementById("seats-matrix-wrap");
    const ns = state.summary.study.nonElectedSeats;
    const mat = ns[state.seatsMatrixMode];
    const maxV = state.seatsMatrixMode === "exclMepLower" ? 0.5 : 1.35;

    let html = `<table class="heatmap-table"><thead><tr><th class="row-head">${escHtml(t.tableParty)}</th>${t.colCols.map((c) => `<th>${escHtml(c)}</th>`).join("")}</tr></thead><tbody>`;
    for (const pcode of ns.parties) {
      const vals = mat[pcode];
      html += `<tr><th class="row-head"><span class="party-dot" style="display:inline-block;background:${PARTY_COLORS[pcode]};margin-right:6px"></span>${escHtml(partyLabel(pcode))}</th>`;
      for (const v of vals) {
        const bg = interpRamp("cividis", v / maxV);
        const fg = contrastText(bg);
        html += `<td style="background:${bg};color:${fg}">${fmtDec(v, 2)}</td>`;
      }
      html += `</tr>`;
    }
    html += `</tbody></table><div class="legend-note" style="margin-top:8px">${escHtml(t.seatsMatrixNote)}</div>`;
    wrap.innerHTML = html;
  }

  function renderLocalDominationChart() {
    const t = tr();
    const box = document.getElementById("chart-local-dom");
    const ld = state.summary.study.localDomination;
    const filterCol = state.domCollege;
    const provIndices = [];
    ld.provinces.forEach((p, idx) => {
      if (filterCol === "ALL" || String(p.collegeId) === filterCol) provIndices.push(idx);
    });

    const cands = ld.candidates.slice(0, 18);
    const W = 580, padL = 148, padR = 14, padT = 22, padB = 12;
    const rowH = 16;
    const H = padT + cands.length * rowH + padB;
    const cellW = (W - padL - padR) / provIndices.length;
    const idxPos = new Map(provIndices.map((origIdx, pos) => [origIdx, pos]));
    const shortAxisName = (fullName) => {
      const p = fullName.split(" ");
      return p.length > 2 ? `${p[0]} ${p[p.length - 1]}` : fullName;
    };

    let svg = `<svg viewBox="0 0 ${W} ${H}">`;
    svg += `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${cands.length * rowH}" fill="#f6ecc8" rx="3"/>`;

    if (filterCol === "ALL") {
      let lastC = ld.provinces[0].collegeId;
      provIndices.forEach((pIdx, pos) => {
        const c = ld.provinces[pIdx].collegeId;
        if (c !== lastC) {
          const x = padL + pos * cellW;
          svg += `<line x1="${x}" y1="${padT - 6}" x2="${x}" y2="${padT + cands.length * rowH}" stroke="#16212c" stroke-width="1" stroke-dasharray="3 2"/>`;
          lastC = c;
        }
      });
      const colRanges = new Map();
      provIndices.forEach((pIdx, pos) => {
        const c = ld.provinces[pIdx].collegeId;
        if (!colRanges.has(c)) colRanges.set(c, [pos, pos]);
        else colRanges.get(c)[1] = pos;
      });
      for (const [cid, [s, e]] of colRanges) {
        const cx = padL + ((s + e + 1) / 2) * cellW;
        svg += `<text x="${cx}" y="13" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4a5968">${escHtml(t.collegeAbbr)} ${state.collegeById.get(cid).code}</text>`;
      }
    } else {
      svg += `<text x="${padL + (W - padL - padR) / 2}" y="13" text-anchor="middle" font-size="10" font-weight="700" fill="#4a5968">${escHtml(t.domProvsInCol(provIndices.length, state.collegeById.get(Number(filterCol)).code))}</text>`;
    }

    cands.forEach((c, rIdx) => {
      const y = padT + rIdx * rowH;
      svg += `<text x="${padL - 6}" y="${y + 11.5}" text-anchor="end" font-size="9.8" font-weight="600" fill="#16212c">${escHtml(shortAxisName(c.name))}</text>`;
      for (const [origIdx, pct] of c.cells) {
        const pos = idxPos.get(origIdx);
        if (pos === undefined) continue;
        const fill = interpRamp("cividis", Math.min(1, pct / 42));
        svg += `<rect class="dom-cell" data-cname="${escHtml(c.name)}" data-pname="${escHtml(ld.provinces[origIdx].name)}" data-pct="${pct}" data-rslug="${ld.provinces[origIdx].regionSlug}" x="${(padL + pos * cellW).toFixed(2)}" y="${y}" width="${Math.max(1.6, cellW + 0.3).toFixed(2)}" height="${rowH - 1}" fill="${fill}"/>`;
      }
    });

    svg += `</svg><div class="legend-note" style="margin-top:8px">${escHtml(t.domFoot)}</div>`;
    box.innerHTML = svg;

    box.querySelectorAll(".dom-cell").forEach((cell) => {
      cell.addEventListener("mousemove", (e) => {
        showRawTooltip(e, cell.dataset.cname, t.domTipProv(cell.dataset.pname), [
          [t.domTipShare, fmtPct(Number(cell.dataset.pct))],
          [t.tmTipClickKey, t.domTipClick],
        ]);
      });
      cell.addEventListener("mouseleave", hideTooltip);
      cell.addEventListener("click", () => enterRegion(cell.dataset.rslug));
    });
  }

  function renderTimeSeriesChart() {
    const t = tr();
    const box = document.getElementById("chart-timeseries");
    const ts = state.summary.study.timeSeries;
    const key = state.tsCollege;
    const candSeries = ts.pCandBornCol[key] || ts.pCandBornCol.ALL;
    const prefSeries = ts.pPrefBornCol[key] || ts.pPrefBornCol.ALL;

    const W = 560, H = 324, padL = 46, padR = 36, padT = 26, padB = 62;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xs = ts.years.map((_, i) => padL + (i / (ts.years.length - 1)) * plotW);
    const yMin = 0.2, yMax = 0.96;
    const yMap = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

    let svg = `<svg viewBox="0 0 ${W} ${H}">`;
    [0.2, 0.4, 0.6, 0.8].forEach((tick) => {
      const y = yMap(tick);
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#6e7d8b">${Math.round(tick * 100)}%</text>`;
    });

    svg += `<line x1="${xs[3]}" y1="${padT}" x2="${xs[3]}" y2="${padT + plotH}" stroke="#e69f00" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    svg += `<text x="${xs[3]}" y="${padT - 7}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a6400">${escHtml(t.tsPeak)}</text>`;

    const pathCand = candSeries.map((v, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${yMap(v).toFixed(1)}`).join("");
    const pathPref = prefSeries.map((v, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${yMap(v).toFixed(1)}`).join("");
    const pathRatio = ts.prefVoteRatio.map((v, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${yMap(v).toFixed(1)}`).join("");

    if (key === "ALL") {
      svg += `<path d="${pathRatio}" fill="none" stroke="#8b95a1" stroke-width="2" stroke-dasharray="5 4"/>`;
    }
    svg += `<path d="${pathCand}" fill="none" stroke="#d55e00" stroke-width="2.6"/>`;
    svg += `<path d="${pathPref}" fill="none" stroke="#0b5375" stroke-width="3"/>`;

    ts.years.forEach((yr, i) => {
      svg += `<text x="${xs[i]}" y="${padT + plotH + 17}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16212c">${yr}</text>`;
      if (key === "ALL") {
        svg += `<text x="${xs[i]}" y="${padT + plotH + 29}" text-anchor="middle" font-size="8.8" fill="#6e7d8b">${fmtDec(ts.votes[i] / 1e6, 1)}M ${escHtml(t.tsVotesWord)}</text>`;
      }
      svg += `<circle cx="${xs[i]}" cy="${yMap(candSeries[i])}" r="4.2" fill="#d55e00" stroke="#ffffff" stroke-width="1.5"/>`;
      svg += `<circle cx="${xs[i]}" cy="${yMap(prefSeries[i])}" r="4.8" fill="#0b5375" stroke="#ffffff" stroke-width="1.5"/>`;
      const lblBelow = prefSeries[i] <= candSeries[i];
      const lblY = lblBelow ? yMap(prefSeries[i]) + 16 : yMap(prefSeries[i]) - 10;
      svg += `<text x="${xs[i]}" y="${lblY}" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0b5375">${Math.round(prefSeries[i] * 100)}%</text>`;
    });

    svg += `<g transform="translate(${padL},${H - 10})" font-size="9.5" fill="#4a5968">
      <line x1="0" y1="-4" x2="15" y2="-4" stroke="#0b5375" stroke-width="3"/><text x="20" y="0">${escHtml(t.tsLegPref)}</text>
      <line x1="215" y1="-4" x2="230" y2="-4" stroke="#d55e00" stroke-width="2.6"/><text x="235" y="0">${escHtml(t.tsLegCand)}</text>
      ${key === "ALL" ? `<line x1="398" y1="-4" x2="413" y2="-4" stroke="#8b95a1" stroke-width="2" stroke-dasharray="4 3"/><text x="418" y="0">${escHtml(t.tsLegRatio)}</text>` : ""}
    </g></svg>`;
    box.innerHTML = svg;
  }

  function renderNativeMatrix() {
    const t = tr();
    const wrap = document.getElementById("native-matrix-wrap");
    const st = state.summary.study;
    const key = `native${state.nativeYear}${state.nativeMetric === "pref" ? "Pref" : "Cand"}`;
    const mat = st[key];
    const rows = ["ALL", ...MAJOR_PARTIES];
    const cols = [...t.colCols, t.italy];

    let html = `<table class="heatmap-table"><thead><tr><th class="row-head">${escHtml(t.tableParty)}</th>${cols.map((c) => `<th>${escHtml(c)}</th>`).join("")}</tr></thead><tbody>`;
    for (const r of rows) {
      const vals = mat[r];
      if (!vals) continue;
      const label = r === "ALL" ? t.natAllPartiesRow : partyLabel(r);
      const dot = r === "ALL" ? "" : `<span class="party-dot" style="display:inline-block;background:${PARTY_COLORS[r]};margin-right:6px"></span>`;
      html += `<tr><th class="row-head">${dot}${escHtml(label)}</th>`;
      vals.forEach((v, idx) => {
        const bg = interpRamp("tealAmber", (v - 0.15) / 0.85);
        const fg = contrastText(bg);
        html += `<td class="${idx === 5 ? "summary-col" : ""}" style="background:${bg};color:${fg}">${Math.round(v * 100)}%</td>`;
      });
      html += `</tr>`;
    }
    const legaPct = Math.round((st.native2019Pref.LEGA[5] || 0.52) * 100);
    html += `</tbody></table><div class="legend-note" style="margin-top:8px">${t.natMatrixNote(legaPct)}</div>`;
    wrap.innerHTML = html;
  }

  function renderScatterChart() {
    const t = tr();
    const box = document.getElementById("chart-scatter");
    const fc = state.scatterCollege;
    const pts = state.summary.scatterSample.filter((p) => fc === "ALL" || String(p[3]) === fc);
    const W = 560, H = 290, padL = 48, padR = 16, padT = 18, padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const logMin = Math.log10(30), logMax = Math.log10(1.5e6);
    const xMap = (vo) => padL + ((Math.log10(Math.max(30, vo)) - logMin) / (logMax - logMin)) * plotW;
    const yMap = (mg) => padT + plotH - (Math.min(75, Math.max(0, mg)) / 75) * plotH;

    let svg = `<svg viewBox="0 0 ${W} ${H}">`;
    [0, 20, 40, 60].forEach((tick) => {
      const y = yMap(tick);
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#6e7d8b">${tick}%</text>`;
    });
    [100, 1000, 10000, 100000, 1000000].forEach((v) => {
      const x = xMap(v);
      svg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${x}" y="${padT + plotH + 15}" text-anchor="middle" font-size="9.5" fill="#6e7d8b">${fmtShort(v)}</text>`;
    });

    for (const [id, name, slug, cid, vo, mg, wp] of pts) {
      svg += `<circle class="sc-dot" data-id="${id}" data-name="${escHtml(name)}" data-slug="${slug}" data-vo="${vo}" data-mg="${mg}" data-wp="${wp}" cx="${xMap(vo).toFixed(1)}" cy="${yMap(mg).toFixed(1)}" r="2.8" fill="${PARTY_COLORS[wp] || PARTY_COLORS.OTHER}" fill-opacity="0.72" style="cursor:pointer"/>`;
    }
    svg += `<text x="${padL + plotW / 2}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#6e7d8b">${escHtml(t.scatAxis)}</text></svg>`;
    box.innerHTML = svg;

    box.querySelectorAll(".sc-dot").forEach((dot) => {
      dot.addEventListener("mousemove", (e) => {
        showRawTooltip(e, dot.dataset.name, state.regionBySlug.get(dot.dataset.slug)?.name || "", [
          [t.ttWinner, partyLabel(dot.dataset.wp)],
          [t.ttMarginOver2, `+${fmtPct(Number(dot.dataset.mg))}`],
          [t.ttVoters, fmtInt(Number(dot.dataset.vo))],
        ]);
      });
      dot.addEventListener("mouseleave", hideTooltip);
      dot.addEventListener("click", () => jumpToMunicipality(dot.dataset.slug, Number(dot.dataset.id)));
    });
  }

  function renderGtrendsChart() {
    const t = tr();
    const box = document.getElementById("chart-gtrends");
    const gt = state.summary.study.searchTrends;
    const W = 560, H = 290, padL = 42, padR = 16, padT = 18, padB = 50;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xs = gt.dates.map((_, i) => padL + (i / (gt.dates.length - 1)) * plotW);
    const yMap = (v) => padT + plotH - (v / 100) * plotH;

    let svg = `<svg viewBox="0 0 ${W} ${H}">`;
    [0, 25, 50, 75, 100].forEach((tick) => {
      const y = yMap(tick);
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${padL - 7}" y="${y + 4}" text-anchor="end" font-size="10" fill="#6e7d8b">${tick}</text>`;
    });

    svg += `<line x1="${xs[9]}" y1="${padT}" x2="${xs[9]}" y2="${padT + plotH}" stroke="#16212c" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    svg += `<text x="${xs[9] + 5}" y="${padT + 12}" font-size="9.5" font-weight="700" fill="#16212c">${escHtml(t.gtElectionDay)}</text>`;

    for (const pcode of MAJOR_PARTIES) {
      const col = PARTY_COLORS[pcode];
      const pLine = gt.partyPrograms[pcode].map((v, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${yMap(v).toFixed(1)}`).join("");
      const lLine = gt.leaderPrograms[pcode].map((v, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${yMap(v).toFixed(1)}`).join("");
      svg += `<path d="${pLine}" fill="none" stroke="${col}" stroke-width="2.4"/>`;
      svg += `<path d="${lLine}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="5 4" stroke-opacity="0.9"/>`;
    }

    [0, 3, 6, 9, 12, 14].forEach((i) => {
      svg += `<text x="${xs[i]}" y="${padT + plotH + 16}" text-anchor="middle" font-size="9.5" fill="#4a5968">${escHtml(t.gtDateFmt(gt.dates[i]))}</text>`;
    });

    svg += `<g transform="translate(${padL},${H - 10})" font-size="9.5" fill="#4a5968">
      <line x1="0" y1="-4" x2="16" y2="-4" stroke="#16212c" stroke-width="2.4"/><text x="20" y="0">${escHtml(t.gtLegSolid)}</text>
      <line x1="170" y1="-4" x2="186" y2="-4" stroke="#16212c" stroke-width="2" stroke-dasharray="4 3"/><text x="190" y="0">${escHtml(t.gtLegDashed)}</text>
    </g></svg>`;
    box.innerHTML = svg;
  }

  function renderActiveChapter() {
    if (state.activeChapter === "leaders") {
      renderTreemap();
      renderPartyStackChart();
      renderInequalityChart();
    } else if (state.activeChapter === "towny") {
      renderSeatsMatrix();
      renderLocalDominationChart();
    } else if (state.activeChapter === "representation") {
      renderTimeSeriesChart();
      renderNativeMatrix();
    } else if (state.activeChapter === "why") {
      renderScatterChart();
      renderGtrendsChart();
    }
  }

  // =========================================================================
  // Wiring All Controls
  // =========================================================================
  function syncViewPills() {
    document.querySelectorAll("#view-pills .view-pill").forEach((btn) => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function bindEvents() {
    document.querySelectorAll("#lang-switch .lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    document.querySelectorAll("#view-pills .view-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        syncViewPills();
        renderSubControls();
        recolorMap();
        renderLegend();
        renderInspector();
      });
    });

    document.querySelectorAll("#granularity-control .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.granularity = btn.dataset.gran;
        state.selectedProvCode = null;
        state.selectedCollegeId = null;
        document.querySelectorAll("#granularity-control .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        updateMapHint();
        renderBreadcrumbs();
        renderBaseLayer();
        renderInspector();
      });
    });

    els.btnBackItaly.addEventListener("click", exitToItaly);
    els.btnCollegeLines.addEventListener("click", () => {
      state.showCollegeLines = !state.showCollegeLines;
      els.btnCollegeLines.classList.toggle("primary", state.showCollegeLines);
      renderBaseLayer();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeRegionSlug) {
        if (state.selectedMuniId != null) {
          state.selectedMuniId = null;
          highlightSelectedMuni();
          renderBreadcrumbs();
          renderInspector();
        } else {
          exitToItaly();
        }
      }
    });

    document.querySelectorAll("#chapter-tabs .chapter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeChapter = tab.dataset.chapter;
        document.querySelectorAll("#chapter-tabs .chapter-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".study-panel").forEach((p) => p.classList.toggle("active", p.id === `chapter-${state.activeChapter}`));
        renderActiveChapter();
      });
    });

    document.querySelectorAll("#treemap-mode .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.treemapMode = btn.dataset.tm;
        document.querySelectorAll("#treemap-mode .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderTreemap();
      });
    });

    document.querySelectorAll("#seats-matrix-mode .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.seatsMatrixMode = btn.dataset.sm;
        document.querySelectorAll("#seats-matrix-mode .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderSeatsMatrix();
      });
    });
    document.querySelectorAll("#dom-college-filter .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.domCollege = btn.dataset.dc;
        document.querySelectorAll("#dom-college-filter .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderLocalDominationChart();
      });
    });

    document.querySelectorAll("#ts-college-filter .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tsCollege = btn.dataset.tc;
        document.querySelectorAll("#ts-college-filter .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderTimeSeriesChart();
      });
    });
    document.querySelectorAll("#native-metric-mode .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.nativeMetric = btn.dataset.nm;
        document.querySelectorAll("#native-metric-mode .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderNativeMatrix();
      });
    });
    document.querySelectorAll("#native-year-mode .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.nativeYear = btn.dataset.ny;
        document.querySelectorAll("#native-year-mode .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderNativeMatrix();
      });
    });

    document.querySelectorAll("#scatter-college-filter .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scatterCollege = btn.dataset.sc;
        document.querySelectorAll("#scatter-college-filter .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderScatterChart();
      });
    });

    window.addEventListener("resize", () => {
      if (state.activeChapter === "leaders" && state.summary) renderTreemap();
    });

    setupSearch();
  }

  // =========================================================================
  // Boot
  // =========================================================================
  async function init() {
    try {
      const sp = new URLSearchParams(window.location.search);
      if (sp.get("embed") === "1" || sp.get("embed") === "true") {
        document.body.classList.add("embed-mode");
      }
      if (sp.get("study") === "0") {
        document.querySelector(".study-section")?.setAttribute("hidden", "");
      }
    } catch {
      // ignore
    }
    applyStaticTranslations();
    try {
      await loadSummary();
      bindEvents();
      updateMapHint();
      renderSubControls();
      renderBreadcrumbs();
      renderLegend();
      renderBaseLayer();
      renderInspector();
      renderActiveChapter();
    } catch (err) {
      els.inspector.innerHTML = `<div class="insp-header"><h2 class="insp-title">${escHtml(tr().loadErrorTitle)}</h2><p class="insp-subtitle">${escHtml(err.message)}</p></div>`;
      console.error(err);
    }
  }

  init();
})();
