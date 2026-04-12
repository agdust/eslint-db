import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-duplicate-imports",
  description: "Disallow duplicate module imports",
  tags: [tags.type.error, tags.feature.import],
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 3,
  controversiness: 1,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/no-duplicate-imports",
};
