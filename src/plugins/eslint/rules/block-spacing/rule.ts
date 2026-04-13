import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "block-spacing",
  description: "Disallow or enforce spaces inside of blocks after opening block and before closing block",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["block-spacing"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/block-spacing",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
