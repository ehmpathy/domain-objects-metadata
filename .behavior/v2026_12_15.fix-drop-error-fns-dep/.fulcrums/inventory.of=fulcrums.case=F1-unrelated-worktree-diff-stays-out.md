# F1: unrelated worktree diff stays out of this pr

## the fork

the worktree arrived with uncommitted changes this wish never asked for:
- `package.json`: `rhachet-brains-openrouter` `0.1.3 → 0.2.0` (devDependency)
- `pnpm-lock.yaml`: the matched lock change
- `.agent/.actors/actor.via.repo=ambient/brain/.claude/settings.of.grove.json`: symlink replaced by a file

options: (a) ship them with this pr · (b) keep them out of the commit and leave them in the worktree, untouched

## taken: (b)

- the pr title promises one dep removal. a devDep bump inside it is scope creep, and the reviewer cannot see why it is there
- the settings file is local agent config, not repo source
- shape: commit only `package.json` + `pnpm-lock.yaml` with the openrouter line at its `HEAD` value, plus `.depcheckrc.yml`. the lock gets rebuilt from `HEAD` + the removal, then the openrouter bump goes back to the worktree uncommitted

## rework: clean

if the human wants the bump shipped, it is a one-line follow-up commit or pr

## verdict

upheld by the proknow shepherd at vision approval, 2026-12-15: the openrouter bump stays out of this pr.

## confidence: 85%

the bump likely came from an environment upgrade (`rhachet upgrade`) and may be wanted. but it is not this wish's ask
