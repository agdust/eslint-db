import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "rules-of-hooks",
  description: "enforces the Rules of Hooks",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://react.dev/reference/rules/rules-of-hooks",
  tags: [tags.category.error],
  rates: {
    complexity: 3,
    usefulness: 5,
    controversiness: 1,
    universality: 1,
  },
};
