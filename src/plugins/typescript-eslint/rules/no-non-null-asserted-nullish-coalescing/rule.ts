import type { RuleData } from "../../../../types.js";
import { sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-non-null-asserted-nullish-coalescing",
  description: "Disallow non-null assertions in the left operand of a nullish coalescing operator",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: true,
  requiresTypeChecking: false,
  belongsToSet: sets.strict,
  docs: "https://typescript-eslint.io/rules/no-non-null-asserted-nullish-coalescing",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
