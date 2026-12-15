# F4: a clamp test for the depcheck ignore bypass rides this pr

## the fork

the guard is `test:lint:deps` (depcheck) in ci. it fails on an unused prod dep only while no ignore names it. the original defect entered through an ignore that a declapract upgrade added (`2c49dea`, #15), so a re-added ignore bypasses the guard, and no test in the repo failed when that happened. the proof for case 2 was one pasted red run in the execution yield.

options: (a) add a test that asserts no `.depcheckrc.yml` `ignores` entry is also a prod dependency, in this pr · (b) keep this pr to the one removal and record the absence

## taken: (a), reversed from an earlier (b)

the earlier call was (b), at 75%, on the maintainer's exact scope. it did not stand through the verification round:
- the verification stone's own mandate is zero omissions: a behavior with no test is written now, not itemized. case 2 is a critipath, and its bypass route is the defect's own entry route
- the stone's peer reviewer graded the gap a blocker (`ergo-acceptance-journey-coverage`: "a promise without a test that breaks when the promise breaks"), and the claim "durable clamp itemized as F4" overstated coverage
- a probe showed the cost is small: `rhx git.repo.test --what lint` passed with the `type-fns` ignore dropped, so the clamp is one ignore line out and one new test file

what landed:
- `src/infra/depcheckrc.integration.test.ts`: reads the real `.depcheckrc.yml` and `package.json`, and asserts that no ignore names a prod dependency; two fixture cases prove the check names an offender (`@ehmpathy/error-fns` ignored and declared) and names none for clean input
- `.depcheckrc.yml`: the `type-fns` ignore is out (it is also a prod dependency, imported in `src/`, so depcheck guards it now)
- proof the clamp bites on real data: before the `type-fns` ignore left, the test failed with `Expected: [] / Received: ["type-fns"]`; after, it passes

## rework: clean

the clamp is a second commit, apart from the one-line removal: revert the test file and restore the `type-fns` ignore, and the removal stands alone. no part of the removal depends on it.

## confidence: 70%

the doubt: the maintainer ruled the scope of the wish exact, and this adds a test file and one more ignore removal beyond that. the pr body names it as the one addition, so the maintainer can drop that commit if they want the removal alone.
