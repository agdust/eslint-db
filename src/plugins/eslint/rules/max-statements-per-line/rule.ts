import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "max-statements-per-line",
  description: "Enforce a maximum number of statements allowed per line",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["max-statements-per-line"],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/max-statements-per-line",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
