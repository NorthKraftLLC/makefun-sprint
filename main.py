"""Minimum Spanning Tree Blitz entry (Python 3, stdlib only).

Input:  one graph on standard input. Line 1 is the vertex count and the edge
        count; then one line per edge, two 0-based endpoints and an integer
        weight.
Output: one integer, the exact total weight of the minimum spanning tree, or
        -1 when the graph is not connected.

Shape of the solution: the edge list is parsed by hand off the byte buffer,
the edges are ordered by weight with sort() (Timsort over tuples, C speed),
and the greedy cut is a union-find with path halving and union by size. The
loop stops as soon as one component is left. If stdin is empty, the entry
reads MAKEFUN_INPUT_DIR/<id>.in instead, the same file the other entries use.
"""
import os
import sys


def read_input() -> bytes:
    data = sys.stdin.buffer.read()
    if not data:
        d = os.environ.get("MAKEFUN_INPUT_DIR", "/input")
        if os.path.isdir(d):
            name = sorted(x for x in os.listdir(d) if x.endswith(".in"))[0]
            with open(os.path.join(d, name), "rb") as f:
                data = f.read()
    return data


def solve(buf: bytes) -> int:
    toks = buf.split()
    if not toks:
        print(0)
        return 0
    it = iter(toks)

    def nxt() -> int:
        try:
            return int(next(it))
        except StopIteration:
            return 0

    v = nxt()
    e = nxt()
    if v < 2:
        print(0)
        return 0
    if e < v - 1:
        print(-1)
        return 0
    edges = []
    for _ in range(e):
        u = nxt()
        w = nxt()
        wt = nxt()
        edges.append((wt, u, w))
    edges.sort()
    parent = list(range(v))
    size = [1] * v

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total, joined = 0, 0
    for wt, a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            continue
        if size[ra] < size[rb]:
            ra, rb = rb, ra
        parent[rb] = ra
        size[ra] += size[rb]
        total += wt
        joined += 1
        if joined == v - 1:
            break
    print(total if joined == v - 1 else -1)
    return 0


if __name__ == "__main__":
    solve(read_input())