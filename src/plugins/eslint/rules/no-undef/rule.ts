import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-undef",
  description: "Disallow the use of undeclared variables unless mentioned in `/*global */` comments",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-undef",
  tags: [tags.category.error, tags.feature.variable],
  rates: {
    complexity: 2,
    usefulness: 5,
    controversiness: 1,
    universality: null,
  },
};
