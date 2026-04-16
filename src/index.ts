export { tags, sets, eslintTypes, relationshipTypes } from "./types.js";
export type {
  RuleTag,
  RuleSet,
  Rating,
  RuleRates,
  EslintType,
  RuleSeverity,
  RuleData,
  ConfigData,
  PluginData,
  RelationshipType,
  RuleRelationship,
} from "./types.js";

export { eslint } from "./plugins/eslint/index.js";
export { typescriptEslint } from "./plugins/typescript-eslint/index.js";
export { unicorn } from "./plugins/unicorn/index.js";
export { importX } from "./plugins/import-x/index.js";
export { reactHooks } from "./plugins/react-hooks/index.js";
export { react } from "./plugins/react/index.js";
export { jsxA11y } from "./plugins/jsx-a11y/index.js";
export { n } from "./plugins/n/index.js";
export { promise } from "./plugins/promise/index.js";
export { jest } from "./plugins/jest/index.js";
export { vitest } from "./plugins/vitest/index.js";
export { vue } from "./plugins/vue/index.js";
export { stylistic } from "./plugins/stylistic/index.js";
export { regexp } from "./plugins/regexp/index.js";
export { security } from "./plugins/security/index.js";
export { relationships } from "./relationships.js";

import type { PluginData } from "./types.js";
import { eslint } from "./plugins/eslint/index.js";
import { typescriptEslint } from "./plugins/typescript-eslint/index.js";
import { unicorn } from "./plugins/unicorn/index.js";
import { importX } from "./plugins/import-x/index.js";
import { reactHooks } from "./plugins/react-hooks/index.js";
import { react } from "./plugins/react/index.js";
import { jsxA11y } from "./plugins/jsx-a11y/index.js";
import { n } from "./plugins/n/index.js";
import { promise } from "./plugins/promise/index.js";
import { jest } from "./plugins/jest/index.js";
import { vitest } from "./plugins/vitest/index.js";
import { vue } from "./plugins/vue/index.js";
import { stylistic } from "./plugins/stylistic/index.js";
import { regexp } from "./plugins/regexp/index.js";
import { security } from "./plugins/security/index.js";

export const plugins: Record<string, PluginData> = {
  eslint,
  "@typescript-eslint": typescriptEslint,
  unicorn,
  "import-x": importX,
  "react-hooks": reactHooks,
  react,
  "jsx-a11y": jsxA11y,
  n,
  promise,
  jest,
  vitest,
  vue,
  "@stylistic": stylistic,
  regexp,
  security,
};
