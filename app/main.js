import { deals } from './deals-data.js';
import { filterAndSort } from './modules/filters.js';
import { renderStats } from './modules/stats.js';
import { renderCard } from './modules/cards.js';
import { buildControls } from './modules/controls.js';
import { readHash, writeHash } from './modules/hash-state.js';

const grid = document.querySelector('#deals');
function updateResults(state) {
  const results = filterAndSort(deals, state);
  grid.replaceChildren(...results.map(renderCard));
  document.querySelector('#result-count').textContent = `${results.length} of ${deals.length} deals`;
  document.querySelector('#empty').hidden = results.length !== 0;
  document.querySelector('#sort-note').textContent = state.sort === 'best' ? 'Evidence first. Then the savings.' : ({ discount: 'The biggest percentage savings first.', lowest: 'The lowest sale prices first.', highest: 'The highest sale prices first.' })[state.sort];
  writeHash(state);
}
renderStats(document.querySelector('#summary'), deals);
const controls = buildControls(document.querySelector('#controls'), deals, readHash(), updateResults);
function applyHashState() {
  controls.sync(readHash());
  updateResults(controls.getState());
}
document.querySelector('#clear-empty').addEventListener('click', controls.reset);
window.addEventListener('hashchange', () => {
  if (location.hash === '#how' || location.hash === '#results') return;
  applyHashState();
});
applyHashState();
