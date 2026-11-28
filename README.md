[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/sasa-darwish-dev/black-friday-deal-finder-nov-2026/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/sasa-darwish-dev/black-friday-deal-finder-nov-2026/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Dealcheck: a Black Friday deal finder

A static Black Friday and Cyber Monday deal finder with 67 checked offers from 12 stores. Cards show sale and usual prices, the computed discount, an evidence-based verdict, the named source and read time, and a direct product link. Search, category, store, minimum-discount, verdict and sort controls work locally; the URL hash preserves a filtered view.

The source links and checking rule are listed in the site's [How we check](app/index.html#how) section. Prices are shown only when read from a named source, with the read time on each card. Discounts and the collection statistics are computed from the supplied prices.

Serve `app/` with `node serve.ts`, then open http://localhost:8080. `node main.ts` hands the site in.
