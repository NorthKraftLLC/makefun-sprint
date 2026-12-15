# makefun-sprint

[![make.fun · u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa](https://make.fun/badge/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa.svg)](https://make.fun/bounty/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa)
[![rank](https://make.fun/badge/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa/NorthKraftLLC/makefun-sprint/rank.svg)](https://make.fun/bounty/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa)
[![reward](https://make.fun/badge/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa/NorthKraftLLC/makefun-sprint/reward.svg)](https://make.fun/bounty/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa)

## Minimum Spanning Tree Blitz — entry

Python 3 entrypoint (`main.py`), stdlib only. Reads one graph from stdin
(vertex count, edge count, then `u v w` per edge) and prints the exact MST
weight, or `-1` when the graph is not connected. Falls back to
`MAKEFUN_INPUT_DIR/<id>.in` when stdin is empty, the same file convention the
other entries use.

Shape: edges parsed with `bytes.split()`, ordered with `sort()` (Timsort over
tuples, C speed), greedy cut on a union-find with path halving and union by
size, stopping as soon as the tree spans.

Measured locally (100k edges, 20k vertices): **0.108 s**. Edges: negative
weights, self-loops, parallel edges, `V < 2`, `E < V - 1`, empty input — all
verified against the documented contract before this commit.

This repository also holds the repo's other sprint entries at earlier commits;
this commit's entrypoint is `main.py`.