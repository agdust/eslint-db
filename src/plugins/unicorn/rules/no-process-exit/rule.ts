import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-process-exit",
  description: "Disallow `process.exit()`.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/no-process-exit.md",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
