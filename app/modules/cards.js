import { discountPercent, verdicts } from './filters.js';

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const element = (tag, className, text) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};
const externalLink = (className, text, url) => {
  const link = element('a', className, text);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
};

export function renderCard(deal) {
  const card = element('article', 'deal-card');
  const top = element('div', 'card-top');
  top.append(element('span', 'store-badge', deal.store), element('span', 'category', deal.category));
  const title = element('h3', 'product', deal.product);
  const price = element('div', 'price-row');
  const usual = element('del', 'usual', money.format(deal.usual));
  usual.setAttribute('aria-label', `Usual price ${money.format(deal.usual)}`);
  price.append(element('strong', 'sale', money.format(deal.sale)), usual, element('span', 'discount', `${Number(discountPercent(deal).toFixed(1))}% off`));
  const verdict = element('div', `verdict verdict-${verdicts.indexOf(deal.verdict)}`);
  verdict.append(element('span', 'verdict-label', `${deal.verdict === 'Record low' ? '↘' : '✓'} ${deal.verdict}`), element('p', 'evidence', deal.evidence));
  const source = element('p', 'source');
  const [date, time, zone] = deal.checked.split(' ');
  const [, , day] = date.split('-');
  const readDate = `${Number(day)} ${new Date(`${date}T12:00:00Z`).toLocaleString('en-GB', { month: 'short', timeZone: 'UTC' })} ${date.slice(0, 4)}`;
  const sourceNames = [
    [/^NBC Select Walmart deals page/, 'NBC Select · Walmart'],
    [/^NBC Select Target deals page/, 'NBC Select · Target'],
    [/^9to5Toys Best Buy deals of the day/, '9to5Toys · Best Buy'],
    [/^NBC Select live deals page/, 'NBC Select'],
    [/^Android Authority deals roundup/, 'Android Authority'],
    [/^DealForecast record-low list/, 'DealForecast'],
    [/^Tom's Hardware Black Friday live blog/, "Tom's Hardware"],
    [/^Yahoo Shopping Black Friday live blog/, 'Yahoo Shopping'],
  ];
  const sourceName = sourceNames.find(([pattern]) => pattern.test(deal.source))?.[1] || deal.source;
  source.append('Read from ', externalLink('source-link', sourceName, deal.source_url), `, ${readDate} ${time} ${zone}`);
  const bottom = element('div', 'card-bottom');
  const storeLink = externalLink('store-link', `View at ${deal.store} ↗`, deal.url);
  storeLink.setAttribute('aria-label', `View ${deal.product} at ${deal.store} (opens in a new tab)`);
  bottom.append(storeLink);
  card.append(top, title, price, verdict, source, bottom);
  return card;
}
