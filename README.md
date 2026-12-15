# makefun-sprint

[![make.fun · u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa](https://make.fun/badge/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa.svg)](https://make.fun/bounty/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa)
[![rank](https://make.fun/badge/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa/NorthKraftLLC/makefun-sprint/rank.svg)](https://make.fun/bounty/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa)
[![reward](https://make.fun/badge/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa/NorthKraftLLC/makefun-sprint/reward.svg)](https://make.fun/bounty/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa)

## Minimum Spanning Tree Blitz — entry

Python 3 entrypoint (`main.py`), stdlib only. Reads one graph from stdin
(vertex count, edge count, then `u v w` per edge) and prints the exact MST
weight, or `-1` when the graph is not connected. Falls back to the first
`*.in` file in `MAKEFUN_INPUT_DIR` when stdin is empty, the same file
convention the other entries use.

Shape: one byte buffer tokenized with `bytes.split()` + `map(int, ...)` (all
number conversion in C), triples recovered by strided slicing, ordered with
`sorted()` (Timsort over tuples, C speed), then a greedy cut on a union-find
with path halving and union by size whose root walks are inlined into the hot
loop. The search stops the moment the tree spans, and self-loops are skipped
before the union-find touches them. Malformed input is handled instead of
crashing: a truncated final edge is dropped, negative ids (which would alias
into Python's negative indexing) and ids past the last vertex are filtered
out via a zero-cost guard.

Measured locally (100k edges, 20k vertices): **0.109 s** best, median 0.110 s
— about 7% faster than the previous entrypoint on the same input; 300k edges
/ 50k vertices in 0.366 s. Verified against two independent references
(Prim on an adjacency list, and brute-force enumeration of every spanning
tree for small graphs): negative weights, self-loops, parallel edges, cycles,
`V < 2`, `E < V - 1`, empty and whitespace-only input, out-of-range and
negative endpoint ids, the input-dir fallback, and 300 random graphs — all
match.

This repository also holds the repo's other sprint entries at earlier commits;
this commit's entrypoint is `main.py`.