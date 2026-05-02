import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-lone-template",
  description: "disallow unnecessary `<template>`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-lone-template.html",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 3,
    controversiness: 2,
    universality: 2,
  },
};
