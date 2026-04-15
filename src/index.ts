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
export { relationships } from "./relationships.js";

import type { PluginData } from "./types.js";
import { eslint } from "./plugins/eslint/index.js";
import { typescriptEslint } from "./plugins/typescript-eslint/index.js";
import { unicorn } from "./plugins/unicorn/index.js";
import { importX } from "./plugins/import-x/index.js";
import { reactHooks } from "./plugins/react-hooks/index.js";
import { react } from "./plugins/react/index.js";
import { jsxA11y } from "./plugins/jsx-a11y/index.js";

export const plugins: Record<string, PluginData> = {
  eslint,
  "@typescript-eslint": typescriptEslint,
  unicorn,
  "import-x": importX,
  "react-hooks": reactHooks,
  react,
  "jsx-a11y": jsxA11y,
};
