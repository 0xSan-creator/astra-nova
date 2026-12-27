# Astra Nova · Prism Flow

A 16-second replay by @0_xSan. A dozen indicators agree on Bitcoin at 08:00. One ETF headline blocks the entry. Five minutes later the synthetic price is $189.15 higher.

[Run locally](SETUP.md) · [Audit prompt](PROMPT.md) · [Source credits](CREDITS.md)

## How the desk decides

Every five minutes the replay ranks BTC and ETH. The latest headline for each asset changes its score, decaying over an hour. A tone below -0.32 vetoes the leader before liquidity, score and vote checks. Accepted positions settle at the next decision, with a 1% stop and a 0.2% cost assumption.

[Headline scoring](index.html#L8) · [Indicators](index.html#L32) · [Veto and entry](index.html#L55) · [Scripted payouts](index.html#L435)

## What the numbers mean

The display starts at $50 and ends at a preset $28,746.35. The code rescales signed trade weights using the full session, then interpolates each payout. This uses future information. The curve is an animation, unsuitable for evaluating a strategy. The terminal has no execution connection.

Across 12 hours there are 144 decisions, 35 blocks and 109 closed trades (68 wins, 41 losses). Run `node audit.cjs` to verify the ledger.
