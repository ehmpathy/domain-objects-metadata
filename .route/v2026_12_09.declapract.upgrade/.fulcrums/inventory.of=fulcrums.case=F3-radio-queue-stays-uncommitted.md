# F3-radio-queue-stays-uncommitted

## .the fork

the 3.3 commit stages the work tree. `.behavior/.radio/` (the dispatcher's queue of upstream reports) is untracked and not gitignored. two options:
- commit it with the rest (`--unstaged include`)
- stage every other path by name, leave the queue out (`--unstaged ignore`)

## .taken

leave it out.

## .why

- the queue is live: two records wait for the human to open the radio switch, and a drain rewrites their status. a committed copy goes stale at the next drain
- it is a mechanism's scratch data, not this upgrade's deliverable; the dreams under `.dream/`, which are committed, carry the same content
- it sits under `.behavior/`, a tree of other routes, misplaced by a dispatcher defect (dream `v2026_12_09.reseed.radio-push-misses-route-bind`)

## .rework

clean: `rhx git.stage.add .behavior/.radio` and a commit, at any time.

## .confidence, why not higher

80%. other ehmpathy repos may commit their radio queue as an audit trail; no gitignore rule here says either way.

## .where

the 3.3 commit; `.behavior/.radio/`.

## .verdict

awaits human review.
