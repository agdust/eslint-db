export { tags, sets, relationshipTypes } from "./types.js";
export type {
  RuleTag,
  RuleSet,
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

export { eslint } from "./plugins/eslint/index.js";
export { typescriptEslint } from "./plugins/typescript-eslint/index.js";
export { unicorn } from "./plugins/unicorn/index.js";
export { relationships } from "./relationships.js";

import type { PluginData } from "./types.js";
import { eslint } from "./plugins/eslint/index.js";
import { typescriptEslint } from "./plugins/typescript-eslint/index.js";
import { unicorn } from "./plugins/unicorn/index.js";

export const plugins: Record<string, PluginData> = {
  eslint,
  "@typescript-eslint": typescriptEslint,
  unicorn,
};
