import { describe, expect, it } from 'vitest';
import { repoRules } from '.';

const file = (path: string, text = '') => ({ path, text });
const check = (...files: ReturnType<typeof file>[]) =>
  repoRules
    .flatMap((rule) => rule.check(files))
    .map((violation) => `${violation.rule} ${violation.path}`)
    .sort();

const longFile = 'x\n'.repeat(400);

describe('repo rules', () => {
  it('passes a clean repo, including comment-like text in strings, a shebang, tool-generated files, the prototype and the root README', () => {
    expect(
      check(
        file('apps/mobile/src/features/today/index.ts', 'export const today = 1;\n'),
        file(
          'apps/mobile/src/features/today/today.utils.ts',
          "const url = 'https://x.dev';\nconst t = `/* no */`;\nconst r = /\\/\\//;\n",
        ),
        file('apps/api/src/index.ts'),
        file('apps/api/src/routes/tally/index.ts'),
        file('apps/api/src/routes/tally/tally.routes.ts'),
        file('apps/landing/src/index.tsx'),
        file('apps/landing/src/page.styles.css'),
        file('apps/landing/src/sections/hero/index.ts'),
        file('apps/landing/src/sections/hero/hero.styles.css'),
        file('tools/run.ts', '#!/usr/bin/env bun\nconst a = 1;\n'),
        file(
          'apps/mobile/.gitignore',
          '\n# @generated expo-cli sync-2b81\n# by expo-cli\n\nexpo-env.d.ts\n',
        ),
        file('prototype/src/app.html', longFile),
        file('README.md', '# FiberMax\n'),
      ),
    ).toEqual([]);
  });

  it('flags comments in every language, markdown, long files and broken module structure', () => {
    expect(
      check(
        file('a.tsx', 'const a = 1;\n// note\nconst b = /* x */ 2;\nconst c = <V>{/* y */}</V>;\n'),
        file('a.css', 'a{color:red}/* x */'),
        file('a.html', '<p>hi</p><!-- x --><script>let a = 1; // y\n</script>'),
        file('a.py', '"""doc"""\nx = 1  # note\n'),
        file('a.yml', '# top\nkey: value\n'),
        file('apps/api/README.md'),
        file('docs/a.mdx'),
        file('big.ts', longFile),
        file('packages/design-system/src/components/button/Button.component.tsx'),
        file('packages/design-system/src/components/index.ts'),
        file('apps/mobile/src/features/today/index.ts'),
        file('apps/mobile/src/features/today/helpers.ts'),
        file('apps/mobile/src/features/today/MealRow/MealRow.component.tsx'),
        file('apps/api/src/routes/tweaks/tweaks.routes.ts'),
        file('apps/api/src/shared/anthropic/client.ts'),
        file('apps/landing/src/sections/no-guilt/index.ts'),
        file('apps/landing/src/sections/no-guilt/NoGuilt.css'),
      ),
    ).toEqual([
      'max-lines big.ts',
      'module-structure apps/api/src/routes/tweaks/',
      'module-structure apps/api/src/shared/anthropic/',
      'module-structure apps/api/src/shared/anthropic/client.ts',
      'module-structure apps/landing/src/sections/no-guilt/NoGuilt.css',
      'module-structure apps/mobile/src/features/today/MealRow/MealRow.component.tsx',
      'module-structure apps/mobile/src/features/today/helpers.ts',
      'module-structure packages/design-system/src/components/button/',
      'no-comments a.css:1',
      'no-comments a.html:1',
      'no-comments a.html:1',
      'no-comments a.py:1',
      'no-comments a.py:2',
      'no-comments a.tsx:2',
      'no-comments a.tsx:3',
      'no-comments a.tsx:4',
      'no-comments a.yml:1',
      'no-markdown apps/api/README.md',
      'no-markdown docs/a.mdx',
    ]);
  });
});
