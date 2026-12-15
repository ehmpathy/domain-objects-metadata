# F2: other depcheck ignores and loose dep ranges stay out of this pr

## the fork

while the `@ehmpathy/error-fns` ignore came out, the same file and the same `dependencies` block showed neighbours of the same kind:
- other `ignores` entries that may hide an unused dep (`type-fns`, `yaml`, `test-fns`, `declastruct-aws`, `declastruct-unix-network`)
- a caret range in prod `dependencies` (`typescript: ^5.0.0`) against the pin rule, and packages declared in both blocks at different versions (`typescript`, `uuid`)

options: (a) sweep them in this pr · (b) keep this pr to the one dependency and catch a dream

## taken: (b)

- the maintainer ruled the scope of this wish "exact", and the pr title promises one removal
- the prod `typescript` range is a decision about consumers' compilers, and the dev duplicates ripple into the lock for every dev tool. neither is a small clean edit
- caught as `.dream/v2026_12_15.cleanup.stale-depcheck-ignores-and-loose-dep-ranges.md`, linked into the route's `dreams/`

## the one exception: the `type-fns` ignore, moved to F4

the clamp test (F4) needs the `type-fns` ignore gone: `type-fns` is a prod dependency that `src/` imports, so the ignore only muted a check that passes, and the clamp was red on the real repo while it stood. that single ignore leaves in this pr, recorded in F4 and in the vision's "two additions beyond the wish". the other ignores (`yaml`, `test-fns`, `declastruct-aws`, `declastruct-unix-network`) and the loose ranges stay out, as taken.

## rework: clean

if the maintainer wants the sweep here, it is a second commit on this branch or a follow-up pr; no part of this pr depends on it.

## confidence: 90%

the one doubt: a sweep of the ignores alone (not the ranges) might be small and clean once each package is read, and could ride this pr. it was not read, so it is not claimed.
