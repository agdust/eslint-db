import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "prefer-ts-expect-error",
  description: "Enforce using `@ts-expect-error` over `@ts-ignore`",
  eslintType: eslintTypes.problem,
  isDeprecated: true,
  replacedBy: ["@typescript-eslint/ban-ts-comment"],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://typescript-eslint.io/rules/prefer-ts-expect-error",
  validated: false,
  tags: [tags.category.bestPractice],
  rates: {
    simplicity: 5,
    usefulness: 3,
    consensus: 5,
    reliability: 5,
  },
};
