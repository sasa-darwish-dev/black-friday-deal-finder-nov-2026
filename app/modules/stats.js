import { discountPercent } from './filters.js';

export function collectionStats(deals) {
  const discounts = deals.map(discountPercent).sort((a, b) => a - b);
  const middle = Math.floor(discounts.length / 2);
  const median = discounts.length ? discounts.length % 2 ? discounts[middle] : (discounts[middle - 1] + discounts[middle]) / 2 : 0;
  return { deals: deals.length, stores: new Set(deals.map(deal => deal.store)).size, lows: deals.filter(deal => deal.verdict === 'Record low').length, median };
}

export function renderStats(container, deals) {
  const stats = collectionStats(deals);
  const items = [[stats.deals, 'checked deals'], [stats.stores, 'stores represented'], [stats.lows, 'record lows'], [`${Math.round(stats.median)}%`, 'median discount']];
  for (const [value, label] of items) {
    const item = document.createElement('div');
    const number = document.createElement('strong');
    number.textContent = value;
    item.append(number, document.createTextNode(label));
    container.append(item);
  }
}
