import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "max-statements-per-line",
  description: "Enforce a maximum number of statements allowed per line",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["max-statements-per-line"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/max-statements-per-line",
  tags: [tags.category.style],
  rates: {
    complexity: 1,
    usefulness: 1,
    controversiness: 3,
    universality: 1,
  },
};
