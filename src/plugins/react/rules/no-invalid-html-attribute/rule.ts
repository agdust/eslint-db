import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-invalid-html-attribute",
  description: "Disallow usage of invalid attributes",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/jsx-eslint/eslint-plugin-react/tree/master/docs/rules/no-invalid-html-attribute.md",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 4,
    usefulness: 3,
    consensus: 4,
    reliability: 4,
  },
};
