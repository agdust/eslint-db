import type { PluginData } from "../../types.js";
import { rule as noConsole } from "./rules/no-console/rule.js";
import { rule as noDebugger } from "./rules/no-debugger/rule.js";
import { rule as noUnusedVars } from "./rules/no-unused-vars/rule.js";
import { rule as noUndef } from "./rules/no-undef/rule.js";
import { rule as eqeqeq } from "./rules/eqeqeq/rule.js";
import { rule as curly } from "./rules/curly/rule.js";
import { rule as noVar } from "./rules/no-var/rule.js";
import { rule as preferConst } from "./rules/prefer-const/rule.js";
import { rule as noShadow } from "./rules/no-shadow/rule.js";
import { rule as noDuplicateImports } from "./rules/no-duplicate-imports/rule.js";
import { rule as noEval } from "./rules/no-eval/rule.js";
import { rule as noImpliedEval } from "./rules/no-implied-eval/rule.js";
import { rule as noRestrictedSyntax } from "./rules/no-restricted-syntax/rule.js";
import { rule as noEmpty } from "./rules/no-empty/rule.js";
import { rule as noConstantCondition } from "./rules/no-constant-condition/rule.js";
import { rule as preferTemplate } from "./rules/prefer-template/rule.js";
import { rule as noElseReturn } from "./rules/no-else-return/rule.js";
import { rule as noUselessReturn } from "./rules/no-useless-return/rule.js";

export const eslint: PluginData = {
  name: "eslint",
  packageName: "eslint",
  description: "ESLint core rules",
  url: "https://eslint.org/docs/latest/rules/",
  npmUrl: "https://www.npmjs.com/package/eslint",
  verifiedVersion: "9.39.4",
  rules: {
    [noConsole.name]: noConsole,
    [noDebugger.name]: noDebugger,
    [noUnusedVars.name]: noUnusedVars,
    [noUndef.name]: noUndef,
    [eqeqeq.name]: eqeqeq,
    [curly.name]: curly,
    [noVar.name]: noVar,
    [preferConst.name]: preferConst,
    [noShadow.name]: noShadow,
    [noDuplicateImports.name]: noDuplicateImports,
    [noEval.name]: noEval,
    [noImpliedEval.name]: noImpliedEval,
    [noRestrictedSyntax.name]: noRestrictedSyntax,
    [noEmpty.name]: noEmpty,
    [noConstantCondition.name]: noConstantCondition,
    [preferTemplate.name]: preferTemplate,
    [noElseReturn.name]: noElseReturn,
    [noUselessReturn.name]: noUselessReturn,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "ESLint recommended rules — catches common errors and problematic patterns",
      rules: {
        "no-debugger": "error",
        "no-unused-vars": "error",
        "no-undef": "error",
        "no-empty": "error",
        "no-constant-condition": "error",
      },
    },
  },
};
