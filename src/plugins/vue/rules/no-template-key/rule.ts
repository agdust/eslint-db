import type { RuleData } from "../../../../types.js";
import { tags, eslintTypes } from "../../../../types.js";

export const rule: RuleData = {
  name: "no-template-key",
  description: "disallow `key` attribute on `<template>`",
  eslintType: eslintTypes.problem,
  isDeprecated: false,
  replacedBy: [],
  hasAutoFix: false,
  hasSuggestions: false,
  requiresTypeChecking: false,
  belongsToSet: null,
  docs: "https://eslint.vuejs.org/rules/no-template-key.html",
  tags: [tags.category.error],
  rates: {
    complexity: 2,
    usefulness: 4,
    controversiness: 2,
    universality: 2,
  },
};
