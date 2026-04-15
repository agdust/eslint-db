import type { PluginData } from "../../types.js";
import { rule as automaticEffectDependencies } from "./rules/automatic-effect-dependencies/rule.js";
import { rule as capitalizedCalls } from "./rules/capitalized-calls/rule.js";
import { rule as componentHookFactories } from "./rules/component-hook-factories/rule.js";
import { rule as config } from "./rules/config/rule.js";
import { rule as errorBoundaries } from "./rules/error-boundaries/rule.js";
import { rule as exhaustiveDeps } from "./rules/exhaustive-deps/rule.js";
import { rule as fbt } from "./rules/fbt/rule.js";
import { rule as fire } from "./rules/fire/rule.js";
import { rule as gating } from "./rules/gating/rule.js";
import { rule as globals } from "./rules/globals/rule.js";
import { rule as hooks } from "./rules/hooks/rule.js";
import { rule as immutability } from "./rules/immutability/rule.js";
import { rule as incompatibleLibrary } from "./rules/incompatible-library/rule.js";
import { rule as invariant } from "./rules/invariant/rule.js";
import { rule as memoizedEffectDependencies } from "./rules/memoized-effect-dependencies/rule.js";
import { rule as noDerivingStateInEffects } from "./rules/no-deriving-state-in-effects/rule.js";
import { rule as preserveManualMemoization } from "./rules/preserve-manual-memoization/rule.js";
import { rule as purity } from "./rules/purity/rule.js";
import { rule as refs } from "./rules/refs/rule.js";
import { rule as ruleSuppression } from "./rules/rule-suppression/rule.js";
import { rule as rulesOfHooks } from "./rules/rules-of-hooks/rule.js";
import { rule as setStateInEffect } from "./rules/set-state-in-effect/rule.js";
import { rule as setStateInRender } from "./rules/set-state-in-render/rule.js";
import { rule as staticComponents } from "./rules/static-components/rule.js";
import { rule as syntax } from "./rules/syntax/rule.js";
import { rule as todo } from "./rules/todo/rule.js";
import { rule as unsupportedSyntax } from "./rules/unsupported-syntax/rule.js";
import { rule as useMemo } from "./rules/use-memo/rule.js";
import { rule as voidUseMemo } from "./rules/void-use-memo/rule.js";

export const reactHooks: PluginData = {
  name: "react-hooks",
  packageName: "eslint-plugin-react-hooks",
  description: "ESLint rules for React Hooks",
  url: "https://github.com/facebook/react/tree/main/packages/eslint-plugin-react-hooks",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-react-hooks",
  verifiedVersion: "7.0.1",
  rules: {
    [automaticEffectDependencies.name]: automaticEffectDependencies,
    [capitalizedCalls.name]: capitalizedCalls,
    [componentHookFactories.name]: componentHookFactories,
    [config.name]: config,
    [errorBoundaries.name]: errorBoundaries,
    [exhaustiveDeps.name]: exhaustiveDeps,
    [fbt.name]: fbt,
    [fire.name]: fire,
    [gating.name]: gating,
    [globals.name]: globals,
    [hooks.name]: hooks,
    [immutability.name]: immutability,
    [incompatibleLibrary.name]: incompatibleLibrary,
    [invariant.name]: invariant,
    [memoizedEffectDependencies.name]: memoizedEffectDependencies,
    [noDerivingStateInEffects.name]: noDerivingStateInEffects,
    [preserveManualMemoization.name]: preserveManualMemoization,
    [purity.name]: purity,
    [refs.name]: refs,
    [ruleSuppression.name]: ruleSuppression,
    [rulesOfHooks.name]: rulesOfHooks,
    [setStateInEffect.name]: setStateInEffect,
    [setStateInRender.name]: setStateInRender,
    [staticComponents.name]: staticComponents,
    [syntax.name]: syntax,
    [todo.name]: todo,
    [unsupportedSyntax.name]: unsupportedSyntax,
    [useMemo.name]: useMemo,
    [voidUseMemo.name]: voidUseMemo,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended React Hooks rules — enforces Rules of Hooks and exhaustive deps",
      rules: {},
    },
  },
};
