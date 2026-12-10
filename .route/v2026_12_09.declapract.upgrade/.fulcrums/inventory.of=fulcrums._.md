# inventory.of=fulcrums

| case | title | rework | status | confidence |
|---|---|---|---|---|
| F1-package-private-false | set `"private": false`, over the upgrade's `"private": true` | clean | best-guessed | 97% |
| F2-practs-lint-excludes-route-dirs | exclude `.route/**` + `.behavior/**` from `test:lint:practs`, over an anchored pattern | clean | best-guessed | 85% |
| F3-radio-queue-stays-uncommitted | leave the live `.behavior/.radio/` queue out of the commit | clean | best-guessed | 80% |
| F4-timestamped-route-records-stay-uncommitted | leave `approvals.jsonl` + `asks.inventory.jsonl` out of the commit, over a mask or a hook exemption | clean | best-guessed | 85% |
