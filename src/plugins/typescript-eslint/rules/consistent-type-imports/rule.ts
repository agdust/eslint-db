import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "consistent-type-imports",
  description: "Enforce consistent usage of type imports",
  tags: [tags.type.style, tags.scope.typescript, tags.feature.import],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 4,
  controversiness: 2,
  recommended: false,
  docs: "https://typescript-eslint.io/rules/consistent-type-imports",
};
