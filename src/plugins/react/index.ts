import type { PluginData } from "../../types.js";
import { rule as booleanPropNaming } from "./rules/boolean-prop-naming/rule.js";
import { rule as buttonHasType } from "./rules/button-has-type/rule.js";
import { rule as checkedRequiresOnchangeOrReadonly } from "./rules/checked-requires-onchange-or-readonly/rule.js";
import { rule as defaultPropsMatchPropTypes } from "./rules/default-props-match-prop-types/rule.js";
import { rule as destructuringAssignment } from "./rules/destructuring-assignment/rule.js";
import { rule as displayName } from "./rules/display-name/rule.js";
import { rule as forbidComponentProps } from "./rules/forbid-component-props/rule.js";
import { rule as forbidDomProps } from "./rules/forbid-dom-props/rule.js";
import { rule as forbidElements } from "./rules/forbid-elements/rule.js";
import { rule as forbidForeignPropTypes } from "./rules/forbid-foreign-prop-types/rule.js";
import { rule as forbidPropTypes } from "./rules/forbid-prop-types/rule.js";
import { rule as forwardRefUsesRef } from "./rules/forward-ref-uses-ref/rule.js";
import { rule as functionComponentDefinition } from "./rules/function-component-definition/rule.js";
import { rule as hookUseState } from "./rules/hook-use-state/rule.js";
import { rule as iframeMissingSandbox } from "./rules/iframe-missing-sandbox/rule.js";
import { rule as jsxBooleanValue } from "./rules/jsx-boolean-value/rule.js";
import { rule as jsxChildElementSpacing } from "./rules/jsx-child-element-spacing/rule.js";
import { rule as jsxClosingBracketLocation } from "./rules/jsx-closing-bracket-location/rule.js";
import { rule as jsxClosingTagLocation } from "./rules/jsx-closing-tag-location/rule.js";
import { rule as jsxCurlyBracePresence } from "./rules/jsx-curly-brace-presence/rule.js";
import { rule as jsxCurlyNewline } from "./rules/jsx-curly-newline/rule.js";
import { rule as jsxCurlySpacing } from "./rules/jsx-curly-spacing/rule.js";
import { rule as jsxEqualsSpacing } from "./rules/jsx-equals-spacing/rule.js";
import { rule as jsxFilenameExtension } from "./rules/jsx-filename-extension/rule.js";
import { rule as jsxFirstPropNewLine } from "./rules/jsx-first-prop-new-line/rule.js";
import { rule as jsxFragments } from "./rules/jsx-fragments/rule.js";
import { rule as jsxHandlerNames } from "./rules/jsx-handler-names/rule.js";
import { rule as jsxIndent } from "./rules/jsx-indent/rule.js";
import { rule as jsxIndentProps } from "./rules/jsx-indent-props/rule.js";
import { rule as jsxKey } from "./rules/jsx-key/rule.js";
import { rule as jsxMaxDepth } from "./rules/jsx-max-depth/rule.js";
import { rule as jsxMaxPropsPerLine } from "./rules/jsx-max-props-per-line/rule.js";
import { rule as jsxNewline } from "./rules/jsx-newline/rule.js";
import { rule as jsxNoBind } from "./rules/jsx-no-bind/rule.js";
import { rule as jsxNoCommentTextnodes } from "./rules/jsx-no-comment-textnodes/rule.js";
import { rule as jsxNoConstructedContextValues } from "./rules/jsx-no-constructed-context-values/rule.js";
import { rule as jsxNoDuplicateProps } from "./rules/jsx-no-duplicate-props/rule.js";
import { rule as jsxNoLeakedRender } from "./rules/jsx-no-leaked-render/rule.js";
import { rule as jsxNoLiterals } from "./rules/jsx-no-literals/rule.js";
import { rule as jsxNoScriptUrl } from "./rules/jsx-no-script-url/rule.js";
import { rule as jsxNoTargetBlank } from "./rules/jsx-no-target-blank/rule.js";
import { rule as jsxNoUndef } from "./rules/jsx-no-undef/rule.js";
import { rule as jsxNoUselessFragment } from "./rules/jsx-no-useless-fragment/rule.js";
import { rule as jsxOneExpressionPerLine } from "./rules/jsx-one-expression-per-line/rule.js";
import { rule as jsxPascalCase } from "./rules/jsx-pascal-case/rule.js";
import { rule as jsxPropsNoMultiSpaces } from "./rules/jsx-props-no-multi-spaces/rule.js";
import { rule as jsxPropsNoSpreadMulti } from "./rules/jsx-props-no-spread-multi/rule.js";
import { rule as jsxPropsNoSpreading } from "./rules/jsx-props-no-spreading/rule.js";
import { rule as jsxSortDefaultProps } from "./rules/jsx-sort-default-props/rule.js";
import { rule as jsxSortProps } from "./rules/jsx-sort-props/rule.js";
import { rule as jsxSpaceBeforeClosing } from "./rules/jsx-space-before-closing/rule.js";
import { rule as jsxTagSpacing } from "./rules/jsx-tag-spacing/rule.js";
import { rule as jsxUsesReact } from "./rules/jsx-uses-react/rule.js";
import { rule as jsxUsesVars } from "./rules/jsx-uses-vars/rule.js";
import { rule as jsxWrapMultilines } from "./rules/jsx-wrap-multilines/rule.js";
import { rule as noAccessStateInSetstate } from "./rules/no-access-state-in-setstate/rule.js";
import { rule as noAdjacentInlineElements } from "./rules/no-adjacent-inline-elements/rule.js";
import { rule as noArrayIndexKey } from "./rules/no-array-index-key/rule.js";
import { rule as noArrowFunctionLifecycle } from "./rules/no-arrow-function-lifecycle/rule.js";
import { rule as noChildrenProp } from "./rules/no-children-prop/rule.js";
import { rule as noDanger } from "./rules/no-danger/rule.js";
import { rule as noDangerWithChildren } from "./rules/no-danger-with-children/rule.js";
import { rule as noDeprecated } from "./rules/no-deprecated/rule.js";
import { rule as noDidMountSetState } from "./rules/no-did-mount-set-state/rule.js";
import { rule as noDidUpdateSetState } from "./rules/no-did-update-set-state/rule.js";
import { rule as noDirectMutationState } from "./rules/no-direct-mutation-state/rule.js";
import { rule as noFindDomNode } from "./rules/no-find-dom-node/rule.js";
import { rule as noInvalidHtmlAttribute } from "./rules/no-invalid-html-attribute/rule.js";
import { rule as noIsMounted } from "./rules/no-is-mounted/rule.js";
import { rule as noMultiComp } from "./rules/no-multi-comp/rule.js";
import { rule as noNamespace } from "./rules/no-namespace/rule.js";
import { rule as noObjectTypeAsDefaultProp } from "./rules/no-object-type-as-default-prop/rule.js";
import { rule as noRedundantShouldComponentUpdate } from "./rules/no-redundant-should-component-update/rule.js";
import { rule as noRenderReturnValue } from "./rules/no-render-return-value/rule.js";
import { rule as noSetState } from "./rules/no-set-state/rule.js";
import { rule as noStringRefs } from "./rules/no-string-refs/rule.js";
import { rule as noThisInSfc } from "./rules/no-this-in-sfc/rule.js";
import { rule as noTypos } from "./rules/no-typos/rule.js";
import { rule as noUnescapedEntities } from "./rules/no-unescaped-entities/rule.js";
import { rule as noUnknownProperty } from "./rules/no-unknown-property/rule.js";
import { rule as noUnsafe } from "./rules/no-unsafe/rule.js";
import { rule as noUnstableNestedComponents } from "./rules/no-unstable-nested-components/rule.js";
import { rule as noUnusedClassComponentMethods } from "./rules/no-unused-class-component-methods/rule.js";
import { rule as noUnusedPropTypes } from "./rules/no-unused-prop-types/rule.js";
import { rule as noUnusedState } from "./rules/no-unused-state/rule.js";
import { rule as noWillUpdateSetState } from "./rules/no-will-update-set-state/rule.js";
import { rule as preferEs6Class } from "./rules/prefer-es6-class/rule.js";
import { rule as preferExactProps } from "./rules/prefer-exact-props/rule.js";
import { rule as preferReadOnlyProps } from "./rules/prefer-read-only-props/rule.js";
import { rule as preferStatelessFunction } from "./rules/prefer-stateless-function/rule.js";
import { rule as propTypes } from "./rules/prop-types/rule.js";
import { rule as reactInJsxScope } from "./rules/react-in-jsx-scope/rule.js";
import { rule as requireDefaultProps } from "./rules/require-default-props/rule.js";
import { rule as requireOptimization } from "./rules/require-optimization/rule.js";
import { rule as requireRenderReturn } from "./rules/require-render-return/rule.js";
import { rule as selfClosingComp } from "./rules/self-closing-comp/rule.js";
import { rule as sortComp } from "./rules/sort-comp/rule.js";
import { rule as sortDefaultProps } from "./rules/sort-default-props/rule.js";
import { rule as sortPropTypes } from "./rules/sort-prop-types/rule.js";
import { rule as stateInConstructor } from "./rules/state-in-constructor/rule.js";
import { rule as staticPropertyPlacement } from "./rules/static-property-placement/rule.js";
import { rule as stylePropObject } from "./rules/style-prop-object/rule.js";
import { rule as voidDomElementsNoChildren } from "./rules/void-dom-elements-no-children/rule.js";

