import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-duplicate-imports",
  description: "Disallow duplicate module imports",
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/no-duplicate-imports",
  tags: [tags.type.error, tags.feature.import],
  complexity: 2,
  usefulness: 3,
  controversiness: 1,
};
