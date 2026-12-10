# F5-gitignore-asks-inventory-repo-wide

## .the fork

F4 left the asks inventory out of the commit, but untracked and not ignored: a stage of the whole route dir would pull it back in, and every later route in this repo would meet C1 again. two options:
- keep the stage-by-path discipline, and wait for upstream
- add one ignore line to this repo's `.gitignore` now

## .taken

add `**/.goals/asks.inventory.jsonl` to `.gitignore`.

## .why

- it is the practice-side fix upstream already asks for: `ehmpathy/declapract-typescript-ehmpathy#911` ("gitignore route ask inventories repo-wide", open), which cites four repos that shipped this file in a pr
- it adopts that fix early, in a form that matches. `#911`'s literal line, `.goals/asks.inventory.jsonl`, has a slash in the middle; per the gitignore docs, a slash at the start or middle of a pattern anchors it to the dir of its `.gitignore`. so it would miss `.route/<route>/.goals/`. the `**/` prefix matches at any depth. the practice's own source makes the same point: `src/practices/git/best-practice/.gitignore.declapract.ts` lines 18–19, "a gitignore pattern with no interior separator is unanchored -- measured with `git check-ignore -v`"
- the line sits where the practice's `fix` would put it, so `check` stays green: `defineExpectedGitignoreContents` (`src/utils/`) unions the repo's own lines, then sorts each group by plain code unit (line 197). `*` (0x2A) sorts before `.` (0x2E) and `c` before `g`, so the line goes right after `**/.claude/scheduled_tasks*`, which is where it is
- proven: after the edit, `git status --porcelain --untracked-files=all -- .route/v2026_12_09.declapract.upgrade` no longer lists the asks inventory; the route's other files still show
- it retires F4's constraint: a stage of the route dir is safe again
- the practice's timestamp hook stays as is: its own test (`case17`, from `#684`) refuses the asks log on purpose, and names a mask of the clock as the remedy. the mask belongs to the writer (`ehmpathy/rhachet-roles-bhrain#546`)

## .rework

clean: delete the one line. the next `declapract apply` may also add `#911`'s line once upstream ships it; then this line is a duplicate to drop.

## .confidence, why not higher

85%. an owner may want the asks log in git as an audit trail (F4's open question); the ignore line closes that door until removed. the line is a repo's own ignore, which the practice keeps by design (its `fix` unions extant lines), so it is not drift.

## .where

`.gitignore`, line 2, after `**/.claude/scheduled_tasks*`; the 3.4 stone.

## .verdict

awaits human review.
