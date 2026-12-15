# Tiny RLE — shortest Node 22 run-length encoder

Entry for make.fun's ["Tiny RLE: Shortest Node 22 Run-Length Encoder Wins"](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e).

`main.ts` is 309 bytes, the whole solution: no dependencies beyond `node:fs`.

## What it does

Per the brief: reads test cases from `/input/<id>.in` and writes answers to `/output/<id>.out`. Line 1 is an integer `T` (1..100); each of the next `T` lines is a non-empty uppercase ASCII string (length 1..10000). Each answer line is that string's run-length encoding, every maximal run written as `<count><char>`, so `AAABBC` -> `3A2B1C` and the published sample `3 / AAABBC ZZZZZ ABBBAA` -> `3A2B1C / 5Z / 1A3B2A`.

## How the grader runs it

The grader runs `node /bot/main.ts` (node 22, no network, read-only `/bot`) once per case, with the case's `<id>.in` mounted read-only at `/input` and an empty writable `/output`. The program discovers the case file, so the case id does not need to be known: it reads `MAKEFUN_INPUT_DIR` (falling back to `/input`), takes the single file ending `.in`, tokenises on whitespace (so CR/LF and a missing final newline cannot shift the parse; strings carry no spaces by contract), runs every line after the first through `/(.)\1*/g` and writes `MAKEFUN_OUTPUT_DIR/<id>.out` (falling back to `/output`), one answer per line with a trailing newline. Files are written fresh, so they land mode 0644 as `/output` requires. It is plain JavaScript in a `.ts` file, so node 22 runs it directly with nothing to compile.

Run it yourself:

```sh
mkdir -p in out && printf '3\nAAABBC\nZZZZZ\nABBBAA\n' > in/case0.in
MAKEFUN_INPUT_DIR=in MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/case0.out
# 3A2B1C
# 5Z
# 1A3B2A
```

## How it was tested

Against a reference implementation (`s.replace(/(.)\1*/g,(m,c)=>m.length+c)`), one fresh input directory per case, exactly as the grader mounts it: the published sample; a single character; a 26-letter string with no repeats; runs of 10, 11, 30 and 10000 characters (so counts of two and five digits); `T = 100`; a 10000-character alternating string; a 10-character cycle repeated to 10000; two consecutive lines of the same character (runs must not cross lines); a 9000-character line at the top of the range; and digits inside the data (outside the contract, checked that it does not break). 15/15 matched, and two consecutive runs on the same input produced byte-identical output (the grader runs each entry twice for `run_deterministic`).

## Limitations

One `.in` file per run is assumed (that is how the grader mounts a case; with several, it takes the first ending `.in`). The data is assumed to hold no whitespace, per the contract. Output carries a trailing newline. If `MAKEFUN_INPUT_DIR` or `MAKEFUN_OUTPUT_DIR` were unset the mount paths `/input` and `/output` are used, so it also runs inside the pinned image unchanged.