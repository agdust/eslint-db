import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "naming-convention",
  description: "Enforce naming conventions for everything across a codebase",
  type: "suggestion",
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: true,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/naming-convention",
  tags: [tags.type.naming, tags.scope.typescript],
  rates: {
    complexity: 5,
    usefulness: 3,
    controversiness: 4,
    universality: null,
  },
};
