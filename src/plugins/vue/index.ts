import type { PluginData } from "../../types.js";
import { rule as arrayBracketNewline } from "./rules/array-bracket-newline/rule.js";
import { rule as arrayBracketSpacing } from "./rules/array-bracket-spacing/rule.js";
import { rule as arrayElementNewline } from "./rules/array-element-newline/rule.js";
import { rule as arrowSpacing } from "./rules/arrow-spacing/rule.js";
import { rule as attributeHyphenation } from "./rules/attribute-hyphenation/rule.js";
import { rule as attributesOrder } from "./rules/attributes-order/rule.js";
import { rule as blockLang } from "./rules/block-lang/rule.js";
import { rule as blockOrder } from "./rules/block-order/rule.js";
import { rule as blockSpacing } from "./rules/block-spacing/rule.js";
import { rule as blockTagNewline } from "./rules/block-tag-newline/rule.js";
import { rule as braceStyle } from "./rules/brace-style/rule.js";
import { rule as camelcase } from "./rules/camelcase/rule.js";
import { rule as commaDangle } from "./rules/comma-dangle/rule.js";
import { rule as commaSpacing } from "./rules/comma-spacing/rule.js";
import { rule as commaStyle } from "./rules/comma-style/rule.js";
import { rule as commentDirective } from "./rules/comment-directive/rule.js";
import { rule as componentApiStyle } from "./rules/component-api-style/rule.js";
import { rule as componentDefinitionNameCasing } from "./rules/component-definition-name-casing/rule.js";
import { rule as componentNameInTemplateCasing } from "./rules/component-name-in-template-casing/rule.js";
import { rule as componentOptionsNameCasing } from "./rules/component-options-name-casing/rule.js";
import { rule as customEventNameCasing } from "./rules/custom-event-name-casing/rule.js";
import { rule as defineEmitsDeclaration } from "./rules/define-emits-declaration/rule.js";
import { rule as defineMacrosOrder } from "./rules/define-macros-order/rule.js";
import { rule as definePropsDeclaration } from "./rules/define-props-declaration/rule.js";
import { rule as definePropsDestructuring } from "./rules/define-props-destructuring/rule.js";
import { rule as dotLocation } from "./rules/dot-location/rule.js";
import { rule as dotNotation } from "./rules/dot-notation/rule.js";
import { rule as enforceStyleAttribute } from "./rules/enforce-style-attribute/rule.js";
import { rule as eqeqeq } from "./rules/eqeqeq/rule.js";
import { rule as firstAttributeLinebreak } from "./rules/first-attribute-linebreak/rule.js";
import { rule as funcCallSpacing } from "./rules/func-call-spacing/rule.js";
import { rule as htmlButtonHasType } from "./rules/html-button-has-type/rule.js";
import { rule as htmlClosingBracketNewline } from "./rules/html-closing-bracket-newline/rule.js";
import { rule as htmlClosingBracketSpacing } from "./rules/html-closing-bracket-spacing/rule.js";
import { rule as htmlCommentContentNewline } from "./rules/html-comment-content-newline/rule.js";
import { rule as htmlCommentContentSpacing } from "./rules/html-comment-content-spacing/rule.js";
import { rule as htmlCommentIndent } from "./rules/html-comment-indent/rule.js";
import { rule as htmlEndTags } from "./rules/html-end-tags/rule.js";
import { rule as htmlIndent } from "./rules/html-indent/rule.js";
import { rule as htmlQuotes } from "./rules/html-quotes/rule.js";
import { rule as htmlSelfClosing } from "./rules/html-self-closing/rule.js";
import { rule as jsxUsesVars } from "./rules/jsx-uses-vars/rule.js";
import { rule as keySpacing } from "./rules/key-spacing/rule.js";
import { rule as keywordSpacing } from "./rules/keyword-spacing/rule.js";
import { rule as matchComponentFileName } from "./rules/match-component-file-name/rule.js";
import { rule as matchComponentImportName } from "./rules/match-component-import-name/rule.js";
import { rule as maxAttributesPerLine } from "./rules/max-attributes-per-line/rule.js";
import { rule as maxLen } from "./rules/max-len/rule.js";
import { rule as maxLinesPerBlock } from "./rules/max-lines-per-block/rule.js";
import { rule as maxProps } from "./rules/max-props/rule.js";
import { rule as maxTemplateDepth } from "./rules/max-template-depth/rule.js";
import { rule as multiWordComponentNames } from "./rules/multi-word-component-names/rule.js";
import { rule as multilineHtmlElementContentNewline } from "./rules/multiline-html-element-content-newline/rule.js";
import { rule as multilineTernary } from "./rules/multiline-ternary/rule.js";
import { rule as mustacheInterpolationSpacing } from "./rules/mustache-interpolation-spacing/rule.js";
import { rule as newLineBetweenMultiLineProperty } from "./rules/new-line-between-multi-line-property/rule.js";
import { rule as nextTickStyle } from "./rules/next-tick-style/rule.js";
import { rule as noArrowFunctionsInWatch } from "./rules/no-arrow-functions-in-watch/rule.js";
import { rule as noAsyncInComputedProperties } from "./rules/no-async-in-computed-properties/rule.js";
import { rule as noBareStringsInTemplate } from "./rules/no-bare-strings-in-template/rule.js";
import { rule as noBooleanDefault } from "./rules/no-boolean-default/rule.js";
import { rule as noChildContent } from "./rules/no-child-content/rule.js";
import { rule as noComputedPropertiesInData } from "./rules/no-computed-properties-in-data/rule.js";
import { rule as noConsole } from "./rules/no-console/rule.js";
import { rule as noConstantCondition } from "./rules/no-constant-condition/rule.js";
import { rule as noCustomModifiersOnVModel } from "./rules/no-custom-modifiers-on-v-model/rule.js";
import { rule as noDeprecatedDataObjectDeclaration } from "./rules/no-deprecated-data-object-declaration/rule.js";
import { rule as noDeprecatedDeleteSet } from "./rules/no-deprecated-delete-set/rule.js";
import { rule as noDeprecatedDestroyedLifecycle } from "./rules/no-deprecated-destroyed-lifecycle/rule.js";
import { rule as noDeprecatedDollarListenersApi } from "./rules/no-deprecated-dollar-listeners-api/rule.js";
import { rule as noDeprecatedDollarScopedslotsApi } from "./rules/no-deprecated-dollar-scopedslots-api/rule.js";
import { rule as noDeprecatedEventsApi } from "./rules/no-deprecated-events-api/rule.js";
import { rule as noDeprecatedFilter } from "./rules/no-deprecated-filter/rule.js";
import { rule as noDeprecatedFunctionalTemplate } from "./rules/no-deprecated-functional-template/rule.js";
import { rule as noDeprecatedHtmlElementIs } from "./rules/no-deprecated-html-element-is/rule.js";
import { rule as noDeprecatedInlineTemplate } from "./rules/no-deprecated-inline-template/rule.js";
import { rule as noDeprecatedModelDefinition } from "./rules/no-deprecated-model-definition/rule.js";
import { rule as noDeprecatedPropsDefaultThis } from "./rules/no-deprecated-props-default-this/rule.js";
import { rule as noDeprecatedRouterLinkTagProp } from "./rules/no-deprecated-router-link-tag-prop/rule.js";
import { rule as noDeprecatedScopeAttribute } from "./rules/no-deprecated-scope-attribute/rule.js";
import { rule as noDeprecatedSlotAttribute } from "./rules/no-deprecated-slot-attribute/rule.js";
import { rule as noDeprecatedSlotScopeAttribute } from "./rules/no-deprecated-slot-scope-attribute/rule.js";
import { rule as noDeprecatedVBindSync } from "./rules/no-deprecated-v-bind-sync/rule.js";
import { rule as noDeprecatedVIs } from "./rules/no-deprecated-v-is/rule.js";
import { rule as noDeprecatedVOnNativeModifier } from "./rules/no-deprecated-v-on-native-modifier/rule.js";
import { rule as noDeprecatedVOnNumberModifiers } from "./rules/no-deprecated-v-on-number-modifiers/rule.js";
import { rule as noDeprecatedVueConfigKeycodes } from "./rules/no-deprecated-vue-config-keycodes/rule.js";
import { rule as noDupeKeys } from "./rules/no-dupe-keys/rule.js";
import { rule as noDupeVElseIf } from "./rules/no-dupe-v-else-if/rule.js";
import { rule as noDuplicateAttrInheritance } from "./rules/no-duplicate-attr-inheritance/rule.js";
import { rule as noDuplicateAttributes } from "./rules/no-duplicate-attributes/rule.js";
import { rule as noDuplicateClassNames } from "./rules/no-duplicate-class-names/rule.js";
import { rule as noEmptyComponentBlock } from "./rules/no-empty-component-block/rule.js";
import { rule as noEmptyPattern } from "./rules/no-empty-pattern/rule.js";
import { rule as noExportInScriptSetup } from "./rules/no-export-in-script-setup/rule.js";
import { rule as noExposeAfterAwait } from "./rules/no-expose-after-await/rule.js";
import { rule as noExtraParens } from "./rules/no-extra-parens/rule.js";
import { rule as noImplicitCoercion } from "./rules/no-implicit-coercion/rule.js";
import { rule as noImportCompilerMacros } from "./rules/no-import-compiler-macros/rule.js";
import { rule as noIrregularWhitespace } from "./rules/no-irregular-whitespace/rule.js";
import { rule as noLifecycleAfterAwait } from "./rules/no-lifecycle-after-await/rule.js";
import { rule as noLiteralsInTemplate } from "./rules/no-literals-in-template/rule.js";
import { rule as noLoneTemplate } from "./rules/no-lone-template/rule.js";
import { rule as noLossOfPrecision } from "./rules/no-loss-of-precision/rule.js";
import { rule as noMultiSpaces } from "./rules/no-multi-spaces/rule.js";
import { rule as noMultipleObjectsInClass } from "./rules/no-multiple-objects-in-class/rule.js";
import { rule as noMultipleSlotArgs } from "./rules/no-multiple-slot-args/rule.js";
import { rule as noMultipleTemplateRoot } from "./rules/no-multiple-template-root/rule.js";
import { rule as noMutatingProps } from "./rules/no-mutating-props/rule.js";
import { rule as noNegatedCondition } from "./rules/no-negated-condition/rule.js";
import { rule as noNegatedVIfCondition } from "./rules/no-negated-v-if-condition/rule.js";
import { rule as noParsingError } from "./rules/no-parsing-error/rule.js";
import { rule as noPotentialComponentOptionTypo } from "./rules/no-potential-component-option-typo/rule.js";
import { rule as noRefAsOperand } from "./rules/no-ref-as-operand/rule.js";
import { rule as noRefObjectReactivityLoss } from "./rules/no-ref-object-reactivity-loss/rule.js";
import { rule as noRequiredPropWithDefault } from "./rules/no-required-prop-with-default/rule.js";
import { rule as noReservedComponentNames } from "./rules/no-reserved-component-names/rule.js";
import { rule as noReservedKeys } from "./rules/no-reserved-keys/rule.js";
import { rule as noReservedProps } from "./rules/no-reserved-props/rule.js";
import { rule as noRestrictedBlock } from "./rules/no-restricted-block/rule.js";
import { rule as noRestrictedCallAfterAwait } from "./rules/no-restricted-call-after-await/rule.js";
import { rule as noRestrictedClass } from "./rules/no-restricted-class/rule.js";
import { rule as noRestrictedComponentNames } from "./rules/no-restricted-component-names/rule.js";
import { rule as noRestrictedComponentOptions } from "./rules/no-restricted-component-options/rule.js";
import { rule as noRestrictedCustomEvent } from "./rules/no-restricted-custom-event/rule.js";
import { rule as noRestrictedHtmlElements } from "./rules/no-restricted-html-elements/rule.js";
import { rule as noRestrictedProps } from "./rules/no-restricted-props/rule.js";
import { rule as noRestrictedStaticAttribute } from "./rules/no-restricted-static-attribute/rule.js";
import { rule as noRestrictedSyntax } from "./rules/no-restricted-syntax/rule.js";
import { rule as noRestrictedVBind } from "./rules/no-restricted-v-bind/rule.js";
import { rule as noRestrictedVOn } from "./rules/no-restricted-v-on/rule.js";
import { rule as noRootVIf } from "./rules/no-root-v-if/rule.js";
import { rule as noSetupPropsReactivityLoss } from "./rules/no-setup-props-reactivity-loss/rule.js";
import { rule as noSharedComponentData } from "./rules/no-shared-component-data/rule.js";
import { rule as noSideEffectsInComputedProperties } from "./rules/no-side-effects-in-computed-properties/rule.js";
import { rule as noSpacesAroundEqualSignsInAttribute } from "./rules/no-spaces-around-equal-signs-in-attribute/rule.js";
import { rule as noSparseArrays } from "./rules/no-sparse-arrays/rule.js";
import { rule as noStaticInlineStyles } from "./rules/no-static-inline-styles/rule.js";
import { rule as noTemplateKey } from "./rules/no-template-key/rule.js";
import { rule as noTemplateShadow } from "./rules/no-template-shadow/rule.js";
import { rule as noTemplateTargetBlank } from "./rules/no-template-target-blank/rule.js";
import { rule as noTextareaMustache } from "./rules/no-textarea-mustache/rule.js";
import { rule as noThisInBeforeRouteEnter } from "./rules/no-this-in-before-route-enter/rule.js";
import { rule as noUndefComponents } from "./rules/no-undef-components/rule.js";
import { rule as noUndefDirectives } from "./rules/no-undef-directives/rule.js";
import { rule as noUndefProperties } from "./rules/no-undef-properties/rule.js";
import { rule as noUnsupportedFeatures } from "./rules/no-unsupported-features/rule.js";
import { rule as noUnusedComponents } from "./rules/no-unused-components/rule.js";
import { rule as noUnusedEmitDeclarations } from "./rules/no-unused-emit-declarations/rule.js";
import { rule as noUnusedProperties } from "./rules/no-unused-properties/rule.js";
import { rule as noUnusedRefs } from "./rules/no-unused-refs/rule.js";
import { rule as noUnusedVars } from "./rules/no-unused-vars/rule.js";
import { rule as noUseComputedPropertyLikeMethod } from "./rules/no-use-computed-property-like-method/rule.js";
import { rule as noUseVElseWithVFor } from "./rules/no-use-v-else-with-v-for/rule.js";
import { rule as noUseVIfWithVFor } from "./rules/no-use-v-if-with-v-for/rule.js";
import { rule as noUselessConcat } from "./rules/no-useless-concat/rule.js";
import { rule as noUselessMustaches } from "./rules/no-useless-mustaches/rule.js";
import { rule as noUselessTemplateAttributes } from "./rules/no-useless-template-attributes/rule.js";
import { rule as noUselessVBind } from "./rules/no-useless-v-bind/rule.js";
import { rule as noVForTemplateKey } from "./rules/no-v-for-template-key/rule.js";
import { rule as noVForTemplateKeyOnChild } from "./rules/no-v-for-template-key-on-child/rule.js";
import { rule as noVHtml } from "./rules/no-v-html/rule.js";
import { rule as noVModelArgument } from "./rules/no-v-model-argument/rule.js";
import { rule as noVText } from "./rules/no-v-text/rule.js";
import { rule as noVTextVHtmlOnComponent } from "./rules/no-v-text-v-html-on-component/rule.js";
import { rule as noWatchAfterAwait } from "./rules/no-watch-after-await/rule.js";
import { rule as objectCurlyNewline } from "./rules/object-curly-newline/rule.js";
import { rule as objectCurlySpacing } from "./rules/object-curly-spacing/rule.js";
import { rule as objectPropertyNewline } from "./rules/object-property-newline/rule.js";
import { rule as objectShorthand } from "./rules/object-shorthand/rule.js";
import { rule as oneComponentPerFile } from "./rules/one-component-per-file/rule.js";
import { rule as operatorLinebreak } from "./rules/operator-linebreak/rule.js";
import { rule as orderInComponents } from "./rules/order-in-components/rule.js";
import { rule as paddingLineBetweenBlocks } from "./rules/padding-line-between-blocks/rule.js";
import { rule as paddingLineBetweenTags } from "./rules/padding-line-between-tags/rule.js";
import { rule as paddingLinesInComponentDefinition } from "./rules/padding-lines-in-component-definition/rule.js";
import { rule as preferDefineOptions } from "./rules/prefer-define-options/rule.js";
import { rule as preferImportFromVue } from "./rules/prefer-import-from-vue/rule.js";
import { rule as preferPropTypeBooleanFirst } from "./rules/prefer-prop-type-boolean-first/rule.js";
import { rule as preferSeparateStaticClass } from "./rules/prefer-separate-static-class/rule.js";
import { rule as preferTemplate } from "./rules/prefer-template/rule.js";
import { rule as preferTrueAttributeShorthand } from "./rules/prefer-true-attribute-shorthand/rule.js";
import { rule as preferUseTemplateRef } from "./rules/prefer-use-template-ref/rule.js";
import { rule as propNameCasing } from "./rules/prop-name-casing/rule.js";
import { rule as quoteProps } from "./rules/quote-props/rule.js";
import { rule as requireComponentIs } from "./rules/require-component-is/rule.js";
import { rule as requireDefaultExport } from "./rules/require-default-export/rule.js";
import { rule as requireDefaultProp } from "./rules/require-default-prop/rule.js";
import { rule as requireDirectExport } from "./rules/require-direct-export/rule.js";
import { rule as requireEmitValidator } from "./rules/require-emit-validator/rule.js";
import { rule as requireExplicitEmits } from "./rules/require-explicit-emits/rule.js";
import { rule as requireExplicitSlots } from "./rules/require-explicit-slots/rule.js";
import { rule as requireExpose } from "./rules/require-expose/rule.js";
import { rule as requireMacroVariableName } from "./rules/require-macro-variable-name/rule.js";
import { rule as requireNameProperty } from "./rules/require-name-property/rule.js";
import { rule as requirePropComment } from "./rules/require-prop-comment/rule.js";
import { rule as requirePropTypeConstructor } from "./rules/require-prop-type-constructor/rule.js";
import { rule as requirePropTypes } from "./rules/require-prop-types/rule.js";
import { rule as requireRenderReturn } from "./rules/require-render-return/rule.js";
import { rule as requireSlotsAsFunctions } from "./rules/require-slots-as-functions/rule.js";
import { rule as requireToggleInsideTransition } from "./rules/require-toggle-inside-transition/rule.js";
import { rule as requireTypedObjectProp } from "./rules/require-typed-object-prop/rule.js";
import { rule as requireTypedRef } from "./rules/require-typed-ref/rule.js";
import { rule as requireVForKey } from "./rules/require-v-for-key/rule.js";
import { rule as requireValidDefaultProp } from "./rules/require-valid-default-prop/rule.js";
import { rule as restrictedComponentNames } from "./rules/restricted-component-names/rule.js";
import { rule as returnInComputedProperty } from "./rules/return-in-computed-property/rule.js";
import { rule as returnInEmitsValidator } from "./rules/return-in-emits-validator/rule.js";
import { rule as scriptIndent } from "./rules/script-indent/rule.js";
import { rule as singlelineHtmlElementContentNewline } from "./rules/singleline-html-element-content-newline/rule.js";
import { rule as slotNameCasing } from "./rules/slot-name-casing/rule.js";
import { rule as sortKeys } from "./rules/sort-keys/rule.js";
import { rule as spaceInParens } from "./rules/space-in-parens/rule.js";
import { rule as spaceInfixOps } from "./rules/space-infix-ops/rule.js";
import { rule as spaceUnaryOps } from "./rules/space-unary-ops/rule.js";
import { rule as staticClassNamesOrder } from "./rules/static-class-names-order/rule.js";
import { rule as templateCurlySpacing } from "./rules/template-curly-spacing/rule.js";
import { rule as thisInTemplate } from "./rules/this-in-template/rule.js";
import { rule as useVOnExact } from "./rules/use-v-on-exact/rule.js";
import { rule as vBindStyle } from "./rules/v-bind-style/rule.js";
import { rule as vForDelimiterStyle } from "./rules/v-for-delimiter-style/rule.js";
import { rule as vIfElseKey } from "./rules/v-if-else-key/rule.js";
import { rule as vOnEventHyphenation } from "./rules/v-on-event-hyphenation/rule.js";
import { rule as vOnHandlerStyle } from "./rules/v-on-handler-style/rule.js";
import { rule as vOnStyle } from "./rules/v-on-style/rule.js";
import { rule as vSlotStyle } from "./rules/v-slot-style/rule.js";
import { rule as validAttributeName } from "./rules/valid-attribute-name/rule.js";
import { rule as validDefineEmits } from "./rules/valid-define-emits/rule.js";
import { rule as validDefineOptions } from "./rules/valid-define-options/rule.js";
import { rule as validDefineProps } from "./rules/valid-define-props/rule.js";
import { rule as validModelDefinition } from "./rules/valid-model-definition/rule.js";
import { rule as validNextTick } from "./rules/valid-next-tick/rule.js";
import { rule as validTemplateRoot } from "./rules/valid-template-root/rule.js";
import { rule as validVBind } from "./rules/valid-v-bind/rule.js";
import { rule as validVBindSync } from "./rules/valid-v-bind-sync/rule.js";
import { rule as validVCloak } from "./rules/valid-v-cloak/rule.js";
import { rule as validVElse } from "./rules/valid-v-else/rule.js";
import { rule as validVElseIf } from "./rules/valid-v-else-if/rule.js";
import { rule as validVFor } from "./rules/valid-v-for/rule.js";
import { rule as validVHtml } from "./rules/valid-v-html/rule.js";
import { rule as validVIf } from "./rules/valid-v-if/rule.js";
import { rule as validVIs } from "./rules/valid-v-is/rule.js";
import { rule as validVMemo } from "./rules/valid-v-memo/rule.js";
import { rule as validVModel } from "./rules/valid-v-model/rule.js";
import { rule as validVOn } from "./rules/valid-v-on/rule.js";
import { rule as validVOnce } from "./rules/valid-v-once/rule.js";
import { rule as validVPre } from "./rules/valid-v-pre/rule.js";
import { rule as validVShow } from "./rules/valid-v-show/rule.js";
import { rule as validVSlot } from "./rules/valid-v-slot/rule.js";
import { rule as validVText } from "./rules/valid-v-text/rule.js";

