import { barChart, horizontalBarChart, lineChart } from './charts.js';
import { economy, householdIncome, latestReleases, labour, population, prices, sources, trade } from './data.js';

const esc = (value) => String(value).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
const attribution = (source) => `<span class="source-note">Source: ${esc(source.source)} · ${esc(source.date)}</span>`;
const pageIntro = (eyebrow, title, lead) => `<section class="page-intro"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p>${lead}</p></section>`;
const card = (label, value, source) => `<article class="kpi-card"><p>${esc(label)}</p><strong>${esc(value)}</strong>${attribution(source)}</article>`;
const panel = (title, content, source, extra = '') => `<section class="panel ${extra}"><div class="panel-heading"><h2>${title}</h2></div>${content}${source ? attribution(source) : ''}</section>`;
const chartPanel = (title, chart, source, note = '') => panel(title, `${chart}${note ? `<p class="chart-note">${note}</p>` : ''}`, source, 'chart-panel');
const backTop = '<a class="back-top" href="#top">↑ Back to top</a>';
const fmtGDP = (item) => `RM${item.nominalGDP.toLocaleString('en-MY', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}bn`;

export function renderHome() {
  const gdp = economy.years.map((item) => ({ label: item.year.replace(' estimate', ' est.'), value: item.nominalGDP, display: fmtGDP(item) }));
  const releases = latestReleases.map((item) => `<li><div><a href="${item.route}">${esc(item.title)}</a><span class="release-source">Source: ${esc(item.source.source)}</span></div><time>${esc(item.date)}</time></li>`).join('');
  return `<div class="page-wrap" id="top">
    <section class="hero"><div class="hero-copy"><p class="eyebrow light">MALAYSIA · NATIONAL SNAPSHOT</p><h1>A nation, <em>in focus.</em></h1>
      <p>Explore the people, economy and everyday indicators shaping Malaysia—grounded in official statistics and clearly sourced.</p>
      <a class="hero-link" href="#/sources">How to read these numbers <span>→</span></a></div>
      <div class="hero-stamp" aria-hidden="true"><span>MY</span><i>Data with<br>perspective</i></div></section>
    <section class="kpi-grid" aria-label="Malaysia key indicators">
      ${card('Population · 2025', '34.23m', sources.population)}
      ${card('Nominal GDP · 2025 est.', 'RM2,025.4bn', sources.economy)}
      ${card('Real GDP growth · 2025', '5.2%', sources.economy)}
      ${card('Unemployment · Sep 2025', '3.0%', sources.labour)}
      ${card('CPI inflation · Sep 2025', '+1.5%', sources.cpi)}
      ${card('Exports · 2024', 'RM1,509.3bn', sources.trade)}
    </section>
    <div class="content-grid home-grid">
      ${chartPanel('Nominal GDP is rising', barChart('Nominal GDP', gdp), sources.economy, 'Nominal GDP in ringgit, billions.')}
      ${panel('Malaysia at a glance', `<p class="body-copy">Malaysia’s population reached <strong>34.23 million</strong> in 2025. The economy is estimated to have grown <strong>5.2%</strong> in real terms, while September 2025 headline inflation was <strong>1.5%</strong>. These indicators offer a concise view of a changing country.</p><div class="text-link-row"><a href="#/people">People <span>→</span></a><a href="#/economy">Economy <span>→</span></a><a href="#/labour">Labour <span>→</span></a></div><div class="source-note">Sources: ${esc(sources.population.source)} · ${esc(sources.population.date)}; ${esc(sources.economy.source)} · ${esc(sources.economy.date)}; ${esc(sources.cpi.source)} · ${esc(sources.cpi.date)}.</div>`, null, 'glance-panel')}
      ${panel('Latest releases', `<ul class="release-list">${releases}</ul>`, null, 'release-panel')}
      ${panel('Explore the data', `<div class="section-links"><a href="#/people">01 <span>People &amp; population</span><b>→</b></a><a href="#/economy">02 <span>Economy</span><b>→</b></a><a href="#/labour">03 <span>Labour market</span><b>→</b></a><a href="#/prices">04 <span>Prices</span><b>→</b></a><a href="#/trade">05 <span>Trade</span><b>→</b></a><a href="#/sources">06 <span>Sources &amp; methods</span><b>→</b></a></div>`, null, 'explore-panel')}
    </div>${backTop}</div>`;
}

