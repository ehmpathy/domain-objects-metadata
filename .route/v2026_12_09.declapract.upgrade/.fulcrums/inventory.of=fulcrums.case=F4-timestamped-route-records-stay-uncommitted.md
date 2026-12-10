# F4-timestamped-route-records-stay-uncommitted

## .the fork

the 3.3 commit halts in `.husky/check.timestamps.sh` on `.goals/asks.inventory.jsonl`, a tool record inside the route dir: a director message, copied verbatim, that names a clock time. three options:
- mask the clock in the record
- add an exemption to the hook
- leave the record out of the commit

## .taken

leave it out of the commit.

## .why

- a mask would edit a tool-owned record: each ask is keyed by a hash of its content
- the hook forbids exemptions by design, and a lock hook pins it to the practice
- the record is the achiever's log of asks, not this upgrade's deliverable; the route's stones, yields, fulcrums, and dreams still ship
- the defect sits upstream, filed as `ehmpathy/rhachet-roles-bhrain#546` (and repeats)
- the route's other stamped record, `.route/approvals.jsonl`, needs no choice: the route's own `.route/.gitignore` ignores it (`git check-ignore` → line 2, `*`)

## .rework

clean: stage the record once upstream masks its clocks.

## .the constraint this leaves

the record was untracked and not ignored, so a stage of the whole route dir would pull it back in. F5 retires this: `.gitignore` now ignores `**/.goals/asks.inventory.jsonl`, so git no longer sees the record.

## .confidence, why not higher

85%. an owner may want the asks record in git as an audit trail; then it waits for the upstream fix.

## .where

the 3.3 commit; `.route/v2026_12_09.declapract.upgrade/.goals/asks.inventory.jsonl`.

## .verdict

awaits human review. the unstage needed a human (the director ran it): no paved unstage skill exists, and `goal.guard` refuses any driver command that names `.goals/`.
