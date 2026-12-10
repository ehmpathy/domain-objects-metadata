# F4-timestamped-route-records-stay-uncommitted

## .the fork

the 3.3 commit halts in `.husky/check.timestamps.sh` on two tool records inside the route dir: `.route/approvals.jsonl` (an approval's `at` instant) and `.goals/asks.inventory.jsonl` (a director message that names a clock time, copied verbatim). three options:
- mask the clock in each record
- add an exemption to the hook
- leave both records out of the commit

## .taken

leave both out of the commit.

## .why

- masks would edit tool-owned records: the approval feeds the `approved?` judge, and each ask is keyed by a hash of its content
- the hook forbids exemptions by design, and a lock hook pins it to the practice
- both are tool records, not this upgrade's deliverable; the route's stones, yields, fulcrums, and dreams still ship
- the defect sits upstream: asks inventory in `ehmpathy/rhachet-roles-bhrain#546` (and repeats), approvals in dream `v2026_12_10.reseed.route-approvals-record-carries-a-clock-stamp`

## .rework

clean: stage the two files once upstream masks their clocks.

## .confidence, why not higher

85%. an owner may want the approval record in git as an audit trail; then it waits for the upstream fix.

## .where

the 3.3 commit; `.route/v2026_12_09.declapract.upgrade/.route/approvals.jsonl`, `.route/v2026_12_09.declapract.upgrade/.goals/asks.inventory.jsonl`.

## .verdict

awaits human review. the unstage itself needs a human: no paved unstage skill exists, and `goal.guard` refuses any driver command that names `.goals/`.
