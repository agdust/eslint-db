import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "jsx-quotes",
  description: "Enforce the consistent use of either double or single quotes in JSX attributes",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["jsx-quotes"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/jsx-quotes",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
