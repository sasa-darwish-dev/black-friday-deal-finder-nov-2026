import { verdicts } from './filters.js';

export function buildControls(form, deals, initial, onChange) {
  form.innerHTML = `<div class="filter-row"><label class="search-label"><span class="sr-only">Search products, stores or categories</span><span class="search-icon" aria-hidden="true">⌕</span><input type="search" name="q" placeholder="Find your next good deal…" autocomplete="off"></label><label>Store<select name="store"><option value="">All stores</option></select></label><label>Min. discount<select name="min"><option value="0">Any discount</option><option value="10">10% or more</option><option value="25">25% or more</option><option value="40">40% or more</option></select></label><label>Verdict<select name="verdict"><option value="">All verdicts</option></select></label><label>Sort by<select name="sort"><option value="best">Best verdict first</option><option value="discount">Biggest discount</option><option value="lowest">Lowest price</option><option value="highest">Highest price</option></select></label><button type="button" class="reset">Reset</button></div><div class="category-row" role="group" aria-label="Category"><span class="category-caption">BROWSE</span></div>`;
  const addOptions = (name, values) => {
    for (const value of values) form.elements[name].add(new Option(value, value));
  };
  addOptions('store', [...new Set(deals.map(deal => deal.store))].sort());
  addOptions('verdict', verdicts);
  const categories = ['', ...new Set(deals.map(deal => deal.category))];
  let category = initial.category;
  const chips = [];
  for (const value of categories) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.textContent = value || 'All deals';
    button.dataset.category = value;
    button.addEventListener('click', () => { category = value; emit(); });
    chips.push(button);
    form.querySelector('.category-row').append(button);
  }
  const getState = () => ({ ...Object.fromEntries(new FormData(form)), category });
  const updateChips = () => chips.forEach(chip => chip.setAttribute('aria-pressed', String(chip.dataset.category === category)));
  const emit = () => { updateChips(); onChange(getState()); };
  const sync = state => {
    category = categories.includes(state.category) ? state.category : '';
    for (const key of ['q', 'store', 'min', 'verdict', 'sort']) {
      form.elements[key].value = state[key];
      if (form.elements[key].selectedIndex === -1) form.elements[key].selectedIndex = 0;
    }
    updateChips();
  };
  form.addEventListener('submit', event => event.preventDefault());
  form.elements.q.addEventListener('input', emit);
  form.addEventListener('change', emit);
  form.querySelector('.reset').addEventListener('click', () => { form.reset(); category = ''; emit(); });
  sync(initial);
  return { sync, getState, reset: () => form.querySelector('.reset').click() };
}
