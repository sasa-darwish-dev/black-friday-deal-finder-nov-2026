export const verdicts = ['Record low', 'Strong price', 'Good discount, no history', 'Routine sale'];
export const discountPercent = deal => (deal.usual - deal.sale) / deal.usual * 100;

export function filterAndSort(deals, state) {
  const query = state.q.trim().toLocaleLowerCase();
  const matches = deals.filter(deal =>
    (!query || `${deal.product} ${deal.store} ${deal.category}`.toLocaleLowerCase().includes(query)) &&
    (!state.category || deal.category === state.category) &&
    (!state.store || deal.store === state.store) &&
    discountPercent(deal) + 0.000001 >= Number(state.min) &&
    (!state.verdict || deal.verdict === state.verdict));
  const byDiscount = (a, b) => discountPercent(b) - discountPercent(a);
  const sorts = {
    best: (a, b) => verdicts.indexOf(a.verdict) - verdicts.indexOf(b.verdict) || byDiscount(a, b),
    discount: byDiscount,
    lowest: (a, b) => a.sale - b.sale,
    highest: (a, b) => b.sale - a.sale,
  };
  return matches.sort(sorts[state.sort] || sorts.best);
}
