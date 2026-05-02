import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "exhaustive-deps",
  description: "verifies the list of dependencies for Hooks like useEffect and similar",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/facebook/react/issues/14920",
  tags: [tags.category.bugPrevention],
  rates: {
    complexity: 4,
    usefulness: 4,
    controversiness: 3,
    universality: 4,
  },
};
