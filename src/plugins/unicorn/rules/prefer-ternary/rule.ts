import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-ternary",
  description: "Prefer ternary expressions over simple `if-else` statements.",
  tags: [tags.type.style],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 2,
  controversiness: 5,
  recommended: true,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/prefer-ternary.md",
};
