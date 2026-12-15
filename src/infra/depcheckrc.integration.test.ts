import { readFileSync } from 'fs';
import { UnexpectedCodePathError } from 'helpful-errors';
import { join } from 'path';
import { given, then, when } from 'test-fns';
import { parse } from 'yaml';

/**
 * .what = tells whether a depcheck ignore, a name or a `*` glob, covers a dependency name
 * .why = depcheck honors globs in `ignores`, so an exact-name match alone would miss a glob that hides a prod dependency
 */
const isIgnoreCoverDependency = (input: {
  ignore: string;
  dependency: string;
}): boolean => {
  const pattern = input.ignore
    .replace(/[.+?^${}()|[\]\\*]/g, '\\$&')
    .replace(/\\\*/g, '.*');
  return new RegExp(`^${pattern}$`).test(input.dependency);
};

/**
 * .what = names each depcheck ignore that covers a declared prod dependency
 * .why = an ignore hides an unused prod dependency from depcheck; this is case 13 of the vision catalog, and the route by which `@ehmpathy/error-fns` sat unused until the ignore was removed (it entered via a declapract upgrade, #15)
 */
const getAllIgnoredProdDependencies = (input: {
  ignores: string[];
  dependencies: string[];
}): string[] =>
  input.ignores.filter((ignore) =>
    input.dependencies.some((dependency) =>
      isIgnoreCoverDependency({ ignore, dependency }),
    ),
  );

/**
 * .what = reads the repo's depcheck ignores and its declared prod dependencies
 * .why = the real files are the contract; a copy of them in a test would drift
 */
const getRepoIgnoresAndDependencies = (): {
  ignores: string[];
  dependencies: string[];
} => {
  const root = join(__dirname, '../..');
  const depcheckrc = parse(
    readFileSync(join(root, '.depcheckrc.yml'), 'utf-8'),
  );
  const packageJson = JSON.parse(
    readFileSync(join(root, 'package.json'), 'utf-8'),
  );

  // fail fast on a shape we do not read
  if (!Array.isArray(depcheckrc?.ignores))
    throw new UnexpectedCodePathError('.depcheckrc.yml has no ignores list', {
      depcheckrc,
    });

  return {
    ignores: depcheckrc.ignores,
    dependencies: Object.keys(packageJson.dependencies ?? {}),
  };
};

describe('depcheckrc', () => {
  given(
    '[case1] the depcheck ignores and the prod dependencies of this repo',
    () => {
      const repo = getRepoIgnoresAndDependencies();

      when('[t0] each ignore is compared to the prod dependencies', () => {
        const ignoredProdDependencies = getAllIgnoredProdDependencies(repo);

        then('no ignore names a prod dependency', () => {
          // an ignored prod dependency is invisible to depcheck: if it goes unused, no lint fails
          expect(ignoredProdDependencies).toEqual([]);
        });
      });
    },
  );

  given('[case2] an ignore that names a prod dependency', () => {
    when('[t0] each ignore is compared to the prod dependencies', () => {
      const ignoredProdDependencies = getAllIgnoredProdDependencies({
        ignores: ['yalc', '@ehmpathy/error-fns', 'rhachet*'],
        dependencies: ['domain-objects', '@ehmpathy/error-fns', 'zod'],
      });

      then('the check names the offender, so the guard bites', () => {
        expect(ignoredProdDependencies).toEqual(['@ehmpathy/error-fns']);
      });
    });
  });

  given('[case3] a glob ignore that covers a prod dependency', () => {
    when('[t0] each ignore is compared to the prod dependencies', () => {
      const ignoredProdDependencies = getAllIgnoredProdDependencies({
        ignores: ['yalc', 'rhachet*'],
        dependencies: ['domain-objects', 'rhachet-core', 'zod'],
      });

      then('the check names the glob, so the guard bites', () => {
        expect(ignoredProdDependencies).toEqual(['rhachet*']);
      });
    });
  });

  given('[case4] ignores that name no prod dependency', () => {
    when('[t0] each ignore is compared to the prod dependencies', () => {
      const ignoredProdDependencies = getAllIgnoredProdDependencies({
        ignores: ['yalc', 'rhachet*'],
        dependencies: ['domain-objects', 'zod'],
      });

      then('the check names none', () => {
        expect(ignoredProdDependencies).toEqual([]);
      });
    });
  });
});
