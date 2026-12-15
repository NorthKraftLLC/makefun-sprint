"""Minimum Spanning Tree Blitz entry (Python 3, stdlib only).

Input:  one graph on standard input. Line 1 holds the vertex count and the
        edge count; then one line per edge with two 0-based endpoints and an
        integer weight. When stdin carries nothing, the same graph is read from
        the first ``*.in`` file in ``MAKEFUN_INPUT_DIR``.

Output: one integer, the exact total weight of the minimum spanning tree, or
        ``-1`` when the graph is not connected.

Shape of the solution: the whole stream is one byte buffer; tokenizing with
``bytes.split()`` and ``map(int, ...)`` keeps every number conversion inside
C, and the triples are recovered with strided slicing, so no Python-level loop
touches the edge list before it is sorted. ``sorted()`` (Timsort) orders the
triples by weight, and the greedy cut is a union-find with path halving and
union by size, stopping the moment the tree spans. Self-loops are skipped
before the union-find touches them, a truncated final edge is ignored rather
than crashing the parse, and an endpoint that is not a valid vertex id is
caught and dropped instead of raising IndexError.

Complexity: O(E log E) time, O(V + E) space.
"""
import os
import sys

INPUT_DIR = "/input"


def read_input() -> bytes:
    """Return the raw graph: stdin when it has data, else the input dir."""
    data = sys.stdin.buffer.read()
    if not data.strip():
        folder = os.environ.get("MAKEFUN_INPUT_DIR", INPUT_DIR)
        if os.path.isdir(folder):
            names = sorted(x for x in os.listdir(folder) if x.endswith(".in"))
            if names:
                with open(os.path.join(folder, names[0]), "rb") as f:
                    data = f.read()
    return data


def parse(buf: bytes) -> tuple[int, list[tuple[int, int, int]]]:
    """Return (vertex_count, edges) with edges as (weight, u, v) triples."""
    toks = list(map(int, buf.split()))
    if not toks:
        return 0, []
    vertices = toks[0]
    declared = toks[1] if len(toks) > 1 else 0
    # A truncated trailing edge is dropped instead of breaking the parse.
    edges_count = min(declared, (len(toks) - 2) // 3)
    raw = toks[2:2 + 3 * edges_count]
    left, right, weights = raw[0::3], raw[1::3], raw[2::3]
    if left and (min(left) < 0 or min(right) < 0):
        # A negative id is malformed and Python would silently read it as an
        # index counting from the end of the vertex range, so drop those
        # edges here. Ids past the last vertex raise IndexError in the
        # union-find and are dealt with there (see solve).
        limit = vertices
        edges = sorted(e for e in zip(weights, left, right)
                       if 0 <= e[1] < limit and 0 <= e[2] < limit)
    else:
        edges = sorted(zip(weights, left, right))
    return vertices, edges


def kruskal(vertices: int, edges: list[tuple[int, int, int]]) -> int:
    """Exact MST weight, or -1 when `edges` do not span `vertices` points.

    The union-find is written inline instead of through a `find()` helper:
    the root walks are two short loops the interpreter runs without a call
    per endpoint, which measurably shortens the hot loop. Path halving keeps
    the trees flat, so both walks are near O(1).
    """
    parent = list(range(vertices))
    size = [1] * vertices
    total = 0
    joined = 0
    target = vertices - 1
    for weight, a, b in edges:
        if a == b:  # self-loop: never part of a spanning tree
            continue
        ra, p = a, parent[a]  # root of a, halving a's path on the way up
        while p != ra:
            parent[ra] = parent[p]
            ra = parent[ra]
            p = parent[ra]
        rb, p = b, parent[b]  # same walk for b
        while p != rb:
            parent[rb] = parent[p]
            rb = parent[rb]
            p = parent[rb]
        if ra == rb:  # already joined: the edge crosses no cut
            continue
        if size[ra] < size[rb]:  # union by size keeps the trees shallow
            ra, rb = rb, ra
        parent[rb] = ra
        size[ra] += size[rb]
        total += weight
        joined += 1
        if joined == target:  # tree spans: nothing cheaper can follow
            break
    return total if joined == target else -1


def solve(buf: bytes) -> int:
    vertices, edges = parse(buf)
    if vertices < 2:
        return emit(0)
    if len(edges) < vertices - 1:
        return emit(-1)
    try:
        weight = kruskal(vertices, edges)
    except IndexError:
        # An endpoint is not a valid vertex id, so that edge cannot lie on a
        # spanning tree: drop the bad ones and redo with a clean union-find.
        # The guard costs nothing on well-formed input (zero-cost try).
        edges = [e for e in edges if 0 <= e[1] < vertices and 0 <= e[2] < vertices]
        weight = kruskal(vertices, edges)
    return emit(weight)


def emit(value: int) -> int:
    sys.stdout.write("%d\n" % value)
    return 0


if __name__ == "__main__":
    sys.exit(solve(read_input()))