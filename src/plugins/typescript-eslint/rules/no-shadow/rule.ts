import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-shadow",
  description: "Disallow variable declarations from shadowing variables declared in the outer scope",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/no-shadow",
  tags: [tags.type.error, tags.scope.typescript, tags.feature.variable],
  rates: {
    complexity: 3,
    usefulness: 4,
    controversiness: 2,
    universality: null,
  },
};
