/** Enum-like tag objects to avoid typos in rule data. */
export const tags = {
  /** category: — what kind of problem does it address? */
  category: {
    /** Catches code that is almost certainly a bug or will throw at runtime (e.g. `no-debugger`, `no-constant-condition`). */
    error: "category:error",
    /** Bans patterns whose misuse is a common source of hard-to-debug bugs, even if the code itself runs fine (e.g. `eqeqeq`, `no-implicit-coercion`, `no-bitwise`). Sits between `error` and `best-practice`. */
    bugPrevention: "category:bug-prevention",
    /** Enforces a substantive code change that affects what the program does or can do — adds branches, restricts mutation, requires handling, etc. (e.g. `default-case`, `prefer-const`, `no-var`, `consistent-return`). Test: would the runtime behavior or set of allowed programs change if the rule were enforced? If yes → `bestPractice`. */
    bestPractice: "category:best-practice",
    /** Pure visual formatting handled by a formatter — whitespace, punctuation, line breaks, character choices (e.g. `semi`, `indent`, `quotes`, `comma-dangle`, `*-spacing`). Test: would Prettier (or similar) make this rule redundant? If yes → `style`. */
    style: "category:style",
    /** Code-shape or expression-form choices with no behavioral impact — "we agreed to write code this way" (e.g. `camelcase`, `naming-convention`, `filename-case`, `no-null`, `curly`, `prefer-template`, `consistent-type-imports`). Test: does the rule pick between equivalent ways to express the same intent? If yes → `convention`. */
    convention: "category:convention",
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
  /** How simple/direct the rule's check is. 1 = heavy heuristics, cross-file analysis, data flow; 5 = bans a single AST pattern. Higher = simpler, easier to reason about. */
  simplicity: Rating | null;
  /** How much value this rule brings. 1 = formatting nitpick, 5 = catches crashing bugs or security holes. Higher = more useful. */
  usefulness: Rating | null;
  /** Agreement among practitioners. 1 = perennial source of arguments, 5 = no one disputes it. Higher = more consensus. */
  consensus: Rating | null;
  /** How much you can rely on the rule without thinking. 1 = heuristic-heavy, frequent false positives, many inline disables; 5 = always right, zero false positives (like `no-debugger`). Higher = more reliable. */
  reliability: Rating | null;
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

  // --- Curatorial gate ---
  /** Whether the curated fields below (tags, rates) and any cross-rule relationships have been human-reviewed. When `false`, consumers should hide curated info from end users. New scaffolds and LLM-generated content default to `false` until a reviewer flips it to `true`. */
  validated: boolean;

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
