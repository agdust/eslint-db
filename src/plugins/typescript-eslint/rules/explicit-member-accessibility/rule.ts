import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "explicit-member-accessibility",
  description: "Require explicit accessibility modifiers on class properties and methods",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/explicit-member-accessibility",
  tags: [tags.category.bestPractice],
  rates: {
    complexity: 1,
    usefulness: 2,
    controversiness: 3,
    universality: 2,
  },
};
