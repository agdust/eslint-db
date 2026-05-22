import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "nonblock-statement-body-position",
  description: "Enforce the location of single-line statements",
  eslintType: eslintTypes.layout,
  isDeprecated: true,
  replacedBy: ["nonblock-statement-body-position"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.org/docs/latest/rules/nonblock-statement-body-position",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 5,
    usefulness: 1,
    consensus: 3,
    reliability: 5,
  },
};
