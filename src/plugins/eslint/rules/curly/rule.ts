import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "curly",
  description: "Enforce consistent brace style for all control statements",
  tags: [tags.type.style],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 4,
  controversiness: 3,
  recommended: false,
  docs: "https://eslint.org/docs/latest/rules/curly",
};