export function renderEconomy() {
  const gdp = economy.years.map((item) => ({ label: item.year.replace(' estimate', ' est.'), value: item.nominalGDP, display: fmtGDP(item) }));
  const growth = economy.years.map((item) => ({ label: item.year.replace(' estimate', ' est.'), value: item.growth, display: item.growthDisplay }));
  const rows = economy.years.map((item) => `<tr><th scope="row">${esc(item.year)}</th><td>${esc(item.nominalGDPDisplay)}</td><td>${esc(item.growthDisplay)}</td><td>${esc(item.gni)}</td><td>${esc(item.inflation)}</td></tr>`).join('');
  const sectors = economy.quarter.sectors.map((item) => `<div class="sector-stat"><span>${esc(item.label)}</span><strong>${esc(item.display)}</strong>${attribution(item.source)}</div>`).join('');
  return `<div class="page-wrap" id="top">${pageIntro('THE ECONOMY', 'Growth with context', 'A five-year view of national output, income and inflation, alongside the latest quarterly momentum.')}
    <div class="chart-grid">${chartPanel('Nominal GDP', barChart('Nominal GDP', gdp), sources.economy, 'Current-price GDP in ringgit, billions.')}${chartPanel('Real GDP growth', lineChart('Real GDP growth', growth), sources.economy, 'Annual growth rate.')}</div>
    ${panel('Five-year economic indicators', `<div class="table-wrap"><table><caption>GDP, GNI per capita and consumer price inflation by year</caption><thead><tr><th>Year</th><th>Nominal GDP</th><th>Real GDP growth</th><th>GNI per capita</th><th>CPI inflation</th></tr></thead><tbody>${rows}</tbody></table></div>`, sources.economy)}
    <div class="quarter-callout"><div><p class="eyebrow">LATEST QUARTER · Q3 2025</p><h2>Growth picked up</h2><p>Malaysia’s GDP grew 5.2% year-on-year, compared with 4.4% in Q2 2025.</p>${attribution(sources.gdpQuarter)}</div><div class="sector-grid">${sectors}</div></div>${backTop}</div>`;
}

export function renderPeople(query = '', sortAscending = false) {
  const filtered = population.states.filter((state) => state.name.toLowerCase().includes(query.trim().toLowerCase()));
  filtered.sort((a, b) => sortAscending ? a.population - b.population : b.population - a.population);
  const rows = filtered.map((state) => `<tr><th scope="row">${esc(state.name)}</th><td>${esc(state.display)}</td><td>${esc(state.share)}</td></tr>`).join('');
  const ageChart = horizontalBarChart('Population by age group', population.ageGroups, { format: (item) => item.display });
  const ethnicChart = horizontalBarChart('Ethnic composition of citizens', population.ethnicGroups, { format: (item) => item.display, color: 'amber' });
  return `<div class="page-wrap" id="top">${pageIntro('PEOPLE & POPULATION', 'A young, diverse population', 'Who lives in Malaysia—and how the population is distributed across ages, citizenship and states.')}
    <section class="population-banner"><div><span class="eyebrow light">POPULATION · 2025</span><strong>34.23 million</strong><small>${attribution(sources.population)}</small></div><div class="population-facts"><span>Median age <b>31.3 years</b></span><span>Annual growth <b>0.5%</b></span><span>2024 population <b>34.05 million</b></span></div></section>
    <div class="chart-grid">${chartPanel('Age profile', ageChart, sources.population)}${chartPanel('Citizenship', horizontalBarChart('Citizens and non-citizens', [
      { label: 'Citizens', value: 90.1, display: '30.9m · 90.1%' }, { label: 'Non-citizens', value: 9.9, display: '3.38m · 9.9%' },
    ], { format: (item) => item.display, color: 'amber' }), sources.population)}</div>
    <div class="chart-grid">${chartPanel('Ethnic composition of citizens', ethnicChart, sources.ethnicity)}${panel('Population by sex', `<div class="sex-stats"><div><span>Male</span><strong>18.0 million</strong></div><div><span>Female</span><strong>16.3 million</strong></div></div>`, sources.population)}</div>
    ${panel('Largest states by population', `<div class="table-tools"><label for="state-search">Find a state</label><input id="state-search" type="search" placeholder="Search states" value="${esc(query)}" autocomplete="off" aria-label="Search states"><button type="button" class="sort-button" data-sort-states aria-label="Sort population ${sortAscending ? 'descending' : 'ascending'}">Population ${sortAscending ? '↑' : '↓'}</button></div><div class="table-wrap"><table><caption>State estimates; share shown only where provided in the source</caption><thead><tr><th>State</th><th>Population</th><th>Share</th></tr></thead><tbody>${rows || '<tr><td colspan="3" class="empty-result">No states match this search.</td></tr>'}</tbody></table></div>`, sources.states)}
    ${panel('Household income by state', `<p class="income-summary">National monthly income: <strong>mean RM8,479</strong> · <strong>median RM6,338</strong></p><div class="table-wrap"><table><caption>Mean monthly household income by state</caption><thead><tr><th>State</th><th>Mean monthly income</th></tr></thead><tbody>${householdIncome.states.map((item) => `<tr><th scope="row">${esc(item.state)}</th><td>${esc(item.income)}</td></tr>`).join('')}</tbody></table></div>`, sources.income)}${backTop}</div>`;
}

