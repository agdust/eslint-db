import type { PluginData } from "../../types.js";
import { rule as noExplicitAny } from "./rules/no-explicit-any/rule.js";
import { rule as noUnusedVars } from "./rules/no-unused-vars/rule.js";
import { rule as noShadow } from "./rules/no-shadow/rule.js";
import { rule as noFloatingPromises } from "./rules/no-floating-promises/rule.js";
import { rule as noMisusedPromises } from "./rules/no-misused-promises/rule.js";
import { rule as consistentTypeImports } from "./rules/consistent-type-imports/rule.js";
import { rule as preferNullishCoalescing } from "./rules/prefer-nullish-coalescing/rule.js";
import { rule as noUnnecessaryCondition } from "./rules/no-unnecessary-condition/rule.js";
import { rule as strictBooleanExpressions } from "./rules/strict-boolean-expressions/rule.js";
import { rule as noUnsafeAssignment } from "./rules/no-unsafe-assignment/rule.js";
import { rule as noUnsafeCall } from "./rules/no-unsafe-call/rule.js";
import { rule as noUnsafeReturn } from "./rules/no-unsafe-return/rule.js";
import { rule as namingConvention } from "./rules/naming-convention/rule.js";
import { rule as noImpliedEval } from "./rules/no-implied-eval/rule.js";

export const typescriptEslint: PluginData = {
  name: "@typescript-eslint",
  packageName: "typescript-eslint",
  description: "TypeScript-specific linting rules for ESLint",
  url: "https://typescript-eslint.io/",
  npmUrl: "https://www.npmjs.com/package/typescript-eslint",
  verifiedVersion: "8.56.1",
  rules: {
    [noExplicitAny.name]: noExplicitAny,
    [noUnusedVars.name]: noUnusedVars,
    [noShadow.name]: noShadow,
    [noFloatingPromises.name]: noFloatingPromises,
    [noMisusedPromises.name]: noMisusedPromises,
    [consistentTypeImports.name]: consistentTypeImports,
    [preferNullishCoalescing.name]: preferNullishCoalescing,
    [noUnnecessaryCondition.name]: noUnnecessaryCondition,
    [strictBooleanExpressions.name]: strictBooleanExpressions,
    [noUnsafeAssignment.name]: noUnsafeAssignment,
    [noUnsafeCall.name]: noUnsafeCall,
    [noUnsafeReturn.name]: noUnsafeReturn,
    [namingConvention.name]: namingConvention,
    [noImpliedEval.name]: noImpliedEval,
  },
  configs: {
    recommended: {
      name: "recommended",
      description: "Recommended rules for TypeScript codebases",
      rules: {
        "no-explicit-any": "error",
        "no-unused-vars": "error",
        "no-floating-promises": "error",
        "no-misused-promises": "error",
        "no-unsafe-assignment": "error",
        "no-unsafe-call": "error",
        "no-unsafe-return": "error",
        "no-implied-eval": "error",
      },
    },
    strict: {
      name: "strict",
      description:
        "Stricter rules on top of recommended for maximum type safety",
      rules: {
        "no-explicit-any": "error",
        "no-unused-vars": "error",
        "no-floating-promises": "error",
        "no-misused-promises": "error",
        "no-unsafe-assignment": "error",
        "no-unsafe-call": "error",
        "no-unsafe-return": "error",
        "no-implied-eval": "error",
        "no-unnecessary-condition": "error",
      },
    },
    stylistic: {
      name: "stylistic",
      description: "Stylistic rules for consistent TypeScript code style",
      rules: {
        "consistent-type-imports": "error",
        "prefer-nullish-coalescing": "error",
      },
    },
  },
};
