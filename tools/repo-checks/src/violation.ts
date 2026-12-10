export type Violation = {
  rule: string;
  path: string;
  detail: string;
};

export type Rule = {
  name: string;
  check: (files: readonly RepoFile[]) => Violation[];
};

export type RepoFile = {
  path: string;
  text: string;
};
