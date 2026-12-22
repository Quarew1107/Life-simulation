// World configuration: defaults, the "Normal Settings" shown on the setup screen,
// and validation (Blockers stop the world from starting, Warnings need confirmation).
(function (LES) {
  'use strict';

  LES.DEFAULTS = {
    // Normal settings (defaults = the Malaysia preset; see LES.PRESETS)
    preset: 'national',       // national | classic | custom (setup-screen shortcut, recorded in reports)
    country: 'my',            // country pack (js/data/countries/): my
    seed: 'rezeki-1',
    townName: '', // optional display name of the (first) town; '' = the country's default (C08)
    founders: 500, // the default since Dec 12 2026 (owner; was 100)
    founderAges: 'mixed',     // rules revision 10: 'mixed' households of all ages (the country's age mix) | 'young' strangers 18-35
    startAgeMin: 18,
    startAgeMax: 35,
    wealthDist: 'moderate',   // equal | moderate | unequal
    groupWealth: 'realistic', // realistic (the pack's history gap by group, if any) | equal
    economy: 'normal',        // stable | normal | volatile
    education: 'subsidised',  // free | subsidised | expensive
    safetyNet: 'on',          // on = welfare/guardians (Malaysia has JKM welfare), off = Original harsh rules
    genetics: 'evolution',    // original (floor of parents' average) | evolution
    strategyMode: 'adaptive', // adaptive | fixed
    fertility: 'national',    // national | low | normal | high | custom (a number: tfr)
    tfr: 2.0,                 // children per woman when fertility is 'custom'
    horizonYears: 120,
    goalRM: 100000000,
    goalMode: 'real',         // real (Year-1 money) | nominal
    mapSize: 'auto',          // auto | kampung | pekan | bandar | bandaraya | metropolis
    layout: 'varied',         // varied (seeded avenues, river, superblocks) | real (streets that jog, a main street; town-real.js) | grid (original equal blocks)
    society: 'on',            // social class + religion systems (off = original engine)
    ethnicMix: 'national',    // national (DOSM 2025 shares, 5 groups) | classic (original 3 groups)
    interfaith: 'national',   // national (a non-Muslim converts to marry a Muslim) | free
    crime: 'lively',          // lively (Malaysian rates x10) | realistic (x1) | lawless (x30) | off
    drugPolicy: 'national',   // national (rehab first, prison for repeat) | punitive | treatment | decriminalised
    police: 'normal',         // weak | normal | strong (arrest chances; with a government the police budget decides)
    government: 'on',         // town treasury, laws, elections (off = original engine)
    leaderTitle: 'president', // president | mayor | datuk
    termYears: 5,             // years between elections (Malaysia: parliament at most 5)
    termLimit: 'none',        // none | 2 (terms)
    identityVoting: 'moderate', // none | moderate | strong: weight of shared ethnicity / religion in voting
    freezeLaws: 'no',         // yes = laws stay at their starting values (elections still happen)
    stopOnWinner: 'no',
    towns: '1',               // 1-3 towns in one region (js/sim/region.js)
    town1Type: 'mixed', town2Type: 'industrial', town3Type: 'resort', // LES.TOWN_TYPES
    removeLimits: 'no',       // yes = allow bigger populations (slower)
    scenery: 'both',          // both = lakes and hills are places to go and give calmer homes | decor = looks only
    // Scenario (js/sim/scenarios.js) and its options
    scenario: 'none',         // none | equal | reset | eternal | eduban | pandemic | robots | lawless | island | clans
    eqKids: 'yes',            // Born Equal: children are born equal too
    resetYear: '30', resetRepeat: 'no', // Great Reset
    aristoMode: 'aristocracy', // Aristocracy vs Meritocracy
    banYear: '0',             // Education Ban: from this year
    pandemicYear: '10', pandemicSeverity: 'covid', // Pandemic
    robotYear: '5', robotSpeed: 'normal',          // Robot Age
    inflMin: -0.5,            // % per year; Malaysia 2010s ~0.7-3.9%, 2020 -1.1%, 2022 3.3%
    inflMax: 4.5,
    migration: 'low',         // off | low | normal | high
    // Advanced
    migInMult: 1,
    migOutMult: 1,
    mortMult: 1.9,            // old-age mortality multiplier (1.9 gives Malaysia's ~75-year life expectancy)
    marketOutsideRM: 200000000, // size of the outside market the town trades against
    marketInfluenceCap: 80,     // max % of price movement the residents can drive
    // Advanced (FSD 15.1 provisional values)
    softmaxT: 0.6,
    successSlope: 0.9,
    xpBonus: 0.2,
    successMin: 0.02,
    successMax: 0.98,
    catBase: 0.001,
    catGap: 0.0005,
    catCap: 0.02,
    shiftsPerMonth: 20,
    vacancyRate: 2.2,
    homeBuy: 'on', // rules revision 13: households can buy homes with mortgages ('off': everyone rents, as before)
    sport: 'on', // rules revision 15: townspeople play sport, train and coach ('off': no sport careers)
    seasons: 'on', // rules revision 16: school holidays, weather that matters, winter heating, the festival rush ('off': none)
    climate: 'off', // rules revision 16: 'on' = floods and heatwaves slowly become more common (up to twice as likely over 50 years)
    ties: 'on', // rules revision 17: feuds and alliances between townspeople ('off': none)
    talent: 'on', // rules revision 18: music, art, acting and e-sports careers ('off': none)
    rulesRev: 18, // rule corrections from the 2026-11 blueprint (2: catastrophe cap after the risk multiplier, C03; 3: estates in equal value, C04b; 4: founders' credentials by age and limited study places, C06; 5: Expansion 1 jobs, degrees, specialisations, goals and the research centre; 6: a lower pay ceiling for jobs that need no qualification, Labour.offerSpread; 7: more first and family names, C.namesFor; 8: crime outside Malaysia, police case capacity per country and pack crimeTuningRev8, Crime.casesPerOfficer; 9: spending from usable wealth only, EPF's three accounts, one monthly cut-back line, milestones in local money, Finance.WEALTH_REV; 10: founders are households of all ages, World.FOUNDER_REV; 11: people in prison or rehab pay no fares, outings, festivals, medical bills or luxuries and meet no random spending, and a household head who lives alone gives up a rented home, World.HELD_REV; 12: the council votes on law changes, Gov.COUNCIL_REV); Classic and older saves: 1 13: home buying and mortgages, js/sim/housing.js; 14: resident businesses hire staff, js/sim/bizstaff.js; 15: sport, training and coaching, js/sim/sport.js; 16: festivals and seasons (school holidays, weather, heating, the festival rush), js/sim/seasons.js; 17: feuds and alliances, js/sim/ties.js; 18: talent careers (music, art, acting, e-sports), js/sim/talent.js;
    econModel: 'calibrated', // calibrated: firms share a market the size of the town, wider pay spread, some jobs go to outsiders; original: the first engine
    vacancyDaysMin: 3,
    vacancyDaysMax: 30,
    hiringWeights: [0.6, 0.25, 0.15],
    twinProb: 0.02,
    adultAge: 18,
    birthSpacingDays: 300,
    gestationDays: 270,
  };

  // Presets fill the setup form. Classic reproduces the original engine (harsher, more
  // children, longer lives); Malaysia is calibrated to DOSM figures (tools/calibration.html).
  LES.PRESETS = {
    national: { name: "Today's rules", values: { safetyNet: 'on', fertility: 'national', mortMult: 1.9, layout: 'varied', society: 'on', ethnicMix: 'national', crime: 'lively', government: 'on', vacancyRate: 2.2, econModel: 'calibrated', rulesRev: 18 } },
    classic: { name: 'Classic (original rules)', values: { safetyNet: 'off', fertility: 'normal', mortMult: 1, layout: 'grid', society: 'off', ethnicMix: 'classic', crime: 'off', government: 'off', vacancyRate: 2.5, econModel: 'original', rulesRev: 1 } },
  };
  // Older saves and stored settings called the national option 'malaysia'.
  LES.RENAMED_KEYS = ['preset', 'fertility', 'ethnicMix', 'interfaith', 'drugPolicy'];
  LES.upgradeConfig = function (cfg) {
    if (cfg) for (const k of LES.RENAMED_KEYS) if (cfg[k] === 'malaysia') cfg[k] = 'national';
    if (cfg && cfg.econModel === undefined) cfg.econModel = 'original'; // saves from before Phase 6 keep the first engine
    if (cfg && cfg.rulesRev === undefined) cfg.rulesRev = 1; // saves from before the blueprint corrections keep the old rules
    return cfg;
  };
  LES.presetOf = function (cfg) {
    for (const k of Object.keys(LES.PRESETS)) {
      const v = LES.PRESETS[k].values;
      if (Object.keys(v).every(x => cfg[x] === v[x])) return k;
    }
    return 'custom';
  };

  // Settings shown on the setup screen. essential = on the main page ("Your town");
  // everything else sits in Advanced settings under its group. Scenario options appear
  // with their scenario.
  LES.SETTINGS_GROUPS = ['Base rules', 'Town & map', 'Goal', 'Economy & prices', 'People & families', 'Society & religion', 'Crime & justice', 'Government'];
  LES.SETTINGS_META = [
    { group: 'Scenario', key: 'scenario', label: 'Scenario', type: 'select', hidden: true, options: [['none', 'None'], ['equal', 'Born Equal'], ['reset', 'Great Reset'], ['eternal', 'Eternal Life'], ['eduban', 'Education Ban'], ['pandemic', 'Pandemic'], ['robots', 'Robot Age'], ['lawless', 'Lawless Town'], ['island', 'Isolated Island'], ['clans', 'Five Clans'], ['aristo', 'Aristocracy vs Meritocracy']] },
    { group: 'Scenario', scenario: 'aristo', key: 'aristoMode', label: 'World', type: 'select', options: [['aristocracy', 'Aristocracy: noble houses, old money, no inheritance tax'], ['meritocracy', 'Meritocracy: equal start, free university, 90% inheritance tax']] },
    { group: 'Scenario', scenario: 'equal', key: 'eqKids', label: 'Children', type: 'select', options: [['yes', 'Born equal too'], ['no', 'Inherit from their parents']] },
    { group: 'Scenario', scenario: 'reset', key: 'resetYear', label: 'Reset in year', type: 'select', options: [['10', 'Year 10'], ['20', 'Year 20'], ['30', 'Year 30'], ['50', 'Year 50']] },
    { group: 'Scenario', scenario: 'reset', key: 'resetRepeat', label: 'Repeat', type: 'select', options: [['no', 'Once'], ['yes', 'Every time that many years pass']] },
    { group: 'Scenario', scenario: 'eduban', key: 'banYear', label: 'Schools close', type: 'select', options: [['0', 'From the start'], ['10', 'In year 10'], ['20', 'In year 20']] },
    { group: 'Scenario', scenario: 'pandemic', key: 'pandemicYear', label: 'Virus arrives', type: 'select', options: [['5', 'Year 5'], ['10', 'Year 10'], ['20', 'Year 20']] },
    { group: 'Scenario', scenario: 'pandemic', key: 'pandemicSeverity', label: 'Severity', type: 'select', options: [['covid', 'Like COVID-19'], ['severe', 'Severe (3x deadlier, hits young adults too)']] },
    { group: 'Scenario', scenario: 'robots', key: 'robotYear', label: 'Automation starts', type: 'select', options: [['0', 'At once'], ['5', 'Year 5'], ['15', 'Year 15']] },
    { group: 'Scenario', scenario: 'robots', key: 'robotSpeed', label: 'Speed', type: 'select', options: [['slow', 'Slow (40 years to the peak)'], ['normal', 'Normal (25 years)'], ['fast', 'Fast (12 years)']] },

    // ---- Your town (main page) ----
    { group: 'Town & map', essential: true, key: 'country', label: 'Country', type: 'select', options: [['my', 'Malaysia']], help: 'Prices, wages, taxes, laws, people and festivals of this country. Classic rules are Malaysia only.' },
    { group: 'Town & map', essential: true, key: 'townName', label: 'Town name', type: 'text', optional: true, help: 'Optional: your own name for the (first) town. Blank = the country\'s default. Only a label: it changes nothing in the simulation, and you can rename the town later by clicking its name.' },
    { group: 'Town & map', essential: true, key: 'founders', label: 'Founding population', type: 'int', min: 20, max: 6000, help: 'Strangers who found the town. The map size follows (100 = a small town).' },
    { group: 'Goal', essential: true, key: 'horizonYears', label: 'Years to simulate', type: 'int', min: 5, max: 300, help: '120 years is about four generations.' },
    { group: 'Economy & prices', essential: true, key: 'wealthDist', label: 'Starting wealth', type: 'select', options: [['equal', 'Equal ({k:10} each)'], ['moderate', 'Moderate inequality'], ['unequal', 'High inequality (some born rich)']] },
    { group: 'Economy & prices', key: 'groupWealth', label: 'Starting wealth by group', type: 'select', options: [['realistic', 'Realistic (history: some groups start with less)'], ['equal', 'Equal start for every group']], help: 'Used where the country has official figures (UK: ONS Wealth and Assets Survey; Malaysia: no gap). Groups never differ in ability.' },
    { group: 'Economy & prices', key: 'econModel', label: 'Business and job markets', type: 'select', options: [['calibrated', 'Calibrated: firms share a market the size of the town'], ['original', 'Original: unlimited markets (Classic)']], help: 'Calibrated: businesses of a kind split a market that grows with the population, pay varies more within a job, and some openings go to people from outside town.' },
    { group: 'Economy & prices', key: 'homeBuy', label: 'Home buying', type: 'select', options: [['on', 'On: households buy homes with mortgages'], ['off', 'Off: everyone rents']], showIf: cfg => cfg.rulesRev >= 13, help: 'With it on, households with a steady job and a deposit can buy their home with a bank loan (with the deposit, term and limits of each country); owners pay the loan instead of rent, and the home counts in their wealth. Starting towns begin with owners at about the national rate.' },
    { group: 'Economy & prices', essential: true, key: 'economy', label: 'Economic cycles', type: 'select', options: [['stable', 'Stable'], ['normal', 'Normal cycles'], ['volatile', 'Volatile (frequent recessions)']] },
    { group: 'Crime & justice', essential: true, key: 'crime', label: 'Crime & vice', type: 'select', options: [['lively', 'Lively ({adj} rates x10)'], ['realistic', 'Realistic (rare in a small town)'], ['lawless', 'Lawless (x30)'], ['off', 'Off']], help: 'Lively makes crime visible in a small town.' },
    { group: 'Town & map', essential: true, key: 'seed', label: 'World seed', type: 'text', help: 'Same seed + same settings = the same history.' },

    // ---- Advanced ----
    { group: 'Base rules', key: 'preset', label: 'Rules', type: 'select', options: [['national', "Today's rules (calibrated to official data)"], ['classic', 'Classic (original harsh rules)'], ['custom', 'Custom']], help: 'Fills the settings below.' },
    { group: 'Town & map', key: 'mapSize', label: 'Map size', type: 'select', options: [['auto', 'Auto (suggested from population)'], ['kampung', '{name} - up to ~60 founders'], ['pekan', '{name} - 60-250 founders'], ['bandar', '{name} - 250-700 founders'], ['bandaraya', '{name} - 700-2,000 founders'], ['metropolis', '{name} - 2,000-5,000+ founders']], help: 'Bigger maps have more homes, shops, venues, bus lines and land to grow on.' },
    { group: 'Town & map', key: 'towns', label: 'Towns in the region', type: 'select', options: [['1', 'One town'], ['2', 'Two towns'], ['3', 'Three towns']], help: 'Extra towns get about 60% and 40% of the founding population. They share one economy and stock exchange, and people move between them.' },
    { group: 'Town & map', key: 'town1Type', label: 'Main town type', type: 'select', options: [['mixed', '{name}'], ['capital', '{name}'], ['industrial', '{name}'], ['university', '{name}'], ['resort', '{name}'], ['farming', '{name}']], help: 'Changes the mix of districts and the jobs on offer.' },
    { group: 'Town & map', key: 'town2Type', label: 'Second town type', type: 'select', options: [['mixed', '{name}'], ['capital', '{name}'], ['industrial', '{name}'], ['university', '{name}'], ['resort', '{name}'], ['farming', '{name}']] },
    { group: 'Town & map', key: 'town3Type', label: 'Third town type', type: 'select', options: [['mixed', '{name}'], ['capital', '{name}'], ['industrial', '{name}'], ['university', '{name}'], ['resort', '{name}'], ['farming', '{name}']] },
    { group: 'Town & map', key: 'scenery', label: 'Lakes, hills and forests', type: 'select', options: [['both', 'Scenery and places to go (default)'], ['decor', 'Scenery only']], help: 'Varied towns have a few scenery blocks that are never built on. By default people jog, picnic and hike there, and homes next to them are calmer.' },
    { group: 'Town & map', key: 'removeLimits', label: 'Remove population limits', type: 'select', options: [['no', 'No (keeps the simulation smooth)'], ['yes', 'Yes (big worlds run slowly)']], help: 'Normally all towns together may start with at most 1,500 people.' },
    { group: 'Town & map', key: 'layout', label: 'Street layout', type: 'select', options: [['varied', 'Varied (avenues, a river, superblocks)'], ['real', 'Real town (new: streets that jog, a main street, cul-de-sacs)'], ['designed', 'Designed map (test: Mixed town, Pekan size)'], ['grid', 'Grid (original equal blocks)']], help: 'Varied and Real town layouts change with the seed.' },
    { group: 'Goal', key: 'goalRM', label: 'Wealth goal ({cur})', type: 'int', min: 10000, max: 1e12 },
    { group: 'Goal', key: 'goalMode', label: 'Goal measured in', type: 'select', options: [['real', 'Year-1 money (adjusted for inflation)'], ['nominal', "That year's {currency} (nominal)"]], help: 'Real keeps the goal equally hard across generations.' },
    { group: 'Goal', key: 'stopOnWinner', label: 'Pause when goal is reached', type: 'select', options: [['no', 'No, keep going'], ['yes', 'Yes']] },
    { group: 'Economy & prices', key: 'inflMin', label: 'Inflation min (%/yr)', type: 'num', min: -10, max: 30, step: 0.1 },
    { group: 'Economy & prices', key: 'inflMax', label: 'Inflation max (%/yr)', type: 'num', min: -10, max: 30, step: 0.1 },
    { group: 'Economy & prices', key: 'education', label: 'University fees', type: 'select', options: [['free', 'Free'], ['subsidised', 'Subsidised'], ['expensive', 'Expensive (x2.5)']], help: 'With a government this is the starting law.' },
    { group: 'Economy & prices', key: 'marketOutsideRM', label: 'Outside stock market size ({cur})', type: 'int', min: 1000000, max: 1e13, help: 'Town influence = town holdings / (town + this). Smaller = residents move prices more.' },
    { group: 'Economy & prices', key: 'marketInfluenceCap', label: 'Max town influence on prices (%)', type: 'int', min: 0, max: 100 },
    { group: 'People & families', key: 'founderAges', sinceRev: 10, label: "Founders' ages", type: 'select', options: [['mixed', 'Households of all ages (national age mix)'], ['young', 'Young adults only (18-35, as before)']], help: 'All ages: the founders are singles, couples and families with children, with as many children and elderly people as in the country today. Under rules revision 10 or later (today’s rules).' },
    { group: 'People & families', key: 'safetyNet', label: 'Social safety net', type: 'select', options: [['off', 'Off - original harsh rules'], ['on', 'On - welfare food & child guardians']] },
    { group: 'People & families', key: 'fertility', label: 'Birth rate', type: 'select', options: [['national', 'National rate today'], ['low', 'Low'], ['normal', 'Normal (original, ~2.5)'], ['high', 'High'], ['custom', 'A number (children per woman)']] },
    { group: 'People & families', key: 'tfr', label: 'Children per woman', type: 'num', min: 0.3, max: 6, step: 0.1, showIf: cfg => cfg.fertility === 'custom', help: 'The average number of children a woman has in her life. Today: Malaysia 1.6, UK 1.4, USA 1.6, China 1.0. About 2.1 keeps a population steady.' },
    { group: 'People & families', key: 'mortMult', label: 'Old-age mortality multiplier', type: 'num', min: 0, max: 5, step: 0.1, help: '1 = original engine (~80-year lives). 0 = nobody dies of old age.' },
    { group: 'People & families', key: 'migration', label: 'Migration in/out of town', type: 'select', options: [['off', 'Off'], ['low', 'Low (default)'], ['normal', 'Normal'], ['high', 'High']], help: 'Crowding and rent push people out; jobs pull newcomers in.' },
    { group: 'People & families', key: 'migInMult', label: 'Move-in rate multiplier', type: 'num', min: 0, max: 20, step: 0.1 },
    { group: 'People & families', key: 'migOutMult', label: 'Move-out rate multiplier', type: 'num', min: 0, max: 20, step: 0.1 },
    { group: 'People & families', key: 'genetics', label: 'Child attributes', type: 'select', options: [['evolution', 'Evolution (potential + mutation)'], ['original', 'Original (average of parents, rounded down)']] },
    { group: 'People & families', key: 'strategyMode', label: 'Life strategies', type: 'select', options: [['adaptive', 'Adaptive (can change after setbacks)'], ['fixed', 'Fixed for life']] },
    { group: 'Society & religion', key: 'sport', label: 'Sport careers', type: 'select', options: [['on', 'On: townspeople play sport, train and coach'], ['off', 'Off: no sport careers']], showIf: cfg => cfg.rulesRev >= 15, help: "With it on, children pick a sport by the country's favourites and their body, train and get better (faster with a coach, who is a real townsperson paid a monthly fee); some keep playing as adults, and people stop with age, work and injuries." },
    { group: 'Society & religion', key: 'climate', label: 'Climate trend', type: 'select', options: [['off', 'Off: the weather stays as it is today'], ['on', 'On: floods and heatwaves slowly become more common']], showIf: cfg => cfg.rulesRev >= 16 && cfg.seasons !== 'off', help: 'With it on, floods and heatwaves (haze or smog) become a little likelier every year, up to twice as likely after 50 years. Off by default.' },
    { group: 'Society & religion', key: 'ties', label: 'Feuds & alliances', type: 'select', options: [['on', 'On: townspeople fall out and team up'], ['off', 'Off: no feuds or alliances']], showIf: cfg => cfg.rulesRev >= 17, help: 'With it on, townspeople fall out (neighbours, business rivals, colleagues, families, elections) and team up (colleagues, the congregation, in-laws, trading partners). Feuds cause stress, price wars and votes against; allies help in hard times, vote together and hire each other\'s children. Feuds cool down, end at festival time or in court.' },
    { group: 'Society & religion', key: 'talent', label: 'Talent careers', type: 'select', options: [['on', 'On: music, art, acting and e-sports'], ['off', 'Off: no talent careers']], showIf: cfg => cfg.rulesRev >= 18, help: 'With it on, townspeople practise music, art, acting or e-sports (faster with a teacher, a real townsperson paid a monthly fee). Most stay amateurs; the good earn from gigs in some months, and a very few turn professional, renewed only while they stay good and known.' },
    { group: 'Society & religion', key: 'seasons', label: 'Festivals & seasons', type: 'select', options: [['on', 'On: school holidays, weather and seasonal life'], ['off', 'Off: every day is the same']], showIf: cfg => cfg.rulesRev >= 16, help: "With it on, schools close for the country's holidays, festival days and snow days (working parents find a grandparent or pay for a holiday programme); rain, haze and snow keep people from the park; homes pay more for heating in winter; and delivery and market gigs pay more in the rush before a big festival." },
    { group: 'Society & religion', key: 'society', label: 'Social class & religion', type: 'select', options: [['on', 'On (class, religion, festivals)'], ['off', 'Off (original engine)']], help: 'Religion works through worship, zakat, fasting and festivals - never as a success bonus.' },
    { group: 'Society & religion', key: 'ethnicMix', label: 'Population mix', type: 'select', options: [['national', 'National mix today'], ['classic', 'Classic (Malay, Chinese, Indian)']], help: 'Groups differ in names, looks, festivals and religion mix - not in ability.' },
    { group: 'Society & religion', key: 'interfaith', label: 'Interfaith marriage', type: 'select', options: [['national', 'National rule'], ['free', 'Free choice']] },
    { group: 'Crime & justice', key: 'drugPolicy', label: 'Drug policy', type: 'select', options: [['national', 'National mix'], ['punitive', 'Punitive (prison)'], ['treatment', 'Treatment first (short rehab, voluntary help)'], ['decriminalised', 'Decriminalised use']], help: 'With a government this is the starting law.' },
    { group: 'Crime & justice', key: 'police', label: 'Police strength (no government)', type: 'select', options: [['normal', 'Normal'], ['strong', 'Strong (more arrests)'], ['weak', 'Weak']], help: 'Only used when there is no government; otherwise the budget pays for officers.' },
    { group: 'Government', key: 'government', label: 'Government & elections', type: 'select', options: [['on', 'On (taxes, council, laws, elections)'], ['off', 'Off (original engine)']], help: 'Taxes fund public services; an elected leader changes the laws.' },
    { group: 'Government', key: 'leaderTitle', label: 'Leader title', type: 'select', options: [['president', '{name}'], ['mayor', '{name}'], ['datuk', '{name}']] },
    { group: 'Government', key: 'termYears', label: 'Years between elections', type: 'int', min: 2, max: 10 },
    { group: 'Government', key: 'termLimit', label: 'Term limit', type: 'select', options: [['none', 'None (like {country})'], ['2', 'Two terms']] },
    { group: 'Government', key: 'identityVoting', label: 'Identity in voting', type: 'select', options: [['moderate', 'Moderate'], ['none', 'None'], ['strong', 'Strong']], help: 'How much voters favour candidates of their own ethnicity or religion.' },
    { group: 'Government', key: 'freezeLaws', label: 'Laws fixed at the starting values', type: 'select', options: [['no', 'No: elected leaders change them'], ['yes', 'Yes (for controlled experiments)']] },
  ];

  // Country wording. Texts above may hold {cur}, {currency}, {adj} and {country} (LES.Countries.fill);
  // an option's {name} comes from the pack table for that setting; a pack's `settings` replaces whole
  // texts: { key: { label, help, options: { value: text } }, presets: { key: name } }.
  const BASE = LES.SETTINGS_META.map(m => ({ label: m.label, help: m.help, options: m.options && m.options.map(o => o[1]) }));
  const PRESET_BASE = Object.fromEntries(Object.keys(LES.PRESETS).map(k => [k, LES.PRESETS[k].name]));
  LES.Countries.on('settings', pack => {
    const F = LES.Countries.fill, ov = pack.settings || {};
    const names = { mapSize: pack.town.mapSizeNames, town1Type: pack.town.townTypeNames, town2Type: pack.town.townTypeNames, town3Type: pack.town.townTypeNames, leaderTitle: pack.gov.leaderTitles };
    LES.SETTINGS_META.forEach((m, i) => {
      const b = BASE[i], o = ov[m.key] || {};
      m.label = F(o.label || b.label);
      const help = o.help || b.help;
      if (help === undefined) delete m.help; else m.help = F(help);
      if (m.options && m.key !== 'country') m.options.forEach((opt, j) => {
        const t = (o.options && o.options[opt[0]]) || b.options[j];
        opt[1] = F(t).replace('{name}', (names[m.key] && names[m.key][opt[0]]) || opt[0]);
      });
    });
    for (const k of Object.keys(LES.PRESETS)) LES.PRESETS[k].name = (ov.presets && ov.presets[k]) || PRESET_BASE[k];
    LES.PRESETS.national.values.mortMult = pack.demography.mortMult; // the national rules' life expectancy
    const cm = LES.SETTINGS_META.find(m => m.key === 'country'); // every registered country
    cm.options = LES.Countries.order.map(c => [c, LES.Countries.get(c).name]);
  });

  // The birth-rate multiplier. 'national' is tuned so the town's births match the country's official TFR; a number
  // (custom) scales that by the TFR asked for: 3.2 children per woman in Malaysia (TFR 1.6) = twice the national rate.
  LES.fertMultOf = function (cfg) {
    const D = LES.Countries.pack.demography, national = (cfg.rulesRev >= 10 && D.fertMultRev10) || D.fertMult;
    if (cfg.fertility === 'custom') {
      const target = ((LES.Countries.pack.calibration || {}).tfr || {}).target || 1.6, tfr = Number(cfg.tfr);
      return national * (Number.isFinite(tfr) ? Math.min(6, Math.max(0.3, tfr)) : 2) / target;
    }
    return { national, low: 0.6, normal: 1, high: 1.6 }[cfg.fertility];
  };

  // Couples stop at the family they want, so a number above today's rate also raises that wish (measured: a shift of
  // 1.7 x ln(asked / today) gives the TFR asked for; below today's rate the multiplier alone matches it). 0 otherwise.
  LES.fertShiftOf = function (cfg) {
    if (cfg.fertility !== 'custom') return 0;
    const target = ((LES.Countries.pack.calibration || {}).tfr || {}).target || 1.6, tfr = Math.min(6, Math.max(0.3, Number(cfg.tfr) || 2));
    return tfr > target ? 1.7 * Math.log(tfr / target) : 0;
  };

  LES.derive = function (cfg) {
    return {
      eduMult: { free: 0, subsidised: 1, expensive: 2.5 }[cfg.education],
      fertMult: LES.fertMultOf(cfg), // rev 10: tuned to the official TFR with founders of all ages
      fertShift: LES.fertShiftOf(cfg), // a birth rate above today's, set as a number: couples also want more children
      goal: Math.round(cfg.goalRM * 100 / LES.Countries.scale()), // the goal is typed in real money
      horizonDays: cfg.horizonYears * 365,
      welfare: cfg.safetyNet === 'on',
      migMult: LES.C.MIGRATION_LEVELS[cfg.migration],
    };
  };

  // Returns {blockers:[], warnings:[]} - never mutates cfg.
  LES.validateConfig = function (cfg) {
    const blockers = [], warnings = [];
    const isNum = x => typeof x === 'number' && Number.isFinite(x);
    if (LES.Countries && !LES.Countries.get(LES.Countries.of(cfg))) blockers.push(`Country: unknown country pack "${cfg.country}".`);
    for (const m of LES.SETTINGS_META) {
      const v = cfg[m.key];
      if (m.type === 'int' || m.type === 'num') {
        if (!isNum(v) || (m.type === 'int' && Math.floor(v) !== v)) blockers.push(`${m.label}: must be a ${m.type === 'int' ? 'whole ' : ''}number.`);
        else if (v < m.min || v > m.max) blockers.push(`${m.label}: must be between ${m.min.toLocaleString()} and ${m.max.toLocaleString()}.`);
      } else if (m.type === 'select') {
        if (!m.options.some(o => o[0] === v)) blockers.push(`${m.label}: invalid choice.`);
      } else if (m.type === 'text') {
        if (m.optional && v === '') { /* optional and left blank */ } else if (typeof v !== 'string' || !v.trim()) blockers.push(`${m.label}: cannot be empty.`);
        else if (m.key === 'townName' && !LES.cleanTownName(v)) blockers.push(`${m.label}: 1-40 characters, no control characters.`);
        else if (v.length > 40) blockers.push(`${m.label}: 40 characters max.`);
      }
    }
    const numeric = ['softmaxT', 'successSlope', 'xpBonus', 'successMin', 'successMax', 'catBase', 'catGap', 'catCap', 'shiftsPerMonth', 'vacancyRate', 'twinProb', 'adultAge'];
    for (const k of numeric) if (!isNum(cfg[k])) blockers.push(`${k}: must be a finite number.`);
    if (isNum(cfg.softmaxT) && (cfg.softmaxT < 0.05 || cfg.softmaxT > 3)) blockers.push('Decision randomness (softmaxT) must be 0.05-3.');
    // Advanced numbers that are not on the setup screen get sensible limits too (evening retest 3.13: founders aged 500,
    // adults at 5 or twins 200% were accepted). A missing value (older saves) is left to the defaults.
    const RANGES = { startAgeMin: [16, 90], startAgeMax: [16, 90], successSlope: [0, 5], xpBonus: [0, 2], successMin: [0, 1], successMax: [0, 1], shiftsPerMonth: [1, 28],
      vacancyRate: [0, 20], vacancyDaysMin: [0, 365], vacancyDaysMax: [0, 365], twinProb: [0, 0.2], adultAge: [14, 25], birthSpacingDays: [60, 2000], gestationDays: [150, 320], rulesRev: [1, LES.DEFAULTS.rulesRev] };
    for (const [k, [lo, hi]] of Object.entries(RANGES)) {
      const v = cfg[k];
      if (v === undefined || (numeric.includes(k) && !isNum(v))) continue;
      if (!isNum(v)) blockers.push(`${k}: must be a finite number.`);
      else if (v < lo || v > hi) blockers.push(`${k}: must be between ${lo.toLocaleString()} and ${hi.toLocaleString()}.`);
    }
    if (isNum(cfg.startAgeMin) && isNum(cfg.startAgeMax) && cfg.startAgeMin > cfg.startAgeMax) blockers.push('Founder ages: min must be <= max.');
    if (cfg.successMin >= cfg.successMax) blockers.push('Minimum success chance must be below maximum.');
    if (isNum(cfg.catCap) && (cfg.catCap < 0 || cfg.catCap > 1)) blockers.push('Catastrophe cap (catCap) must be 0-1.');
    if (isNum(cfg.catBase) && isNum(cfg.catCap) && (cfg.catBase < 0 || cfg.catBase > cfg.catCap)) blockers.push('Catastrophe base chance (catBase) must be 0 up to the cap.');
    if (isNum(cfg.catGap) && cfg.catGap < 0) blockers.push('Catastrophe gap factor (catGap) cannot be negative.');
    if (cfg.vacancyDaysMin > cfg.vacancyDaysMax) blockers.push('Vacancy open days: min must be <= max.');
    const hw = cfg.hiringWeights;
    if (!Array.isArray(hw) || hw.length !== 3 || hw.some(x => !isNum(x) || x < 0) || Math.abs(hw[0] + hw[1] + hw[2] - 1) > 1e-6) blockers.push('Hiring weights must be 3 non-negative numbers summing to 1.');
    if (cfg.shiftsPerMonth > 28) blockers.push('Work shifts per month cannot exceed 28 (shortest month).');
    if (isNum(cfg.inflMin) && isNum(cfg.inflMax) && cfg.inflMin > cfg.inflMax) blockers.push('Inflation min must be <= inflation max.');
    if (cfg.fertility === 'custom' && !(cfg.tfr >= 0.3 && cfg.tfr <= 6)) blockers.push('Children per woman must be a number from 0.3 to 6.');
    const totalFounders = LES.regionFounders ? LES.regionFounders(cfg).reduce((a, b) => a + b, 0) : cfg.founders;
    if (cfg.towns !== '1' && cfg.removeLimits !== 'yes' && totalFounders > 1500) blockers.push(`All towns together would start with ${totalFounders} people; the limit is 1,500 (lower the population or turn on "Remove population limits").`);

    if (!blockers.length) {
      if (cfg.goalRM > 1e9) warnings.push(`A goal above ${LES.U.sym()}1 billion will very likely never be reached.`);
      else { // a goal far above what towns of this kind usually reach (pack defaults.typicalTop)
        const pk = LES.Countries.get(cfg.country || LES.Countries.DEFAULT), top = pk && pk.typicalTop;
        if (top && cfg.goalRM > 3 * top) warnings.push(`In test towns of a few hundred people the richest fortune after 40 years was about ${pk.money.symbol}${Math.round(top / 1e6)} million, so ${pk.money.symbol}${Math.round(cfg.goalRM / 1e6)} million is rarely reached. The milestones (1 million, 10 million) track the way there.`);
      }
      if (cfg.towns !== '1' && totalFounders > 800) warnings.push(`Several towns with ${totalFounders} founders in all will run noticeably slower.`);
      if (cfg.founders > 1500) warnings.push('Very large populations run slower (120 years can take 10-15 minutes at MAX); people are drawn as dots when zoomed out.');
      else if (cfg.founders > 800) warnings.push('Large populations can grow past 1,000 people and slow down the visual mode.');
      if (cfg.fertility === 'high' && cfg.horizonYears > 150) warnings.push('High birth rate over a long horizon may produce a very large population.');
      if (cfg.fertility === 'custom' && cfg.tfr < 1.3) warnings.push(`${cfg.tfr} children per woman is very low: the town will age and shrink, and may empty out over a few generations.`);
      if (cfg.fertility === 'custom' && cfg.tfr > 3) warnings.push(`${cfg.tfr} children per woman is very high: the population will grow fast, homes will be crowded and the game will slow down.`);
      if (cfg.safetyNet === 'off') warnings.push('Harsh rules: abandoned children and people who cannot afford food can die.');
      if (cfg.horizonYears > 200) warnings.push('Very long runs use more memory for life histories.');
      if (LES.God && LES.God.richStart(cfg)) warnings.push(`Someone in your cast starts with ${LES.U.sym()}${Math.round(LES.God.RICH_SHARE * cfg.goalRM / 1e6)} million or more (a tenth of the goal): this town is a sandbox start, and a win here is not counted as a normal one.`);
      if (Array.isArray(cfg.cast) && cfg.cast.length > 100) warnings.push(`A cast of ${cfg.cast.length} people is large: they may outnumber the other founders and change the whole town.`); // (evening retest 3.7)
      const msz = LES.MAP_SIZES[LES.MAP_ALIASES[cfg.mapSize] || cfg.mapSize];
      if (cfg.layout === 'designed' && LES.TownMaps && !LES.TownMaps.has(cfg.townType || cfg.town1Type, cfg.mapSize === 'auto' ? LES.suggestMapSize(cfg.founders) : cfg.mapSize)) warnings.push('The designed map is only ready for a Mixed town of Pekan size (60 to 250 founders); this town will get Varied streets instead.');
      if (cfg.mapSize !== 'auto' && msz && cfg.founders > msz.maxFounders) warnings.push(`${msz.name} map is small for ${cfg.founders} founders; homes will be crowded and rents high.`);
      if (cfg.inflMax > 10) warnings.push('Inflation above 10%/yr erodes savings fast; wages only partly keep up.');
      if (cfg.goalMode === 'nominal' && cfg.inflMin + cfg.inflMax > 4) warnings.push('Nominal goal + inflation: the goal gets much easier in later generations.');
      if (cfg.migration === 'high') warnings.push('High migration changes the population a lot; founders may be outnumbered by newcomers.');
    }
    return { blockers, warnings };
  };
})(globalThis.LES = globalThis.LES || {});
