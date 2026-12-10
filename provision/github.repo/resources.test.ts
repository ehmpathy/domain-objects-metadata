import { DeclaredGithubRepo } from 'declastruct-github';
import { given, then, when } from 'test-fns';

import pkgJson from '../../package.json';
import { getResources } from './resources';

describe('getResources', () => {
  given('this repo, a public npm package', () => {
    when('the github repo declaration is built', () => {
      then('package.json declares "private": false, explicitly', () => {
        // npm refuses to publish a `private: true` package, and the wish reads an absent field as private
        expect(pkgJson.private).toBe(false);
      });

      then('the declared repo visibility is public', async () => {
        // a `private` visibility here flips the live public repo to private on the next apply from main
        const resources = await getResources();
        const repo = resources.find(
          (resource): resource is DeclaredGithubRepo =>
            resource instanceof DeclaredGithubRepo,
        );
        expect(repo?.visibility).toEqual('public');
      });
    });
  });
});
