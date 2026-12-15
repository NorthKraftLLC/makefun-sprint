// Bitcoin Next Friday: One Number, One Reason — make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c
//
// The entry. Standard input is ignored: the answer is a single line naming an exact Bitcoin USD level
// for next Friday (Friday 18 December 2026) with the one reason behind it. The same line is the first
// line of the README, and the evidence it rests on is listed there.
//
// Data the line rests on, all public and read at the time of writing (15 December 2026, ~12:15 UTC):
//   spot            $45,463 (CoinGecko), -2.74% in 24h, -30.86% in 30 days, -63.9% under the $126,080 ATH
//   week            $47,832 -> $45,463 (-4.95%), today's low $43,666 the lowest print of the seven days
//   FOMC, 9 Dec     +25bp to 4.00-4.25%, a unanimous 12-0, the 2027 median dot at 4.6%, further hikes
//                   allowed in 2027; BTC broke below $50,000 straight after it
//   ETF flows       week to 11 Dec +$571.3m, the first positive week in seven (it ended a six-week
//                   -$7.782bn run), but Thu/Fri gave back $238.3m and Monday 14 Dec a further $289.0m;
//                   December to date -$804.5m, 2026 to date -$6.64bn, total net assets $54.51bn, the
//                   lowest since September 2024
//   the window      no FOMC before Friday 18 December; Deribit's weekly expiry lands on Friday 18
//                   December at 08:00 UTC, with the $9.86bn quarterly expiry coming a week later on
//                   Christmas Day, so the flow pressure of a hawkish path is not offset inside it

const ANSWER =
  'BTC/USD at the 18 December 2026 close: $43,900. One reason: the 9 December hike to 4.00-4.25% with a 2027 median dot of 4.6% keeps the dollar and real yields bid into year-end rebalancing, and the flow tape is already obeying it — US spot-bitcoin ETFs took in $571.3m in the week to 11 December but gave back $238.3m across Thursday and Friday and $289.0m more on Monday the 14th, leaving December at -$804.5m against a $45,463 spot that has spent this week making its lows of the month.';

process.stdout.write(ANSWER + '\n');