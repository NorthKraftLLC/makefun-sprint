# Minimum Spanning Tree Blitz — fastest exact solver

[![make.fun · Minimum Spanning Tree Blitz](https://make.fun/badge/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa.svg)](https://make.fun/bounty/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa)
[![rank](https://make.fun/badge/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa/NorthKraftLLC/makefun-sprint/rank.svg)](https://make.fun/bounty/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa/NorthKraftLLC/makefun-sprint/reward.svg)](https://make.fun/bounty/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa)

Entry for make.fun's ["Minimum Spanning Tree Blitz: Fastest Solver Wins"](https://make.fun/bounty/u-hamsyh-minimum-spanning-tree-blitz-fastest-solver-0ebf78fa), in Node 22 with no dependency and no import on the measured path.

## What it does

Reads one graph from **standard input** — the vertex count and edge count on the first line, then one line per edge with two 0-based endpoints and an integer weight — and prints one integer: the exact total weight of the graph's minimum spanning tree, or `-1` when the graph is not connected.

```sh
printf '3 3\n0 1 5\n1 2 7\n0 2 9\n' | node main.ts
# 12
```

## How it is built

- **Parse** — the edge list is read off the byte buffer by a hand-rolled scanner: no `split`, no `map`, no intermediate strings, and three integers per line pulled straight into `Int32Array` / `Float64Array` endpoints and weights while it tracks the weight range.
- **Order** — edges are sorted by weight with an LSD radix sort over typed arrays: one counting-sort pass per 8-bit digit, with only as many passes as the weight range actually needs (one pass when every weight is equal), stable, so equal weights stay cheap. Weights are re-based by their minimum so signed weights sort as unsigned keys.
- **Cut** — Kruskal's greedy cut over a union-find in typed arrays with path halving and union by size, stopping the moment one component is left, so a graph whose spanning tree is complete early pays nothing for the rest of its sorted edges.
- **Cheap rejections first** — `V < 2` answers immediately, and a graph with fewer than `V - 1` edges cannot be connected, so it answers `-1` without any sort.

If standard input carries nothing (a driver handing the case over as a file), the entry falls back to the `MAKEFUN_INPUT_DIR/<id>.in` file the other competitions use, so the same program answers either delivery.

## How it was tested

Correctness is checked against an independent reference Kruskal (an array sort over edge objects, a recursive find, and a connectivity count), each case in its own run:

| shape | what it pins down |
| --- | --- |
| the brief's own shape (`3 3 / 0 1 5 / 1 2 7 / 0 2 9` -> `12`) | the contract itself |
| one vertex, no edges, two components plus an isolated vertex | `-1` and the empty tree |
| self-loops, parallel edges, a bridge | loops never widen the tree, duplicates never double-count |
| negative weights, `2147483647`, `-2147483648` | signed weights and the 32-bit edges of the range |
| weights of `4294967296` and `-4294967296` | the > 32-bit comparison-sort path, still exact |
| all-equal weights over 1000 vertices | the one-pass radix path |
| a dense 40-vertex graph, a 60-vertex random forest, a 50-vertex signed random graph | dense and sparse shapes |
| 12 randomised graphs across weight caps of 1, 2, 10, 1000, 100000 and `2147483647` | the sweep that caught two bad hand-computed expectations in the harness itself |

Determinism holds: every answer is a pure function of the input bytes (no clock, no randomness, no iteration order that could vary).

Benchmarks, min of three runs on one core, measured against a do-nothing `node -e ''` control at ~32 ms:

| graph | edges | input | wall clock | result |
| --- | --- | --- | --- | --- |
| sparse, V = 200,000 | 1,000,000 | 22.6 MB | 188 ms | correct |
| sparse, V = 100,000 | 200,000 | 4.3 MB | 87 ms | correct |
| dense, V = 2,000 | 2,000,000 | 37.3 MB | 277 ms | correct |
| dense, V = 1,000 | 500,000 | 8.8 MB | 110 ms | correct |
| all weights equal, V = 100,000 | 500,000 | 6.9 MB | 89 ms | correct |
| all weights equal, V = 2,000 | 2,000,000 | 21.7 MB | 165 ms | correct |
| weights to `2147483647`, V = 100,000 | 500,000 | 11.1 MB | 122 ms | correct |
| near-limit, V = 500,000 | 500,000 | 11.5 MB | 133 ms | correct |
| 5,000,000 edges, V = 1,000,000 | 5,000,000 | 118 MB | 750 ms, 421 MB peak RSS | correct |
| a 10-vertex graph | 100 | 1.4 KB | 58 ms | correct |

So a million edges cost ~157 ms on top of interpreter start-up, and the largest case the brief plausibly allows still finishes inside a second and inside the sandbox's 1 GB. The weight range decides the sort: one pass for equal weights, four for a 32-bit range.

## Limitations

It assumes the input is well formed per the brief: `V E` on the first line, then exactly `E` lines of `u v w`. Vertices are read as signed integers, so a vertex count above 2,147,483,647 (an edge case no sane generator produces) would not fit the typed arrays. The answer is accumulated as a JavaScript number, exact while the total stays under 2^53, which any weighting built from 32-bit integers over even 10^7 edges satisfies. Standard input is the documented delivery; the file fallback is a courtesy, not a second contract.