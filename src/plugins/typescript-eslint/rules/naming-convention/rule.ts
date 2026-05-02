import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "naming-convention",
  description: "Enforce naming conventions for everything across a codebase",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/naming-convention",
  tags: [tags.category.convention, tags.scope.typescript],
  rates: {
    complexity: 4,
    usefulness: 2,
    controversiness: 4,
    universality: 3,
  },
};
