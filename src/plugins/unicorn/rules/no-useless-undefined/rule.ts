import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-useless-undefined",
  description: "Disallow useless `undefined`.",
  tags: [tags.type.style],
  type: "suggestion",
  deprecated: false,
  replacedBy: [],
  fixable: "code",
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 1,
  usefulness: 3,
  controversiness: 3,
  recommended: true,
  docs: "https://github.com/sindresorhus/eslint-plugin-unicorn/blob/v58.0.0/docs/rules/no-useless-undefined.md",
};