export const vue: PluginData = {
  name: "vue",
  packageName: "eslint-plugin-vue",
  description: "Official ESLint plugin for Vue.js",
  url: "https://github.com/vuejs/eslint-plugin-vue",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-vue",
  verifiedVersion: "10.8.0",
  rules: {
    [arrayBracketNewline.name]: arrayBracketNewline,
    [arrayBracketSpacing.name]: arrayBracketSpacing,
    [arrayElementNewline.name]: arrayElementNewline,
    [arrowSpacing.name]: arrowSpacing,
    [attributeHyphenation.name]: attributeHyphenation,
    [attributesOrder.name]: attributesOrder,
    [blockLang.name]: blockLang,
    [blockOrder.name]: blockOrder,
    [blockSpacing.name]: blockSpacing,
    [blockTagNewline.name]: blockTagNewline,
    [braceStyle.name]: braceStyle,
    [camelcase.name]: camelcase,
    [commaDangle.name]: commaDangle,
    [commaSpacing.name]: commaSpacing,
    [commaStyle.name]: commaStyle,
    [commentDirective.name]: commentDirective,
    [componentApiStyle.name]: componentApiStyle,
    [componentDefinitionNameCasing.name]: componentDefinitionNameCasing,
    [componentNameInTemplateCasing.name]: componentNameInTemplateCasing,
    [componentOptionsNameCasing.name]: componentOptionsNameCasing,
    [customEventNameCasing.name]: customEventNameCasing,
    [defineEmitsDeclaration.name]: defineEmitsDeclaration,
    [defineMacrosOrder.name]: defineMacrosOrder,
    [definePropsDeclaration.name]: definePropsDeclaration,
    [definePropsDestructuring.name]: definePropsDestructuring,
    [dotLocation.name]: dotLocation,
    [dotNotation.name]: dotNotation,
    [enforceStyleAttribute.name]: enforceStyleAttribute,
    [eqeqeq.name]: eqeqeq,
    [firstAttributeLinebreak.name]: firstAttributeLinebreak,
    [funcCallSpacing.name]: funcCallSpacing,
    [htmlButtonHasType.name]: htmlButtonHasType,
    [htmlClosingBracketNewline.name]: htmlClosingBracketNewline,
    [htmlClosingBracketSpacing.name]: htmlClosingBracketSpacing,
    [htmlCommentContentNewline.name]: htmlCommentContentNewline,
    [htmlCommentContentSpacing.name]: htmlCommentContentSpacing,
    [htmlCommentIndent.name]: htmlCommentIndent,
    [htmlEndTags.name]: htmlEndTags,
    [htmlIndent.name]: htmlIndent,
    [htmlQuotes.name]: htmlQuotes,
    [htmlSelfClosing.name]: htmlSelfClosing,
    [jsxUsesVars.name]: jsxUsesVars,
    [keySpacing.name]: keySpacing,
    [keywordSpacing.name]: keywordSpacing,
    [matchComponentFileName.name]: matchComponentFileName,
    [matchComponentImportName.name]: matchComponentImportName,
    [maxAttributesPerLine.name]: maxAttributesPerLine,
    [maxLen.name]: maxLen,
    [maxLinesPerBlock.name]: maxLinesPerBlock,
    [maxProps.name]: maxProps,
    [maxTemplateDepth.name]: maxTemplateDepth,
    [multiWordComponentNames.name]: multiWordComponentNames,
    [multilineHtmlElementContentNewline.name]: multilineHtmlElementContentNewline,
    [multilineTernary.name]: multilineTernary,
    [mustacheInterpolationSpacing.name]: mustacheInterpolationSpacing,
    [newLineBetweenMultiLineProperty.name]: newLineBetweenMultiLineProperty,
    [nextTickStyle.name]: nextTickStyle,
    [noArrowFunctionsInWatch.name]: noArrowFunctionsInWatch,
    [noAsyncInComputedProperties.name]: noAsyncInComputedProperties,
    [noBareStringsInTemplate.name]: noBareStringsInTemplate,
    [noBooleanDefault.name]: noBooleanDefault,
    [noChildContent.name]: noChildContent,
    [noComputedPropertiesInData.name]: noComputedPropertiesInData,
    [noConsole.name]: noConsole,
    [noConstantCondition.name]: noConstantCondition,
    [noCustomModifiersOnVModel.name]: noCustomModifiersOnVModel,
    [noDeprecatedDataObjectDeclaration.name]: noDeprecatedDataObjectDeclaration,
    [noDeprecatedDeleteSet.name]: noDeprecatedDeleteSet,
    [noDeprecatedDestroyedLifecycle.name]: noDeprecatedDestroyedLifecycle,
    [noDeprecatedDollarListenersApi.name]: noDeprecatedDollarListenersApi,
    [noDeprecatedDollarScopedslotsApi.name]: noDeprecatedDollarScopedslotsApi,
    [noDeprecatedEventsApi.name]: noDeprecatedEventsApi,
    [noDeprecatedFilter.name]: noDeprecatedFilter,
    [noDeprecatedFunctionalTemplate.name]: noDeprecatedFunctionalTemplate,
    [noDeprecatedHtmlElementIs.name]: noDeprecatedHtmlElementIs,
    [noDeprecatedInlineTemplate.name]: noDeprecatedInlineTemplate,
    [noDeprecatedModelDefinition.name]: noDeprecatedModelDefinition,
    [noDeprecatedPropsDefaultThis.name]: noDeprecatedPropsDefaultThis,
    [noDeprecatedRouterLinkTagProp.name]: noDeprecatedRouterLinkTagProp,
    [noDeprecatedScopeAttribute.name]: noDeprecatedScopeAttribute,
    [noDeprecatedSlotAttribute.name]: noDeprecatedSlotAttribute,
    [noDeprecatedSlotScopeAttribute.name]: noDeprecatedSlotScopeAttribute,
    [noDeprecatedVBindSync.name]: noDeprecatedVBindSync,
    [noDeprecatedVIs.name]: noDeprecatedVIs,
    [noDeprecatedVOnNativeModifier.name]: noDeprecatedVOnNativeModifier,
    [noDeprecatedVOnNumberModifiers.name]: noDeprecatedVOnNumberModifiers,
    [noDeprecatedVueConfigKeycodes.name]: noDeprecatedVueConfigKeycodes,
    [noDupeKeys.name]: noDupeKeys,
    [noDupeVElseIf.name]: noDupeVElseIf,
    [noDuplicateAttrInheritance.name]: noDuplicateAttrInheritance,
    [noDuplicateAttributes.name]: noDuplicateAttributes,
    [noDuplicateClassNames.name]: noDuplicateClassNames,
    [noEmptyComponentBlock.name]: noEmptyComponentBlock,
    [noEmptyPattern.name]: noEmptyPattern,
    [noExportInScriptSetup.name]: noExportInScriptSetup,
    [noExposeAfterAwait.name]: noExposeAfterAwait,
    [noExtraParens.name]: noExtraParens,
    [noImplicitCoercion.name]: noImplicitCoercion,
    [noImportCompilerMacros.name]: noImportCompilerMacros,
    [noIrregularWhitespace.name]: noIrregularWhitespace,
    [noLifecycleAfterAwait.name]: noLifecycleAfterAwait,
    [noLiteralsInTemplate.name]: noLiteralsInTemplate,
    [noLoneTemplate.name]: noLoneTemplate,
    [noLossOfPrecision.name]: noLossOfPrecision,
    [noMultiSpaces.name]: noMultiSpaces,
    [noMultipleObjectsInClass.name]: noMultipleObjectsInClass,
    [noMultipleSlotArgs.name]: noMultipleSlotArgs,
    [noMultipleTemplateRoot.name]: noMultipleTemplateRoot,
    [noMutatingProps.name]: noMutatingProps,
    [noNegatedCondition.name]: noNegatedCondition,
    [noNegatedVIfCondition.name]: noNegatedVIfCondition,
    [noParsingError.name]: noParsingError,
    [noPotentialComponentOptionTypo.name]: noPotentialComponentOptionTypo,
    [noRefAsOperand.name]: noRefAsOperand,
    [noRefObjectReactivityLoss.name]: noRefObjectReactivityLoss,
    [noRequiredPropWithDefault.name]: noRequiredPropWithDefault,
    [noReservedComponentNames.name]: noReservedComponentNames,
    [noReservedKeys.name]: noReservedKeys,
    [noReservedProps.name]: noReservedProps,
    [noRestrictedBlock.name]: noRestrictedBlock,
    [noRestrictedCallAfterAwait.name]: noRestrictedCallAfterAwait,
    [noRestrictedClass.name]: noRestrictedClass,
    [noRestrictedComponentNames.name]: noRestrictedComponentNames,
    [noRestrictedComponentOptions.name]: noRestrictedComponentOptions,
    [noRestrictedCustomEvent.name]: noRestrictedCustomEvent,
    [noRestrictedHtmlElements.name]: noRestrictedHtmlElements,
    [noRestrictedProps.name]: noRestrictedProps,
    [noRestrictedStaticAttribute.name]: noRestrictedStaticAttribute,
    [noRestrictedSyntax.name]: noRestrictedSyntax,
    [noRestrictedVBind.name]: noRestrictedVBind,
    [noRestrictedVOn.name]: noRestrictedVOn,
    [noRootVIf.name]: noRootVIf,
    [noSetupPropsReactivityLoss.name]: noSetupPropsReactivityLoss,
    [noSharedComponentData.name]: noSharedComponentData,
    [noSideEffectsInComputedProperties.name]: noSideEffectsInComputedProperties,
    [noSpacesAroundEqualSignsInAttribute.name]: noSpacesAroundEqualSignsInAttribute,
    [noSparseArrays.name]: noSparseArrays,
    [noStaticInlineStyles.name]: noStaticInlineStyles,
    [noTemplateKey.name]: noTemplateKey,
    [noTemplateShadow.name]: noTemplateShadow,
    [noTemplateTargetBlank.name]: noTemplateTargetBlank,
    [noTextareaMustache.name]: noTextareaMustache,
    [noThisInBeforeRouteEnter.name]: noThisInBeforeRouteEnter,
    [noUndefComponents.name]: noUndefComponents,
    [noUndefDirectives.name]: noUndefDirectives,
    [noUndefProperties.name]: noUndefProperties,
    [noUnsupportedFeatures.name]: noUnsupportedFeatures,
    [noUnusedComponents.name]: noUnusedComponents,
    [noUnusedEmitDeclarations.name]: noUnusedEmitDeclarations,
    [noUnusedProperties.name]: noUnusedProperties,
    [noUnusedRefs.name]: noUnusedRefs,
    [noUnusedVars.name]: noUnusedVars,
    [noUseComputedPropertyLikeMethod.name]: noUseComputedPropertyLikeMethod,
    [noUseVElseWithVFor.name]: noUseVElseWithVFor,
    [noUseVIfWithVFor.name]: noUseVIfWithVFor,
    [noUselessConcat.name]: noUselessConcat,
    [noUselessMustaches.name]: noUselessMustaches,
    [noUselessTemplateAttributes.name]: noUselessTemplateAttributes,
    [noUselessVBind.name]: noUselessVBind,
    [noVForTemplateKey.name]: noVForTemplateKey,
    [noVForTemplateKeyOnChild.name]: noVForTemplateKeyOnChild,
    [noVHtml.name]: noVHtml,
    [noVModelArgument.name]: noVModelArgument,
    [noVText.name]: noVText,
    [noVTextVHtmlOnComponent.name]: noVTextVHtmlOnComponent,
    [noWatchAfterAwait.name]: noWatchAfterAwait,
    [objectCurlyNewline.name]: objectCurlyNewline,
    [objectCurlySpacing.name]: objectCurlySpacing,
    [objectPropertyNewline.name]: objectPropertyNewline,
    [objectShorthand.name]: objectShorthand,
    [oneComponentPerFile.name]: oneComponentPerFile,
    [operatorLinebreak.name]: operatorLinebreak,
    [orderInComponents.name]: orderInComponents,
    [paddingLineBetweenBlocks.name]: paddingLineBetweenBlocks,
    [paddingLineBetweenTags.name]: paddingLineBetweenTags,
    [paddingLinesInComponentDefinition.name]: paddingLinesInComponentDefinition,
    [preferDefineOptions.name]: preferDefineOptions,
    [preferImportFromVue.name]: preferImportFromVue,
    [preferPropTypeBooleanFirst.name]: preferPropTypeBooleanFirst,
    [preferSeparateStaticClass.name]: preferSeparateStaticClass,
    [preferTemplate.name]: preferTemplate,
    [preferTrueAttributeShorthand.name]: preferTrueAttributeShorthand,
    [preferUseTemplateRef.name]: preferUseTemplateRef,
    [propNameCasing.name]: propNameCasing,
    [quoteProps.name]: quoteProps,
    [requireComponentIs.name]: requireComponentIs,
    [requireDefaultExport.name]: requireDefaultExport,
    [requireDefaultProp.name]: requireDefaultProp,
    [requireDirectExport.name]: requireDirectExport,
    [requireEmitValidator.name]: requireEmitValidator,
    [requireExplicitEmits.name]: requireExplicitEmits,
    [requireExplicitSlots.name]: requireExplicitSlots,
    [requireExpose.name]: requireExpose,
    [requireMacroVariableName.name]: requireMacroVariableName,
    [requireNameProperty.name]: requireNameProperty,
    [requirePropComment.name]: requirePropComment,
    [requirePropTypeConstructor.name]: requirePropTypeConstructor,
    [requirePropTypes.name]: requirePropTypes,
    [requireRenderReturn.name]: requireRenderReturn,
    [requireSlotsAsFunctions.name]: requireSlotsAsFunctions,
    [requireToggleInsideTransition.name]: requireToggleInsideTransition,
    [requireTypedObjectProp.name]: requireTypedObjectProp,
    [requireTypedRef.name]: requireTypedRef,
    [requireVForKey.name]: requireVForKey,
    [requireValidDefaultProp.name]: requireValidDefaultProp,
    [restrictedComponentNames.name]: restrictedComponentNames,
    [returnInComputedProperty.name]: returnInComputedProperty,
    [returnInEmitsValidator.name]: returnInEmitsValidator,
    [scriptIndent.name]: scriptIndent,
    [singlelineHtmlElementContentNewline.name]: singlelineHtmlElementContentNewline,
    [slotNameCasing.name]: slotNameCasing,
    [sortKeys.name]: sortKeys,
    [spaceInParens.name]: spaceInParens,
    [spaceInfixOps.name]: spaceInfixOps,
    [spaceUnaryOps.name]: spaceUnaryOps,
    [staticClassNamesOrder.name]: staticClassNamesOrder,
    [templateCurlySpacing.name]: templateCurlySpacing,
    [thisInTemplate.name]: thisInTemplate,
    [useVOnExact.name]: useVOnExact,
    [vBindStyle.name]: vBindStyle,
    [vForDelimiterStyle.name]: vForDelimiterStyle,
    [vIfElseKey.name]: vIfElseKey,
    [vOnEventHyphenation.name]: vOnEventHyphenation,
    [vOnHandlerStyle.name]: vOnHandlerStyle,
    [vOnStyle.name]: vOnStyle,
    [vSlotStyle.name]: vSlotStyle,
    [validAttributeName.name]: validAttributeName,
    [validDefineEmits.name]: validDefineEmits,
    [validDefineOptions.name]: validDefineOptions,
    [validDefineProps.name]: validDefineProps,
    [validModelDefinition.name]: validModelDefinition,
    [validNextTick.name]: validNextTick,
    [validTemplateRoot.name]: validTemplateRoot,
    [validVBind.name]: validVBind,
    [validVBindSync.name]: validVBindSync,
    [validVCloak.name]: validVCloak,
    [validVElse.name]: validVElse,
    [validVElseIf.name]: validVElseIf,
    [validVFor.name]: validVFor,
    [validVHtml.name]: validVHtml,
    [validVIf.name]: validVIf,
    [validVIs.name]: validVIs,
    [validVMemo.name]: validVMemo,
    [validVModel.name]: validVModel,
    [validVOn.name]: validVOn,
    [validVOnce.name]: validVOnce,
    [validVPre.name]: validVPre,
    [validVShow.name]: validVShow,
    [validVSlot.name]: validVSlot,
    [validVText.name]: validVText,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended Vue 3 rules — catches common Vue.js mistakes and enforces best practices",
      rules: {},
    },
    "strongly-recommended": {
      name: "strongly-recommended",
      description:
        "Strongly recommended Vue 3 rules — improves readability and developer experience",
      rules: {},
    },
    essential: {
      name: "essential",
      description:
        "Essential Vue 3 rules — prevents errors and unexpected behavior",
      rules: {},
    },
  },
};