export function renderLabour() {
  const chartData = labour.monthlyUnemployment;
  const stats = [labour.labourForce, labour.participation, labour.employed, labour.unemployed];
  return `<div class="page-wrap" id="top">${pageIntro('LABOUR MARKET', 'Work, participation & pay', 'A monthly pulse on the labour force, together with the latest salary measures for Malaysian citizens.')}
    <section class="kpi-grid four">${stats.map((item) => card(item.label, item.value, item.source)).join('')}</section>
    ${chartPanel('Unemployment held steady', lineChart('Monthly unemployment rate', chartData), sources.labour, 'Monthly unemployment rate, January to September 2025.')}
    <div class="wage-band"><div><p class="eyebrow">SALARIES &amp; WAGES · 2025</p><h2>What workers earn</h2><p>Monthly salary figures for Malaysian citizens.</p></div>${card(labour.medianWage.label, labour.medianWage.value, sources.wages)}${card(labour.meanWage.label, labour.meanWage.value, sources.wages)}</div>
    ${panel('September 2025 labour snapshot', `<div class="detail-grid"><div><span>Unemployment rate</span><strong>3.0%</strong></div><div><span>Employment-to-population ratio</span><strong>68.8%</strong></div><div><span>Labour force</span><strong>17.54 million</strong></div><div><span>Employed</span><strong>17.03 million</strong></div><div><span>Unemployed</span><strong>518,600 persons</strong></div><div><span>Labour force participation rate</span><strong>70.9%</strong></div></div>`, sources.labour)}${backTop}</div>`;
}

export function renderPrices() {
  return `<div class="page-wrap" id="top">${pageIntro('PRICES', 'The cost of everyday life', 'Inflation tracks how the prices households face change over time. Malaysia’s latest CPI release shows a measured increase in consumer prices.')}
    ${chartPanel('Annual CPI inflation', barChart('Annual CPI inflation', prices.annualInflation, { color: 'amber' }), sources.economy, 'Annual rate of change in the Consumer Price Index.')}
    <section class="price-feature"><div><p class="eyebrow light">SEPTEMBER 2025</p><h2>Consumer prices, at a glance</h2><p>The headline rate rose from August, while core inflation captures price movement excluding selected volatile items.</p>${attribution(sources.cpi)}</div>
      <div class="price-stats">${card(prices.headline.label, prices.headline.value, sources.cpi)}${card(prices.core.label, prices.core.value, sources.cpi)}${card(prices.index.label, prices.index.value, sources.cpi)}</div></section>
    ${panel('What does CPI measure?', '<p class="body-copy">The Consumer Price Index (CPI) measures changes over time in the prices of a representative basket of goods and services typically purchased by households. The year-on-year rate compares the index with the same period a year earlier; core CPI provides a view that excludes selected volatile items.</p><div class="comparison-pills"><span>August headline <b>+1.3%</b></span><span>August core <b>+2.0%</b></span></div>', sources.cpi)}
    ${backTop}</div>`;
}

