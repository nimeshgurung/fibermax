import { describe, expect, it } from 'vitest';
import { maxLines } from './max-lines.rule';
import { moduleStructure } from './module-structure.rule';
import { noComments } from './no-comments.rule';
import { noMarkdown } from './no-markdown.rule';

const file = (path: string, text = '') => ({ path, text });

describe('no-comments', () => {
  it('finds line, block and JSX comments in TypeScript', () => {
    const text = 'const a = 1;\n// note\nconst b = /* x */ 2;\nconst c = <View>{/* y */}</View>;\n';
    expect(noComments.check([file('a.tsx', text)])).toHaveLength(3);
  });

  it('ignores comment-like text inside strings, templates and regexes', () => {
    const text = "const url = 'https://x.dev';\nconst t = `/* no */`;\nconst r = /\\/\\//;\n";
    expect(noComments.check([file('a.ts', text)])).toHaveLength(0);
  });

  it('finds comments in CSS, HTML, Python and YAML', () => {
    const found = noComments.check([
      file('a.css', 'a{color:red}/* x */'),
      file('a.html', '<p>hi</p><!-- x --><script>let a = 1; // y\n</script>'),
      file('a.py', '"""doc"""\nx = 1  # note\n'),
      file('a.yml', '# top\nkey: value\n'),
    ]);
    expect(found).toHaveLength(6);
  });

  it('allows a shebang', () => {
    expect(noComments.check([file('run.ts', '#!/usr/bin/env bun\nconst a = 1;\n')])).toHaveLength(
      0,
    );
  });
});

describe('no-markdown', () => {
  it('rejects any markdown file', () => {
    expect(noMarkdown.check([file('README.md'), file('docs/a.mdx'), file('a.ts')])).toHaveLength(2);
  });
});

describe('max-lines', () => {
  it('rejects files over 400 lines except the prototype', () => {
    const long = 'x\n'.repeat(400);
    expect(maxLines.check([file('a.ts', long), file('prototype/src/app.html', long)])).toHaveLength(
      1,
    );
  });
});

describe('module-structure', () => {
  it('requires an index for every module and layer', () => {
    const found = moduleStructure.check([
      file('packages/design-system/src/components/button/Button.component.tsx'),
      file('packages/design-system/src/components/index.ts'),
    ]);
    expect(found.map((violation) => violation.path)).toEqual([
      'packages/design-system/src/components/button/',
    ]);
  });

  it('requires an index for every api module in any area', () => {
    const found = moduleStructure.check([
      file('apps/api/src/index.ts'),
      file('apps/api/src/routes/tally/index.ts'),
      file('apps/api/src/routes/tally/tally.routes.ts'),
      file('apps/api/src/routes/tweaks/tweaks.routes.ts'),
      file('apps/api/src/shared/openrouter/openrouter.client.ts'),
      file('apps/api/src/shared/openrouter/client.ts'),
    ]);
    expect(found.map((violation) => violation.path)).toEqual([
      'apps/api/src/routes/tweaks/',
      'apps/api/src/shared/openrouter/',
      'apps/api/src/shared/openrouter/client.ts',
    ]);
  });

  it('rejects file and folder names outside the convention', () => {
    const found = moduleStructure.check([
      file('apps/mobile/src/features/today/index.ts'),
      file('apps/mobile/src/features/today/helpers.ts'),
      file('apps/mobile/src/features/today/MealRow/MealRow.component.tsx'),
    ]);
    expect(found).toHaveLength(2);
  });

  it('treats landing sections as modules and allows one stylesheet per module', () => {
    const found = moduleStructure.check([
      file('apps/landing/src/index.tsx'),
      file('apps/landing/src/page.styles.css'),
      file('apps/landing/src/sections/hero/Hero.component.tsx'),
      file('apps/landing/src/sections/hero/hero.styles.css'),
      file('apps/landing/src/sections/no-guilt/index.ts'),
      file('apps/landing/src/sections/no-guilt/NoGuilt.css'),
    ]);
    expect(found.map((violation) => violation.path)).toEqual([
      'apps/landing/src/sections/hero/',
      'apps/landing/src/sections/no-guilt/NoGuilt.css',
    ]);
  });
});
