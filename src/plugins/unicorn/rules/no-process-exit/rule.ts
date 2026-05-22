import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-process-exit",
  description: "Disallow `process.exit()`.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v64.0.0/docs/rules/no-process-exit.md",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 3,
    reliability: 4,
  },
};
