import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "naming-convention",
  description: "Enforce naming conventions for everything across a codebase",
  tags: [tags.type.naming, tags.scope.typescript],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: true,
  complexity: 5,
  usefulness: 3,
  controversiness: 4,
  recommended: false,
  docs: "https://typescript-eslint.io/rules/naming-convention",
};
