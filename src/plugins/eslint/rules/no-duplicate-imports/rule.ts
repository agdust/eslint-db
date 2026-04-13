import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-duplicate-imports",
  description: "Disallow duplicate module imports",
  type: "problem",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-duplicate-imports",
  tags: [tags.type.error, tags.feature.import],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 1,
    universality: null,
  },
};
