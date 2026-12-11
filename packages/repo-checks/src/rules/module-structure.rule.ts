import type { RepoFile, Rule, Violation } from '../violation';

const MODULE_PARENTS = [
  /^packages\/design-system\/src\/(tokens|theme|motion|interactions|icons|primitives|components)\/([^/]+)\//,
  /^apps\/[^/]+\/src\/(features|shared|stories|sections)\/([^/]+)\//,
  /^apps\/api\/src\/([^/]+)\/([^/]+)\//,
];

const LAYERS = [
  /^packages\/design-system\/src\/(tokens|theme|motion|interactions|icons|primitives|components)\//,
];

const NAMED_SOURCE = /^(packages\/(?!repo-checks\/)[^/]+\/src|apps\/[^/]+\/src)\//;
const FOLDER = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const FILE_NAME =
  /^(index\.tsx?|[A-Z][A-Za-z0-9]*\.(component|screen)\.tsx|use[A-Z][A-Za-z0-9]*\.hook\.ts|[a-z0-9]+(-[a-z0-9]+)*\.(tokens|styles|types|utils|constants|motion|store|context|data|schema|routes|client|test)\.tsx?|[a-z0-9]+(-[a-z0-9]+)*\.styles\.css)$/;

function moduleRoot(path: string): string | undefined {
  for (const pattern of MODULE_PARENTS) {
    const match = pattern.exec(path);
    if (match) return match[0];
  }
  return undefined;
}

function layerRoot(path: string): string | undefined {
  for (const pattern of LAYERS) {
    const match = pattern.exec(path);
    if (match) return match[0];
  }
  return undefined;
}

function missingIndexes(paths: ReadonlySet<string>): Violation[] {
  const roots = new Set<string>();
  for (const path of paths) {
    const module = moduleRoot(path);
    const layer = layerRoot(path);
    if (module) roots.add(module);
    if (layer) roots.add(layer);
  }
  return [...roots]
    .filter((root) => !paths.has(`${root}index.ts`) && !paths.has(`${root}index.tsx`))
    .map((root) => ({
      rule: 'module-structure',
      path: root,
      detail: 'Every module needs an index.ts that is its only public entry.',
    }));
}

function badNames(files: readonly RepoFile[]): Violation[] {
  return files
    .filter((file) => NAMED_SOURCE.test(file.path))
    .flatMap((file) => {
      const parts = file.path.replace(NAMED_SOURCE, '').split('/');
      const name = parts.pop() ?? '';
      const folders = parts.filter((folder) => !FOLDER.test(folder));
      const problems: Violation[] = folders.map((folder) => ({
        rule: 'module-structure',
        path: file.path,
        detail: `Folder "${folder}" must be kebab-case.`,
      }));
      if (!FILE_NAME.test(name)) {
        problems.push({
          rule: 'module-structure',
          path: file.path,
          detail:
            'File names follow Name.component.tsx, Name.screen.tsx, useName.hook.ts, name.<role>.ts, name.styles.css or index.ts.',
        });
      }
      return problems;
    });
}

export const moduleStructure: Rule = {
  name: 'module-structure',
  check: (files) => [
    ...missingIndexes(new Set(files.map((file) => file.path))),
    ...badNames(files),
  ],
};
