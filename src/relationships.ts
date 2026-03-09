import type { RuleRelationship } from "./types.js";

export const relationships: RuleRelationship[] = [
  {
    type: "identical",
    rules: ["eslint/no-unused-vars", "@typescript-eslint/no-unused-vars"],
    description:
      "TypeScript-aware extension of the core rule; the base rule should be disabled when using the extension",
  },
  {
    type: "identical",
    rules: ["eslint/no-shadow", "@typescript-eslint/no-shadow"],
    description:
      "TypeScript-aware extension of the core rule; the base rule should be disabled when using the extension",
  },
  {
    type: "identical",
    rules: ["eslint/no-implied-eval", "@typescript-eslint/no-implied-eval"],
    description:
      "TypeScript-aware extension with type-checking support; the base rule should be disabled when using the extension",
  },
  {
    type: "related",
    rules: ["eslint/no-var", "eslint/prefer-const"],
    description:
      "Both enforce modern variable declaration style; no-var bans var, prefer-const further restricts let to only when reassignment occurs",
  },
  {
    type: "related",
    rules: ["eslint/eqeqeq", "@typescript-eslint/strict-boolean-expressions"],
    description:
      "Both address type coercion in comparisons; strict-boolean-expressions is a stricter TypeScript-aware alternative",
  },
  {
    type: "related",
    rules: ["eslint/no-eval", "eslint/no-implied-eval"],
    description:
      "Both prevent eval-like code execution; no-implied-eval extends the concept to setTimeout/setInterval string arguments",
  },
  {
    type: "related",
    rules: [
      "unicorn/no-array-for-each",
      "eslint/no-restricted-syntax",
    ],
    description:
      "no-array-for-each specifically bans forEach; the same can be achieved with no-restricted-syntax using a custom selector",
  },
  {
    type: "related",
    rules: ["unicorn/no-null", "unicorn/no-useless-undefined"],
    description:
      "Both address nullish value usage patterns; no-null bans null literal, no-useless-undefined removes unnecessary undefined",
  },
  {
    type: "related",
    rules: [
      "@typescript-eslint/no-floating-promises",
      "@typescript-eslint/no-misused-promises",
    ],
    description:
      "Both catch promise-handling mistakes; no-floating-promises catches unhandled promises, no-misused-promises catches promises in wrong contexts",
  },
  {
    type: "related",
    rules: [
      "@typescript-eslint/no-unsafe-assignment",
      "@typescript-eslint/no-unsafe-call",
    ],
    description:
      "Both part of the unsafe-any family of rules; together they prevent any-typed values from silently propagating",
  },
  {
    type: "related",
    rules: [
      "@typescript-eslint/no-unsafe-call",
      "@typescript-eslint/no-unsafe-return",
    ],
    description:
      "Both part of the unsafe-any family of rules; no-unsafe-call catches calling any-typed values, no-unsafe-return catches returning them",
  },
  {
    type: "opposite",
    rules: ["unicorn/prefer-ternary", "unicorn/no-nested-ternary"],
    description:
      "prefer-ternary encourages ternary use while no-nested-ternary limits how deeply they can nest; they work together to keep ternaries simple",
  },
  {
    type: "related",
    rules: ["eslint/no-else-return", "unicorn/prefer-ternary"],
    description:
      "Both simplify conditional return patterns; no-else-return removes unnecessary else after return, prefer-ternary goes further by converting to ternary",
  },
  {
    type: "superset",
    rules: [
      "@typescript-eslint/no-explicit-any",
      "@typescript-eslint/no-unsafe-assignment",
    ],
    description:
      "no-explicit-any prevents any from being written; no-unsafe-assignment catches any that leaks through inference or external types",
  },
];
