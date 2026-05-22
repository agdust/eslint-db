import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "operator-linebreak",
  description: "Enforce consistent linebreak style for operators in `<template>`",
  eslintType: eslintTypes.layout,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: true,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/operator-linebreak.html",
  validated: false,
  tags: [tags.category.style],
  rates: {
    simplicity: 5,
    usefulness: 1,
    consensus: 3,
    reliability: 4,
  },
};
