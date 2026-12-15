# F3: "gone from the lockfile" means the root importer and the prod closure

## the fork

the wish's outcome says `@ehmpathy/error-fns` is "gone from package.json and the lockfile". after the removal, the lockfile still lists it: dev dependencies pull versions of it (`sdk-logs`, `simple-log-methods`, `test-fns`, `simple-async-tasks`, `as-procedure`, `procedure-fns`, `uni-time`, `type-fns`, `visualogic`).

options:
- (a) take the outcome literally: purge every `error-fns` entry from the lock. that needs a change to which dev tools this repo uses, a different wish with no consumer gain
- (b) take the outcome by its purpose: gone from the root importer (`pnpm-lock.yaml:11-13`) and from the prod closure, which is what consumers install

## taken: (b)

- the wish's `.why` names the harm as "install weight and a supply path for every consumer". consumers never install dev deps, so (b) removes the whole harm
- evidence: `pnpm why @ehmpathy/error-fns --prod` prints no path; the prod closure reads 30, down from 35; the text diff of the lock is the 3-line importer entry alone
- (a) would change the dev tools of this repo, at a cost to the repo and no gain to a consumer

## verdict

upheld by the proknow shepherd when it approved the vision on 2026-12-15 ("scope exact; the read sound"). the vision records the choice under open questions, tagged [answered].

## rework: clean

if a literal purge is wanted, it is a separate wish about the dev tools; no part of this pr blocks it.

## confidence: ruled
