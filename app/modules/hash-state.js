export const defaults = { q: '', category: '', store: '', min: '0', verdict: '', sort: 'best' };

export function readHash() {
  const params = new URLSearchParams(location.hash.slice(1));
  const state = { ...defaults };
  for (const key of Object.keys(defaults)) if (params.has(key)) state[key] = params.get(key);
  if (!['0', '10', '25', '40'].includes(state.min)) state.min = '0';
  if (!['best', 'discount', 'lowest', 'highest'].includes(state.sort)) state.sort = 'best';
  if (state.verdict === 'Good discount no history') state.verdict = 'Good discount, no history';
  return state;
}

export function writeHash(state) {
  const params = new URLSearchParams();
  for (const key of Object.keys(defaults)) if (state[key] !== defaults[key]) params.set(key, state[key]);
  history.replaceState(null, '', `${location.pathname}${location.search}${params.size ? `#${params}` : ''}`);
}
