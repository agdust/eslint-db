export type {
  RuleCategory,
  Complexity,
  Usefulness,
  Controversiness,
  RuleType,
  RuleSeverity,
  FixableBy,
  RuleData,
  ConfigData,
  PluginData,
  RelationshipType,
  RuleRelationship,
} from "./types.js";

export { eslint } from "./plugins/eslint.js";
export { typescriptEslint } from "./plugins/typescript-eslint.js";
export { unicorn } from "./plugins/unicorn.js";
export { relationships } from "./relationships.js";

import type { PluginData } from "./types.js";
import { eslint } from "./plugins/eslint.js";
import { typescriptEslint } from "./plugins/typescript-eslint.js";
import { unicorn } from "./plugins/unicorn.js";

export const plugins: Record<string, PluginData> = {
  eslint,
  "@typescript-eslint": typescriptEslint,
  unicorn,
};
