import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-process-env",
  description: "Disallow the use of `process.env`",
  eslintType: eslintTypes.suggestion,
  isDeprecated: true,
  replacedBy: ["no-process-env"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-process-env",
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 3,
    universality: 2,
  },
};
