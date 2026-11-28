const publication = (source, date) => ({ source, date });

export const sources = {
  population: publication('Department of Statistics Malaysia (DOSM), Current Population Estimates, 2025', 'Reference: 2025'),
  states: publication('DOSM, preliminary population estimates', 'Reference: 2026'),
  ethnicity: publication('DOSM, citizen ethnic composition', 'Reference: Q4 2024'),
  economy: publication('DOSM / Bank Negara Malaysia / Ministry of Finance, The Malaysian Economy in Figures 2025', 'Reference: 2021–2025'),
  gdpQuarter: publication('DOSM, Gross Domestic Product, Third Quarter 2025', 'Reference: Q3 2025'),
  labour: publication('DOSM, Labour Force Statistics, September 2025', 'Released: 10 November 2025'),
  wages: publication('DOSM, Salaries & Wages Survey 2025 (Malaysian citizens)', 'Reference: 2025'),
  cpi: publication('DOSM, Consumer Price Index, September 2025', 'Reference: September 2025'),
  trade: publication('DOSM, External Trade Statistics Malaysia 2024', 'Released: 29 July 2025'),
  income: publication('DOSM, Household Income Survey 2024', 'Reference: 2024'),
};

const estimate = (label, value, source) => ({ label, value, source });

export const population = {
  total: estimate('Total population', '34.23 million', sources.population),
  priorTotal: estimate('Population in 2024', '34.05 million', sources.population),
  citizens: estimate('Citizens', '30.9 million', sources.population),
  citizenShare: estimate('Share of population', '90.1%', sources.population),
  nonCitizens: estimate('Non-citizens', '3.38 million', sources.population),
  nonCitizenShare: estimate('Share of population', '9.9%', sources.population),
  males: estimate('Males', '18.0 million', sources.population),
  females: estimate('Females', '16.3 million', sources.population),
  medianAge: estimate('Median age', '31.3 years', sources.population),
  annualGrowth: estimate('Annual population growth', '0.5%', sources.population),
  ageGroups: [
    { label: '0–14 years', value: 21.6, display: '21.6%', source: sources.population },
    { label: '15–64 years', value: 70.4, display: '70.4%', source: sources.population },
    { label: '65 years and above', value: 8.0, display: '8.0%', source: sources.population },
  ],
  states: [
    { name: 'Selangor', population: 7.5, display: '7.5 million', share: '21.7%', source: sources.states },
    { name: 'Johor', population: 4.2, display: '4.2 million', share: '12.3%', source: sources.states },
    { name: 'Sabah', population: 3.8, display: '3.8 million', share: '11.0%', source: sources.states },
    { name: 'Sarawak', population: 2.54, display: '2.54 million', share: 'Not stated', source: sources.states },
    { name: 'Perak', population: 2.5, display: 'About 2.5 million', share: 'Not stated', source: sources.states },
  ],
  ethnicGroups: [
    { label: 'Malay', value: 58.1, display: '58.1%', source: sources.ethnicity },
    { label: 'Other Bumiputera', value: 12.3, display: '12.3%', source: sources.ethnicity },
    { label: 'Chinese', value: 22.4, display: '22.4%', source: sources.ethnicity },
    { label: 'Indian', value: 6.5, display: '6.5%', source: sources.ethnicity },
  ],
};

export const economy = {
  years: [
    { year: '2021', nominalGDP: 1548.7, nominalGDPDisplay: 'RM1,548.7 billion', growth: 3.3, growthDisplay: '3.3%', gni: 'RM46,247', inflation: '2.5%' },
    { year: '2022', nominalGDP: 1793.9, nominalGDPDisplay: 'RM1,793.9 billion', growth: 9.0, growthDisplay: '9.0%', gni: 'RM53,151', inflation: '3.3%' },
    { year: '2023', nominalGDP: 1825.3, nominalGDPDisplay: 'RM1,825.3 billion', growth: 3.6, growthDisplay: '3.6%', gni: 'RM52,981', inflation: '2.5%' },
    { year: '2024', nominalGDP: 1933.2, nominalGDPDisplay: 'RM1,933.2 billion', growth: 5.2, growthDisplay: '5.2%', gni: 'RM54,870', inflation: '1.8%' },
    { year: '2025 estimate', nominalGDP: 2025.4, nominalGDPDisplay: 'RM2,025.4 billion', growth: 5.2, growthDisplay: '5.2%', gni: 'RM57,200', inflation: '1.4%' },
  ],
  quarter: {
    gdpGrowth: estimate('GDP growth, year-on-year', '5.2%', sources.gdpQuarter),
    previousGDPGrowth: estimate('Q2 2025 GDP growth, year-on-year', '4.4%', sources.gdpQuarter),
    sectors: [
      { label: 'Services', value: 5.0, display: '+5.0%', source: sources.gdpQuarter },
      { label: 'Manufacturing', value: 4.1, display: '+4.1%', source: sources.gdpQuarter },
    ],
  },
};

