import type { RuleData } from "../../../../types.js";
import { tags, sets, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-node-protocol",
  description: "Prefer using the `node:` protocol when importing Node.js builtin modules.",
  eslintType: eslintTypes.suggestion,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/prefer-node-protocol.md",
  tags: [tags.category.bestPractice, tags.scope.node, tags.feature.import],
  rates: {
    complexity: 1,
    usefulness: 4,
    controversiness: 1,
    universality: null,
  },
};
