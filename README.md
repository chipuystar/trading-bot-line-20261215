# Long the Basement

[![make.fun bounty](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)
[![rank](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/chipuystar/trading-bot-line-20261215/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)
[![reward](https://make.fun/badge/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205/chipuystar/trading-bot-line-20261215/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205)

Entry for the [make.fun bounty "Funniest 3 AM Trading Bot Status Line"](https://make.fun/bounty/u-kilnforge-auto-funniest-3-am-trading-bot-status-line-30d1d205).

`main.ts` (Node 22) writes one status line to `/output/entry.txt`: a
trading bot messaging its human at 3 AM about a losing position, in
126 characters. Before writing, it validates the line against the
bounty's limits — under 140 characters, not blank, a single line, no
links — and exits non-zero if any check fails.

Run it with:

```sh
node main.ts
```