export const react: PluginData = {
  name: "react",
  packageName: "eslint-plugin-react",
  description: "React-specific linting rules for ESLint",
  url: "https://github.com/jsx-eslint/eslint-plugin-react",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-react",
  verifiedVersion: "7.37.5",
  rules: {
    [booleanPropNaming.name]: booleanPropNaming,
    [buttonHasType.name]: buttonHasType,
    [checkedRequiresOnchangeOrReadonly.name]: checkedRequiresOnchangeOrReadonly,
    [defaultPropsMatchPropTypes.name]: defaultPropsMatchPropTypes,
    [destructuringAssignment.name]: destructuringAssignment,
    [displayName.name]: displayName,
    [forbidComponentProps.name]: forbidComponentProps,
    [forbidDomProps.name]: forbidDomProps,
    [forbidElements.name]: forbidElements,
    [forbidForeignPropTypes.name]: forbidForeignPropTypes,
    [forbidPropTypes.name]: forbidPropTypes,
    [forwardRefUsesRef.name]: forwardRefUsesRef,
    [functionComponentDefinition.name]: functionComponentDefinition,
    [hookUseState.name]: hookUseState,
    [iframeMissingSandbox.name]: iframeMissingSandbox,
    [jsxBooleanValue.name]: jsxBooleanValue,
    [jsxChildElementSpacing.name]: jsxChildElementSpacing,
    [jsxClosingBracketLocation.name]: jsxClosingBracketLocation,
    [jsxClosingTagLocation.name]: jsxClosingTagLocation,
    [jsxCurlyBracePresence.name]: jsxCurlyBracePresence,
    [jsxCurlyNewline.name]: jsxCurlyNewline,
    [jsxCurlySpacing.name]: jsxCurlySpacing,
    [jsxEqualsSpacing.name]: jsxEqualsSpacing,
    [jsxFilenameExtension.name]: jsxFilenameExtension,
    [jsxFirstPropNewLine.name]: jsxFirstPropNewLine,
    [jsxFragments.name]: jsxFragments,
    [jsxHandlerNames.name]: jsxHandlerNames,
    [jsxIndent.name]: jsxIndent,
    [jsxIndentProps.name]: jsxIndentProps,
    [jsxKey.name]: jsxKey,
    [jsxMaxDepth.name]: jsxMaxDepth,
    [jsxMaxPropsPerLine.name]: jsxMaxPropsPerLine,
    [jsxNewline.name]: jsxNewline,
    [jsxNoBind.name]: jsxNoBind,
    [jsxNoCommentTextnodes.name]: jsxNoCommentTextnodes,
    [jsxNoConstructedContextValues.name]: jsxNoConstructedContextValues,
    [jsxNoDuplicateProps.name]: jsxNoDuplicateProps,
    [jsxNoLeakedRender.name]: jsxNoLeakedRender,
    [jsxNoLiterals.name]: jsxNoLiterals,
    [jsxNoScriptUrl.name]: jsxNoScriptUrl,
    [jsxNoTargetBlank.name]: jsxNoTargetBlank,
    [jsxNoUndef.name]: jsxNoUndef,
    [jsxNoUselessFragment.name]: jsxNoUselessFragment,
    [jsxOneExpressionPerLine.name]: jsxOneExpressionPerLine,
    [jsxPascalCase.name]: jsxPascalCase,
    [jsxPropsNoMultiSpaces.name]: jsxPropsNoMultiSpaces,
    [jsxPropsNoSpreadMulti.name]: jsxPropsNoSpreadMulti,
    [jsxPropsNoSpreading.name]: jsxPropsNoSpreading,
    [jsxSortDefaultProps.name]: jsxSortDefaultProps,
    [jsxSortProps.name]: jsxSortProps,
    [jsxSpaceBeforeClosing.name]: jsxSpaceBeforeClosing,
    [jsxTagSpacing.name]: jsxTagSpacing,
    [jsxUsesReact.name]: jsxUsesReact,
    [jsxUsesVars.name]: jsxUsesVars,
    [jsxWrapMultilines.name]: jsxWrapMultilines,
    [noAccessStateInSetstate.name]: noAccessStateInSetstate,
    [noAdjacentInlineElements.name]: noAdjacentInlineElements,
    [noArrayIndexKey.name]: noArrayIndexKey,
    [noArrowFunctionLifecycle.name]: noArrowFunctionLifecycle,
    [noChildrenProp.name]: noChildrenProp,
    [noDanger.name]: noDanger,
    [noDangerWithChildren.name]: noDangerWithChildren,
    [noDeprecated.name]: noDeprecated,
    [noDidMountSetState.name]: noDidMountSetState,
    [noDidUpdateSetState.name]: noDidUpdateSetState,
    [noDirectMutationState.name]: noDirectMutationState,
    [noFindDomNode.name]: noFindDomNode,
    [noInvalidHtmlAttribute.name]: noInvalidHtmlAttribute,
    [noIsMounted.name]: noIsMounted,
    [noMultiComp.name]: noMultiComp,
    [noNamespace.name]: noNamespace,
    [noObjectTypeAsDefaultProp.name]: noObjectTypeAsDefaultProp,
    [noRedundantShouldComponentUpdate.name]: noRedundantShouldComponentUpdate,
    [noRenderReturnValue.name]: noRenderReturnValue,
    [noSetState.name]: noSetState,
    [noStringRefs.name]: noStringRefs,
    [noThisInSfc.name]: noThisInSfc,
    [noTypos.name]: noTypos,
    [noUnescapedEntities.name]: noUnescapedEntities,
    [noUnknownProperty.name]: noUnknownProperty,
    [noUnsafe.name]: noUnsafe,
    [noUnstableNestedComponents.name]: noUnstableNestedComponents,
    [noUnusedClassComponentMethods.name]: noUnusedClassComponentMethods,
    [noUnusedPropTypes.name]: noUnusedPropTypes,
    [noUnusedState.name]: noUnusedState,
    [noWillUpdateSetState.name]: noWillUpdateSetState,
    [preferEs6Class.name]: preferEs6Class,
    [preferExactProps.name]: preferExactProps,
    [preferReadOnlyProps.name]: preferReadOnlyProps,
    [preferStatelessFunction.name]: preferStatelessFunction,
    [propTypes.name]: propTypes,
    [reactInJsxScope.name]: reactInJsxScope,
    [requireDefaultProps.name]: requireDefaultProps,
    [requireOptimization.name]: requireOptimization,
    [requireRenderReturn.name]: requireRenderReturn,
    [selfClosingComp.name]: selfClosingComp,
    [sortComp.name]: sortComp,
    [sortDefaultProps.name]: sortDefaultProps,
    [sortPropTypes.name]: sortPropTypes,
    [stateInConstructor.name]: stateInConstructor,
    [staticPropertyPlacement.name]: staticPropertyPlacement,
    [stylePropObject.name]: stylePropObject,
    [voidDomElementsNoChildren.name]: voidDomElementsNoChildren,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended React rules — catches common React mistakes and enforces best practices",
      rules: {},
    },
  },
};