export const labour = {
  unemployment: estimate('Unemployment rate', '3.0%', sources.labour),
  unemployed: estimate('Unemployed persons', '518,600', sources.labour),
  labourForce: estimate('Labour force', '17.54 million', sources.labour),
  participation: estimate('Labour force participation rate', '70.9%', sources.labour),
  employed: estimate('Employed persons', '17.03 million', sources.labour),
  employmentRatio: estimate('Employment-to-population ratio', '68.8%', sources.labour),
  monthlyUnemployment: [
    ['Jan', 3.1], ['Feb', 3.1], ['Mar', 3.1], ['Apr', 3.0], ['May', 3.0],
    ['Jun', 3.0], ['Jul', 3.0], ['Aug', 3.0], ['Sep', 3.0],
  ].map(([label, value]) => ({ label, value, display: `${value.toFixed(1)}%`, source: sources.labour })),
  medianWage: estimate('Median monthly salary', 'RM2,940', sources.wages),
  meanWage: estimate('Mean monthly salary', 'RM3,803', sources.wages),
};

export const prices = {
  annualInflation: economy.years.map((year) => ({
    label: year.year,
    value: Number.parseFloat(year.inflation),
    display: year.inflation,
    source: sources.economy,
  })),
  headline: estimate('Headline CPI, year-on-year', '+1.5%', sources.cpi),
  priorHeadline: estimate('August 2025 headline CPI', '+1.3%', sources.cpi),
  core: estimate('Core CPI, year-on-year', '+2.1%', sources.cpi),
  priorCore: estimate('August 2025 core CPI', '+2.0%', sources.cpi),
  index: estimate('CPI index', '135.2 points', sources.cpi),
};

export const trade = {
  total: estimate('Total trade', 'RM2.9 trillion', sources.trade),
  record: 'Highest ever',
  totalGrowth: estimate('Change from 2023', '+9.2%', sources.trade),
  exports: estimate('Exports', 'RM1,509.3 billion', sources.trade),
  exportGrowth: estimate('Export change', '+5.8%', sources.trade),
  imports: estimate('Imports', 'RM1,370.2 billion', sources.trade),
  importGrowth: estimate('Import change', '+13.1%', sources.trade),
  surplus: estimate('Trade surplus', 'RM139.1 billion', sources.trade),
  previousExports: estimate('Exports in 2023', 'RM1,426.2 billion', sources.trade),
  exportsImports: [
    { label: 'Exports', value: 1509.3, display: 'RM1,509.3bn', source: sources.trade },
    { label: 'Imports', value: 1370.2, display: 'RM1,370.2bn', source: sources.trade },
  ],
  facts: [
    { text: 'China was Malaysia’s largest trading partner for the 16th consecutive year.', source: sources.trade },
    { text: 'Singapore was the second-largest trading partner.', source: sources.trade },
    { text: 'ASEAN accounted for 26.5% of total trade.', source: sources.trade },
    { text: 'The annual trade surplus continued for the 27th consecutive year since 1998.', source: sources.trade },
  ],
};

export const householdIncome = {
  nationalMean: estimate('National mean monthly household income', 'RM8,479', sources.income),
  nationalMedian: estimate('National median monthly household income', 'RM6,338', sources.income),
  states: [
    ['Kuala Lumpur', 'RM14,795'], ['Putrajaya', 'RM13,816'], ['Selangor', 'RM12,850'],
    ['Johor', 'RM10,342'], ['Sarawak', 'RM8,915'], ['Labuan', 'RM8,730'],
    ['Sabah', 'RM5,102'], ['Kelantan', 'RM3,906'],
  ].map(([state, income]) => ({ state, income, source: sources.income })),
};

export const latestReleases = [
  { title: 'Gross Domestic Product, Third Quarter 2025', date: '14 November 2025', route: '#/economy', source: sources.gdpQuarter },
  { title: 'Labour Force Statistics, September 2025', date: '10 November 2025', route: '#/labour', source: sources.labour },
  { title: 'Consumer Price Index, September 2025', date: '22 October 2025', route: '#/prices', source: sources.cpi },
  { title: 'External Trade Statistics Malaysia 2024', date: '29 July 2025', route: '#/trade', source: sources.trade },
];
