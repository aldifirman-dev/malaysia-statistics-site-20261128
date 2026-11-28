import { renderEconomy, renderHome, renderLabour, renderNotFound, renderPeople, renderPrices, renderSources, renderTrade } from './views.js';

const app = document.getElementById('app');
const routes = {
  '/': renderHome,
  '/economy': renderEconomy,
  '/people': null,
  '/labour': renderLabour,
  '/prices': renderPrices,
  '/trade': renderTrade,
  '/sources': renderSources,
};
let stateQuery = '';
let statesAscending = false;

function currentPath() {
  const hash = location.hash.slice(1);
  if (!hash || hash === '/') return '/';
  return hash.split('?')[0];
}

function render({ resetScroll = true } = {}) {
  window.__shotReady = false;
  const path = currentPath();
  const renderer = path === '/people' ? () => renderPeople(stateQuery, statesAscending) : routes[path];
  app.innerHTML = renderer ? renderer() : renderNotFound();
  const title = path === '/' ? 'Malaysia in Numbers' : `${({ '/economy': 'Economy', '/people': 'People', '/labour': 'Labour', '/prices': 'Prices', '/trade': 'Trade', '/sources': 'Sources & methods' })[path] ?? 'Page not found'} | Malaysia in Numbers`;
  document.title = title;
  document.querySelectorAll('.top-nav a').forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${path}` || (path === '/' && link.getAttribute('href') === '#/'));
  });
  if (resetScroll) window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', () => render());
app.addEventListener('input', (event) => {
  if (event.target.id === 'state-search') {
    stateQuery = event.target.value;
    render({ resetScroll: false });
    const input = document.getElementById('state-search');
    input.focus();
    input.setSelectionRange(stateQuery.length, stateQuery.length);
  }
});
app.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  if (event.target.closest('.back-top')) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (event.target.closest('[data-sort-states]')) {
    statesAscending = !statesAscending;
    render({ resetScroll: false });
  }
});
render();
