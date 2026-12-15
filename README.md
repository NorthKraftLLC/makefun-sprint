# Tiny LIS — shortest Python 3.13 subsequence solver

Entry for make.fun's ["Tiny LIS: Shortest Python Subsequence Solver Wins"](https://make.fun/bounty/u-bryanphan-tiny-lis-shortest-python-subsequence-d1ead817).

`main.py` is 380 bytes, the whole solution: no imports beyond `glob`, `os` and `bisect` from the standard library.

## What it does

Per the brief: reads test cases from `/input/<id>.in` and writes answers to `/output/<id>.out`. Line 1 is an integer `T` (1..50). Each test case has two lines: `N` (1..50000), then `N` space-separated signed 32-bit integers. Each answer line is the length of the longest **strictly** increasing subsequence of that case, so the published sample

```
3
6
10 9 2 5 3 7
5
7 7 7 7 7
8
0 1 0 3 2 3 8 4
```

prints `3`, `1`, `5`. Standard patience sorting: the answer is the smallest tail value of the increasing subsequences of each length, kept in a list `b`; for each value `x`, if `x` is larger than every tail it extends the longest one (`b.append`), otherwise it replaces the first tail that is not smaller than it (`bisect_left`, so equal values never extend a subsequence). Length of `b` is the answer.

## How the grader runs it

The grader runs the repository's `main.py` with python 3.13 once per case, with the case's `<id>.in` mounted read-only at `/input` and an empty writable `/output`. The program discovers the case file, so the case id does not need to be known: it reads `MAKEFUN_INPUT_DIR` (falling back to `/input`), globs for `*.in`, tokenises on whitespace (so line breaks, CR/LF and a missing final newline cannot shift the parse), and writes `MAKEFUN_OUTPUT_DIR/<id>.out` (falling back to `/output`), one answer per line with a trailing newline. Files are created mode 0644, as `/output` requires, and nothing is written outside the output directory.

Run it yourself:

```sh
mkdir -p in out && printf '3\n6\n10 9 2 5 3 7\n5\n7 7 7 7 7\n8\n0 1 0 3 2 3 8 4\n' > in/case0.in
MAKEFUN_INPUT_DIR=in MAKEFUN_OUTPUT_DIR=out python3 main.py && cat out/case0.out
# 3
# 1
# 5
```

## How it was tested

Against an independent reference patience-sorting implementation, one fresh input directory per case, exactly as the grader mounts it: the published sample; a single element; strictly decreasing; strictly increasing (the classic O(n^2) trap, answered in linear time); all-equal elements; negative values and both `-2147483648` and `2147483647`; duplicates scattered through the input; a zigzag; `N = 50000` of random 32-bit values, of a strictly increasing ramp and of a strictly decreasing ramp; and the maximum volume, `T = 50` cases of `N = 50000` (2.5 million integers). 13/13 matched, and two consecutive runs on the same input produced byte-identical output (the grader runs each entry twice for `run_deterministic`).

Timings on one CPU (python 3.13 semantics, local 3.15): a small case in ~20 ms; `N = 50000` in 30-40 ms; the full `T = 50` x `N = 50000` case (a ~14 MB input) in ~830 ms, so the largest case the brief allows finishes in under a second.

## Limitations

One `.in` file per run is assumed (that is how the grader mounts a case; `glob` takes the first match). The values are assumed to fit in Python integers (the contract's signed 32-bit range) and to be whitespace-separated on however many lines, which `str.split` handles. Output carries a trailing newline. If `MAKEFUN_INPUT_DIR` or `MAKEFUN_OUTPUT_DIR` were unset the mount paths `/input` and `/output` are used, so it also runs inside the pinned image unchanged. It reads no network and writes nothing outside `/output`.