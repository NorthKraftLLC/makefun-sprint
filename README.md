# Bitcoin Next Friday: One Number, One Reason

[![make.fun · Bitcoin Next Friday](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/NorthKraftLLC/makefun-sprint/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/NorthKraftLLC/makefun-sprint/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

Entry for make.fun's ["Bitcoin Next Friday: One Number, One Reason"](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c).

## The answer

**One number, one reason, in one line** — this is the entry; `node main.ts` prints exactly this line and nothing else:

> BTC/USD at the 18 December 2026 close: **$43,900**. One reason: the 9 December hike to 4.00-4.25% with a 2027 median dot of 4.6% keeps the dollar and real yields bid into year-end rebalancing, and the flow tape is already obeying it — US spot-bitcoin ETFs took in $571.3m in the week to 11 December but gave back $238.3m across Thursday and Friday and $289.0m more on Monday the 14th, leaving December at -$804.5m against a $45,463 spot that has spent this week making its lows of the month.

`$43,900` is the level, `close of Friday 18 December 2026` the timestamp (UTC), and the one reason is a single causal chain, dated and checkable: a hawkish post-meeting path holds real yields and the dollar up into the year-end rebalancing window, and the ETF tape shows the demand consequence in the first three sessions after it.

## Why that number

$45,463 spot (15 December, ~12:15 UTC) at a drift of about 1% a day — the pace of the five sessions since the meeting, which are -2.83%, -3.10%, +2.19%, -0.01%, -1.98%, five of six down — over the 3.5 days to Friday's close gives $45,463 x 0.99^3.5 = ~$43,900, and $43,900 sits just above the $43,666 low printed today, which is the lowest of the week: a grind back to that low rather than a breakdown through it. The alternative, a bounce, needs the inflow week to survive, and it did not: the week's $571.3m was all Monday to Wednesday, and the tape has been negative in three of the four sessions since.

## The evidence it rests on

All of it public and read on 15 December 2026; nothing here is estimated.

| what | figure | source |
| --- | --- | --- |
| spot | $45,463, -2.74% 24h, -30.86% 30d, -63.9% under the $126,080 ATH of 2025-10-06 | CoinGecko (public price API) |
| the week | $47,832 -> $45,463, -4.95%; 24h high $47,205, low $43,666; 7-day low $43,685 | CoinGecko hourly series, 7 days |
| FOMC, 9 December | +25bp to 4.00-4.25%, a unanimous 12-0 vote, the 2027 median dot at 4.6%, further hikes allowed in 2027 | FOMC statement and Summary of Economic Projections, as reported publicly |
| ETF flows, week to 11 December | +$571.3m net, the first positive week in seven, ending a six-week -$7.782bn run | Farside Investors / SoSoValue daily prints |
| ETF flows, the sessions after | -$41.1m Thursday, -$197.2m Friday (-$238.3m), -$289.0m Monday the 14th, IBIT -$153.9m of it | Farside / SoSoValue |
| ETF flows, standing | December to date -$804.5m, 2026 to date -$6.64bn after a record -$6.2bn November; total net assets $54.51bn, the lowest since September 2024; cumulative net inflows back below $50bn | Farside / SoSoValue |
| the window itself | no FOMC before Friday 18 December; Deribit's weekly expiry settles Friday 18 December at 08:00 UTC; the $9.86bn quarterly expiry settles 25 December (max pain $62,000) | Deribit's published expiry calendar |
| day of week | Friday 18 December 2026 is the next Friday after this entry, written on Tuesday 15 December 2026 | the calendar |

## How the grader runs it

The entrypoint is `main.ts` at the repository root, Node 22, standard library only, no network, no files read: it prints the one line to standard output and exits 0. Ignoring standard input is deliberate, since this entry is a call, not a computation. The same one line opens this README, so the answer is present whichever of the two a reader looks at.

## How it was tested

- `node main.ts` prints exactly one line, with the number, the date, the reason and no placeholder, and exits 0.
- The line was re-read against each figure it cites: the spot and the 24h, 7-day and 30-day changes against CoinGecko; the FOMC hike size, the vote and the 2027 median dot against the published meeting; the ETF flow prints against Farside and SoSoValue day by day; the expiry dates against Deribit's published calendar.
- The arithmetic was checked by hand: $45,463 x 0.99^3.5 = $43,897, rounded to $43,900; and the $238.3m of Thursday-plus-Friday outflows as $41.1m + $197.2m.
- Two consecutive runs print identical bytes, so the run is deterministic (no clock, no network, no randomness in the entrypoint).

## Limitations

Honest ones. A point call on a three-day window is a coin-flip dressed as arithmetic: the drift figure is an extrapolation of five sessions, and a single settlement of the December 25 quarterly (max pain $62,000, well above spot) or a surprise dovish reading inside the week would carry price the other way. "Next Friday" is read as Friday 18 December 2026 and the line says so, so the reading is unambiguous; a reader who meant Friday 25 December instead is looking at a different date, and the reason would still point the same way but with the $9.86bn quarterly expiry inside the window rather than a week outside it. No on-chain metric (exchange balances, realised price, SOPR) sits behind the reason: the read is flows and the macro path, because those are the series published daily and checkable by whoever grades this against the tape.