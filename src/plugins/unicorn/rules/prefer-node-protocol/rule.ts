import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-node-protocol",
  description: "Prefer using the `node:` protocol when importing Node.js builtin modules.",
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/prefer-node-protocol.md",
  tags: [tags.type.bestPractice, tags.scope.node, tags.feature.import],
  complexity: 1,
  usefulness: 4,
  controversiness: 1,
};