export function renderTrade() {
  const chart = barChart('Malaysia trade 2024', trade.exportsImports, { format: (item) => item.display });
  const partnerFacts = trade.facts.map((item) => `<li>${esc(item.text)}${attribution(item.source)}</li>`).join('');
  return `<div class="page-wrap" id="top">${pageIntro('TRADE', 'Malaysia in the world', 'Record trade in 2024, with a surplus maintained for a 27th consecutive year.')}
    <section class="trade-banner"><div><span class="eyebrow light">TOTAL TRADE · 2024</span><strong>RM2.9 trillion</strong><small>Highest ever · ${attribution(sources.trade)}</small></div><div class="trade-growth"><span>Year-on-year change</span><b>+9.2%</b>${attribution(sources.trade)}</div></section>
    <div class="trade-grid">${chartPanel('Exports &amp; imports', chart, sources.trade, 'Trade values, ringgit billions.')}${card(trade.surplus.label, trade.surplus.value, sources.trade)}</div>
    ${panel('Trade details', `<div class="table-wrap"><table><caption>Selected external trade indicators</caption><thead><tr><th>Indicator</th><th>Value</th><th>Change / context</th></tr></thead><tbody>
      <tr><th scope="row">Exports, 2024</th><td>RM1,509.3 billion</td><td>+5.8%</td></tr><tr><th scope="row">Exports, 2023</th><td>RM1,426.2 billion</td><td>—</td></tr>
      <tr><th scope="row">Imports, 2024</th><td>RM1,370.2 billion</td><td>+13.1%</td></tr><tr><th scope="row">Trade surplus, 2024</th><td>RM139.1 billion</td><td>27th consecutive annual surplus since 1998</td></tr>
    </tbody></table></div>`, sources.trade)}
    ${panel('Trading partners', `<ul class="partner-list">${partnerFacts}</ul>`, sources.trade)}
    ${backTop}</div>`;
}

export function renderSources() {
  const datasetRows = Object.values(sources).map((source) => `<tr><td>${esc(source.source)}</td><td>${esc(source.date)}</td></tr>`).join('');
  const note = '<p class="body-copy">Values are shown as published in the cited releases. “Estimate” and “preliminary” labels are retained where applicable. Population by state shares are shown only for the states where the supplied estimates include a share. GDP and inflation chart series use the values in The Malaysian Economy in Figures 2025; September 2025 CPI details use the dedicated CPI release.</p>';
  return `<div class="page-wrap" id="top">${pageIntro('SOURCES & METHODS', 'The numbers, properly sourced', 'Every statistic on this site is tied to an official publication and its stated reference period or release date. No live data or external services are used.')}
    ${panel('Dataset register', `<div class="table-wrap"><table><caption>Publications behind the figures in this site</caption><thead><tr><th>Dataset / publication</th><th>Reference date</th></tr></thead><tbody>${datasetRows}</tbody></table></div>`, null)}
    ${panel('Reading the data', note, null)}
    <div class="source-method-grid"><article><span class="method-icon">01</span><h2>Official figures</h2><p>Statistics are transcribed from the supplied DOSM, Bank Negara Malaysia and Ministry of Finance source summaries.</p></article><article><span class="method-icon">02</span><h2>Reference periods</h2><p>Each metric carries its reference period or publication release date so comparisons stay in context.</p></article><article><span class="method-icon">03</span><h2>Static by design</h2><p>All content is bundled locally. Charts are inline SVG drawn from the data in this site.</p></article></div>${backTop}</div>`;
}

export function renderNotFound() {
  return `<div class="page-wrap not-found" id="top"><p class="eyebrow">MALAYSIA IN NUMBERS</p><h1>That page isn’t here.</h1><p>Choose a section to explore Malaysia’s official statistics.</p><a class="button-link" href="#/">Back to overview</a></div>`;
}
