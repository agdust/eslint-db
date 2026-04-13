/** Enum-like tag objects to avoid typos in rule data. */
export const tags = {
  /** category: — what kind of problem does it address? */
  category: {
    error: "category:error",
    bestPractice: "category:best-practice",
    style: "category:style",
    naming: "category:naming",
    performance: "category:performance",
    security: "category:security",
    a11y: "category:a11y",
  },
  /** scope: — what ecosystem/runtime does it apply to? */
  scope: {
    typescript: "scope:typescript",
    react: "scope:react",
    vue: "scope:vue",
    svelte: "scope:svelte",
    astro: "scope:astro",
    node: "scope:node",
    browser: "scope:browser",
  },
  /** feature: — what code area does it address? */
  feature: {
    variable: "feature:variable",
    import: "feature:import",
    async: "feature:async",
    regex: "feature:regex",
    type: "feature:type",
    dom: "feature:dom",
    testing: "feature:testing",
    class: "feature:class",
    function: "feature:function",
    module: "feature:module",
    array: "feature:array",
    object: "feature:object",
    string: "feature:string",
    number: "feature:number",
    errorHandling: "feature:error-handling",
  },
} as const;

type TagValues<T> = T[keyof T];
export type RuleTag =
  | TagValues<typeof tags.category>
  | TagValues<typeof tags.scope>
  | TagValues<typeof tags.feature>;

/** 1–5 scale for curated rule ratings. */
export type Rating = 1 | 2 | 3 | 4 | 5;

export interface RuleRates {
  /** 1 = trivial, 5 = very complex */
  complexity: Rating | null;
  /** 1 = niche, 5 = essential */
  usefulness: Rating | null;
  /** 1 = universally agreed, 5 = highly debated */
  controversiness: Rating | null;
  /** 1 = very project-specific, 5 = applies to every codebase */
  universality: Rating | null;
}

/** Enum-like set objects for plugin config sets (recommended, strict, etc.). */
export const sets = {
  recommended: "recommended",
  strict: "strict",
  stylistic: "stylistic",
} as const;

export type RuleSet = (typeof sets)[keyof typeof sets];

/** Enum-like ESLint rule type classification. */
export const eslintTypes = {
  problem: "problem",
  suggestion: "suggestion",
  layout: "layout",
} as const;

export type EslintType = (typeof eslintTypes)[keyof typeof eslintTypes];

export type RuleSeverity = "off" | "warn" | "error";

export interface RuleData {
  // --- Syncable fields (auto-populated from plugin meta) ---
  name: string;
  description: string;
  eslintType: EslintType;
  isDeprecated: boolean;
  replacedBy: string[];
  hasAutoFix: boolean;
  hasSuggestions: boolean;
  requiresTypeChecking: boolean;
  belongsToSet: RuleSet | null;
  docs: string;

  // --- Curated fields (nullable until human-reviewed) ---
  tags: RuleTag[];
  rates: RuleRates;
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
  verifiedVersion: string;
  rules: Record<string, RuleData>;
  configs: Record<string, ConfigData>;
}

/** Enum-like relationship type objects to avoid typos. */
export const relationshipTypes = {
  identical: "identical",
  semiIdentical: "semi-identical",
  opposite: "opposite",
  superset: "superset",
  subset: "subset",
  related: "related",
  conflict: "conflict",
  replacement: "replacement",
} as const;

export type RelationshipType =
  (typeof relationshipTypes)[keyof typeof relationshipTypes];

export interface RuleRelationship {
  type: RelationshipType;
  rules: [string, string];
  description: string;
}
