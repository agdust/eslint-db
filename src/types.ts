export type RuleCategory =
  | "possible-errors"
  | "best-practices"
  | "style"
  | "es6"
  | "variables"
  | "performance"
  | "security"
  | "accessibility"
  | "typescript"
  | "react"
  | "vue"
  | "node"
  | "imports"
  | "regexp"
  | "other";

/** 1 = trivial, 5 = very complex */
export type Complexity = 1 | 2 | 3 | 4 | 5;

/** 1 = niche, 5 = essential */
export type Usefulness = 1 | 2 | 3 | 4 | 5;

/** 1 = universally agreed, 5 = highly debated */
export type Controversiness = 1 | 2 | 3 | 4 | 5;

export type RuleType = "problem" | "suggestion" | "layout";

export type RuleSeverity = "off" | "warn" | "error";

export type FixableBy = "code" | "whitespace" | null;

export interface RuleData {
  name: string;
  description: string;
  category: RuleCategory;
  type: RuleType;
  deprecated: boolean;
  replacedBy: string[];
  fixable: FixableBy;
  hasSuggestions: boolean;
  requiresTypeChecking: boolean;
  complexity: Complexity;
  usefulness: Usefulness;
  controversiness: Controversiness;
  recommended: boolean | "strict" | "stylistic";
  docs: string;
}

export interface ConfigData {
  name: string;
  description: string;
  rules: Record<string, RuleSeverity | [RuleSeverity, ...unknown[]]>;
}

export interface PluginData {
  name: string;
  packageName: string;
  description: string;
  url: string;
  npmUrl: string;
  rules: Record<string, RuleData>;
  configs: Record<string, ConfigData>;
}

export type RelationshipType =
  | "identical"
  | "semi-identical"
  | "opposite"
  | "superset"
  | "subset"
  | "related";

export interface RuleRelationship {
  type: RelationshipType;
  rules: [string, string];
  description: string;
}
