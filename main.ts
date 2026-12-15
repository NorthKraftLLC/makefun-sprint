// Minimum Spanning Tree Blitz entry (Node 22, no imports on the measured path).
//
// Input:  one graph on standard input. Line 1 is the vertex count and the edge count; then one line per
//         edge, two 0-based endpoints and an integer weight.
// Output: one integer, the exact total weight of the minimum spanning tree, or -1 if the graph is not
//         connected.
//
// Shape of the solution: the edge list is parsed by hand off the byte buffer (no split, no map, no
// intermediate strings), the edges are ordered by weight with a least-significant-digit radix sort over
// typed arrays (a counting sort per 8-bit digit, with only as many passes as the weight range needs, and
// stable, so equal weights stay cheap), and the greedy cut is taken with a union-find over typed arrays
// using path halving and union by size. That loop stops as soon as one component is left, so a graph
// whose spanning tree is complete early is not paid for the rest of its sorted edges.
//
// If standard input carries nothing (a driver that hands a case over as a file instead), the entrypoint
// falls back to the same MAKEFUN_INPUT_DIR/<id>.in file the other competitions use.

const chunks = [];
process.stdin.on('data', (c) => chunks.push(c));
process.stdin.on('end', () => {
  const buf = Buffer.concat(chunks);
  chunks.length = 0;
  if (buf.length === 0) {
    import('node:fs').then((fs) => {
      const dir = process.env.MAKEFUN_INPUT_DIR || '/input';
      const name = fs.readdirSync(dir).find((x) => /\.in$/.test(x));
      solve(fs.readFileSync(dir + '/' + name));
    });
  } else solve(buf);
});

/** The MST of the graph in `buf`, or -1 when it is not connected, printed as one integer. */
function solve(buf) {
  const n = buf.length;
  let p = 0;

  /** Next signed integer in the buffer, skipping whatever separates the tokens. */
  const next = () => {
    while (p < n) {
      const c = buf[p];
      if ((c >= 48 && c <= 57) || c === 45) break;
      p++;
    }
    if (p >= n) return 0;
    let sign = 1;
    if (buf[p] === 45) {
      sign = -1;
      p++;
    }
    let x = 0;
    while (p < n) {
      const c = buf[p] - 48;
      if (c < 0 || c > 9) break;
      x = x * 10 + c;
      p++;
    }
    return sign < 0 ? -x : x;
  };

  const v = next();
  const e = next();

  if (v < 2) {
    // One vertex, or none: nothing to join, and the empty tree weighs nothing.
    process.stdout.write(String(v <= 1 ? 0 : -1) + '\n');
    return;
  }
  if (e < v - 1) {
    // Fewer edges than a spanning tree needs: it cannot be connected.
    process.stdout.write('-1\n');
    return;
  }

  const eu = new Int32Array(e);
  const ev = new Int32Array(e);
  const ew = new Float64Array(e);
  let min = 0;
  let max = 0;
  for (let i = 0; i < e; i++) {
    eu[i] = next();
    ev[i] = next();
    const w = next();
    ew[i] = w;
    if (w < min) min = w;
    if (w > max) max = w;
  }

  // The byte buffer is done with: drop it so a case of millions of edges does not hold the raw input
  // and the parsed arrays at once.
  buf = null;

  const order = new Uint32Array(e);
  const span = max - min;

  if (span <= 0xffffffff) {
    // Weights re-based to start at 0, so the radix sort can read them as unsigned digits.
    const key = new Uint32Array(e);
    for (let i = 0; i < e; i++) key[i] = ew[i] - min;
    let passes = 1;
    while (span >= 256 ** passes) passes++;
    for (let i = 0; i < e; i++) order[i] = i;
    let ka = key;
    let kb = new Uint32Array(e);
    let ia = order;
    let ib = new Uint32Array(e);
    for (let s = 0; s < passes * 8; s += 8) {
      const count = new Uint32Array(256);
      for (let i = 0; i < e; i++) count[(ka[i] >>> s) & 255]++;
      let sum = 0;
      for (let j = 0; j < 256; j++) {
        const c = count[j];
        count[j] = sum;
        sum += c;
      }
      for (let i = 0; i < e; i++) {
        const d = (ka[i] >>> s) & 255;
        const at = count[d]++;
        kb[at] = ka[i];
        ib[at] = ia[i];
      }
      const tk = ka;
      ka = kb;
      kb = tk;
      const ti = ia;
      ia = ib;
      ib = ti;
    }
    // `ia` now holds the edge indices in non-decreasing weight order.
    return forest(v, e, eu, ev, ew, ia);
  }

  // A weight range wider than 32 bits: order the same index array by comparison.
  for (let i = 0; i < e; i++) order[i] = i;
  order.sort((x, y) => ew[x] - ew[y]);
  return forest(v, e, eu, ev, ew, order);
}

/** Greedy cut over `order`: the MST total, or -1 when the graph is not connected. */
function forest(v, e, eu, ev, ew, order) {
  const parent = new Int32Array(v);
  const size = new Int32Array(v);
  for (let i = 0; i < v; i++) {
    parent[i] = i;
    size[i] = 1;
  }
  let components = v;
  let total = 0;
  for (let k = 0; k < e && components > 1; k++) {
    const edge = order[k];
    let u = eu[edge];
    let w = ev[edge];
    while (parent[u] !== u) {
      parent[u] = parent[parent[u]];
      u = parent[u];
    }
    while (parent[w] !== w) {
      parent[w] = parent[parent[w]];
      w = parent[w];
    }
    if (u !== w) {
      if (size[u] < size[w]) {
        const t = u;
        u = w;
        w = t;
      }
      parent[w] = u;
      size[u] += size[w];
      components--;
      total += ew[edge];
    }
  }
  process.stdout.write(String(components <= 1 ? total : -1) + '\n');
}