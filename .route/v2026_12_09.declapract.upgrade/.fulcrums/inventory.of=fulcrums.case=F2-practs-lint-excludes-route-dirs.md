# F2-practs-lint-excludes-route-dirs

## .the fork

`test:lint:practs` (written by the upgrade) runs an unanchored `git grep '@declapract[:]review'`. it matches the declapract.upgrade route's own stone files, which name the marker in prose. three repairs:
- exclude `.route/**` and `.behavior/**` pathspecs from the grep
- anchor the pattern to the marker forms the `markers` skill admits (`//`, `/*`, ` *`, `#` lead, or a `"@declapract:review":` json key)
- leave it; route files stay out of commits

## .taken

exclude `.route/**` and `.behavior/**`.

## .why

- route dirs contain route artifacts — stones, yields, reviews — never source a codemod writes into; a marker there is never owed
- a route's own text quotes marker forms verbatim (e.g. a yield entry that starts with a backtick-quoted marker example), so an anchored pattern could still trip on a future stone or yield line
- route dirs get committed (`.gitattributes` marks `.route/**` linguist-generated), so "leave it" fails `test-lint` in ci
- the exclusion keeps the grep's coverage of real source byte-identical
- upstream weighed this exact exclude in fulcrum F06 (`declapract-typescript-ehmpathy`, `.behavior/v2026_12_04.fix-lint-fails-on-review-markers/`): it took "no exclude" at 70%, only because 0 misfires were on record, and named "the first driver to quote a marker" as the stat that flips it. this route is that misfire; F06's verdict still awaits commander review

## .rework

clean: one command string in `package.json`. to switch to the anchored form, replace the pattern; no other file reads it.

## .confidence, why not higher

85%. the next `declapract apply` may rewrite the command to the practice's version (the `package.json` best-practice fix overwrites npm commands), and so undo this until upstream ships a fix — the reseed covers that. and the upstream owner may prefer the anchored pattern, in which case this repo should adopt theirs.

## .where

`package.json` → `scripts.test:lint:practs`.

## .verdict

awaits human review.
