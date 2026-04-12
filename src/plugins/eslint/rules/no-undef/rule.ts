import type { RuleData } from "../../../../types.js";
import { tags } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-undef",
  description: "Disallow the use of undeclared variables unless mentioned in `/*global */` comments",
  tags: [tags.type.error, tags.feature.variable],
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  complexity: 2,
  usefulness: 5,
  controversiness: 1,
  recommended: true,
  docs: "https://eslint.org/docs/latest/rules/no-undef",
};
