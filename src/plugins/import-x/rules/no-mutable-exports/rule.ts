import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-mutable-exports",
  description: "Forbid the use of mutable exports with `var` or `let`.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/no-mutable-exports.md",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
