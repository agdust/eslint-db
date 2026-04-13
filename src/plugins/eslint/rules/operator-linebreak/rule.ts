import type { RuleData } from "../../../../types.js";
import { eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "operator-linebreak",
  description: "Enforce consistent linebreak style for operators",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["operator-linebreak"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/operator-linebreak",
  tags: [],
  rates: {
    complexity: null,
    usefulness: null,
    controversiness: null,
    universality: null,
  },
};
