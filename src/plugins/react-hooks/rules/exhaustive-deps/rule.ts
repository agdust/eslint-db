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
  validated: false,
  tags: [tags.category.bugPrevention],
  rates: {
    simplicity: 2,
    usefulness: 4,
    consensus: 3,
    reliability: 2,
  },
};
