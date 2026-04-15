import type { PluginData } from "../../types.js";
import { rule as accessibleEmoji } from "./rules/accessible-emoji/rule.js";
import { rule as altText } from "./rules/alt-text/rule.js";
import { rule as anchorAmbiguousText } from "./rules/anchor-ambiguous-text/rule.js";
import { rule as anchorHasContent } from "./rules/anchor-has-content/rule.js";
import { rule as anchorIsValid } from "./rules/anchor-is-valid/rule.js";
import { rule as ariaActivedescendantHasTabindex } from "./rules/aria-activedescendant-has-tabindex/rule.js";
import { rule as ariaProps } from "./rules/aria-props/rule.js";
import { rule as ariaProptypes } from "./rules/aria-proptypes/rule.js";
import { rule as ariaRole } from "./rules/aria-role/rule.js";
import { rule as ariaUnsupportedElements } from "./rules/aria-unsupported-elements/rule.js";
import { rule as autocompleteValid } from "./rules/autocomplete-valid/rule.js";
import { rule as clickEventsHaveKeyEvents } from "./rules/click-events-have-key-events/rule.js";
import { rule as controlHasAssociatedLabel } from "./rules/control-has-associated-label/rule.js";
import { rule as headingHasContent } from "./rules/heading-has-content/rule.js";
import { rule as htmlHasLang } from "./rules/html-has-lang/rule.js";
import { rule as iframeHasTitle } from "./rules/iframe-has-title/rule.js";
import { rule as imgRedundantAlt } from "./rules/img-redundant-alt/rule.js";
import { rule as interactiveSupportsFocus } from "./rules/interactive-supports-focus/rule.js";
import { rule as labelHasAssociatedControl } from "./rules/label-has-associated-control/rule.js";
import { rule as labelHasFor } from "./rules/label-has-for/rule.js";
import { rule as lang } from "./rules/lang/rule.js";
import { rule as mediaHasCaption } from "./rules/media-has-caption/rule.js";
import { rule as mouseEventsHaveKeyEvents } from "./rules/mouse-events-have-key-events/rule.js";
import { rule as noAccessKey } from "./rules/no-access-key/rule.js";
import { rule as noAriaHiddenOnFocusable } from "./rules/no-aria-hidden-on-focusable/rule.js";
import { rule as noAutofocus } from "./rules/no-autofocus/rule.js";
import { rule as noDistractingElements } from "./rules/no-distracting-elements/rule.js";
import { rule as noInteractiveElementToNoninteractiveRole } from "./rules/no-interactive-element-to-noninteractive-role/rule.js";
import { rule as noNoninteractiveElementInteractions } from "./rules/no-noninteractive-element-interactions/rule.js";
import { rule as noNoninteractiveElementToInteractiveRole } from "./rules/no-noninteractive-element-to-interactive-role/rule.js";
import { rule as noNoninteractiveTabindex } from "./rules/no-noninteractive-tabindex/rule.js";
import { rule as noOnchange } from "./rules/no-onchange/rule.js";
import { rule as noRedundantRoles } from "./rules/no-redundant-roles/rule.js";
import { rule as noStaticElementInteractions } from "./rules/no-static-element-interactions/rule.js";
import { rule as preferTagOverRole } from "./rules/prefer-tag-over-role/rule.js";
import { rule as roleHasRequiredAriaProps } from "./rules/role-has-required-aria-props/rule.js";
import { rule as roleSupportsAriaProps } from "./rules/role-supports-aria-props/rule.js";
import { rule as scope } from "./rules/scope/rule.js";
import { rule as tabindexNoPositive } from "./rules/tabindex-no-positive/rule.js";

export const jsxA11y: PluginData = {
  name: "jsx-a11y",
  packageName: "eslint-plugin-jsx-a11y",
  description:
    "Static AST checker for accessibility rules on JSX elements",
  url: "https://github.com/jsx-eslint/eslint-plugin-jsx-a11y",
  npmUrl: "https://www.npmjs.com/package/eslint-plugin-jsx-a11y",
  verifiedVersion: "6.10.2",
  rules: {
    [accessibleEmoji.name]: accessibleEmoji,
    [altText.name]: altText,
    [anchorAmbiguousText.name]: anchorAmbiguousText,
    [anchorHasContent.name]: anchorHasContent,
    [anchorIsValid.name]: anchorIsValid,
    [ariaActivedescendantHasTabindex.name]: ariaActivedescendantHasTabindex,
    [ariaProps.name]: ariaProps,
    [ariaProptypes.name]: ariaProptypes,
    [ariaRole.name]: ariaRole,
    [ariaUnsupportedElements.name]: ariaUnsupportedElements,
    [autocompleteValid.name]: autocompleteValid,
    [clickEventsHaveKeyEvents.name]: clickEventsHaveKeyEvents,
    [controlHasAssociatedLabel.name]: controlHasAssociatedLabel,
    [headingHasContent.name]: headingHasContent,
    [htmlHasLang.name]: htmlHasLang,
    [iframeHasTitle.name]: iframeHasTitle,
    [imgRedundantAlt.name]: imgRedundantAlt,
    [interactiveSupportsFocus.name]: interactiveSupportsFocus,
    [labelHasAssociatedControl.name]: labelHasAssociatedControl,
    [labelHasFor.name]: labelHasFor,
    [lang.name]: lang,
    [mediaHasCaption.name]: mediaHasCaption,
    [mouseEventsHaveKeyEvents.name]: mouseEventsHaveKeyEvents,
    [noAccessKey.name]: noAccessKey,
    [noAriaHiddenOnFocusable.name]: noAriaHiddenOnFocusable,
    [noAutofocus.name]: noAutofocus,
    [noDistractingElements.name]: noDistractingElements,
    [noInteractiveElementToNoninteractiveRole.name]: noInteractiveElementToNoninteractiveRole,
    [noNoninteractiveElementInteractions.name]: noNoninteractiveElementInteractions,
    [noNoninteractiveElementToInteractiveRole.name]: noNoninteractiveElementToInteractiveRole,
    [noNoninteractiveTabindex.name]: noNoninteractiveTabindex,
    [noOnchange.name]: noOnchange,
    [noRedundantRoles.name]: noRedundantRoles,
    [noStaticElementInteractions.name]: noStaticElementInteractions,
    [preferTagOverRole.name]: preferTagOverRole,
    [roleHasRequiredAriaProps.name]: roleHasRequiredAriaProps,
    [roleSupportsAriaProps.name]: roleSupportsAriaProps,
    [scope.name]: scope,
    [tabindexNoPositive.name]: tabindexNoPositive,
  },
  configs: {
    recommended: {
      name: "recommended",
      description:
        "Recommended JSX accessibility rules — catches common a11y issues",
      rules: {},
    },
    strict: {
      name: "strict",
      description:
        "Strict JSX accessibility rules — stricter enforcement on top of recommended",
      rules: {},
    },
  },
};
