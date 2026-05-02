import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "letter-case",
  description: "enforce into your favorite case",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://ota-meshi.github.io/eslint-plugin-regexp/rules/letter-case.html",
  tags: [tags.category.convention],
  rates: {
    complexity: 2,
    usefulness: 1,
    controversiness: 2,
    universality: 2,
  },
};
