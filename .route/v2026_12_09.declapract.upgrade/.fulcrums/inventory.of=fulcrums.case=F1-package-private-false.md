# F1-package-private-false

## .the fork

the upgrade's practice `provision-github.bad-practice.implicit-package-privacy` requires an explicit `private` field, and it filled `"private": true`. the github wish now treats any value but `false` as a private repo. two options:
- keep `"private": true` — repo goes private on the next main apply; npm refuses to publish
- set `"private": false` — repo stays public; npm publish proceeds

## .taken

`"private": false`.

## .why

- `declapract.use.yml` declares `useCase: npm-package`
- `.publish-npm.yml` publishes to npm; tags up to `v0.8.1` exist, each a published release
- before the upgrade, `private` was absent → the wish declared `visibility: public`
- `true` was the practice's fail-closed default, not a choice about this repo
- upstream prescribes this exact action: the provision-github readme says "a package published to npm declares `"private": false`", set "by hand"; upstream fulcrum F110 says "the owner declares `"private": false` to publish"

## .rework

clean: one field in `package.json`. no caller depends on it beyond the wish and npm publish.

## .confidence, why not higher

97%, up from 95% once the upstream readme and F110 confirmed the owner action. upstream reserves the choice to the owner ("the wisher's call, never a practice's"), so a driver's pick is still a guess; the owner could intend to retire public distribution with this upgrade. no signal says so, and that would be an unusual change to slip into a tool upgrade.

## .where

`package.json` → `private`; read by `provision/github.repo/resources.ts`.

## .verdict

awaits human review.
