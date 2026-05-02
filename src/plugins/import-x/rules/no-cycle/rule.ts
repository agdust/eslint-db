import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-cycle",
  description: "Forbid a module from importing a module with a dependency path back to itself.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://github.com/un-ts/eslint-plugin-import-x/blob/v4.16.2/docs/rules/no-cycle.md",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 5,
    usefulness: 4,
    controversiness: 1,
    universality: 2,
  },
};
