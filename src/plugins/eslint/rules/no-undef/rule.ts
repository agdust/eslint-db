import type { RuleData } from "../../../../types.js";
import { tags, sets } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-undef",
  description: "Disallow the use of undeclared variables unless mentioned in `/*global */` comments",
  type: "problem",
  deprecated: false,
  replacedBy: [],
  fixable: null,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: sets.recommended,
  docs: "https://eslint.org/docs/latest/rules/no-undef",
  tags: [tags.type.error, tags.feature.variable],
  complexity: 2,
  usefulness: 5,
  controversiness: 1,
};
