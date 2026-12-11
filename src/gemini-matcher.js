(function initialiseGeminiMatcher(root) {
  "use strict";

  const HIDDEN_FEATURE_PATTERNS = Object.freeze([
    /\bgemini\b/i,
    /\bAI\s+Mode\b/i,
    /\bAI\s+Overviews?\b/i,
    /\bAsk\s+YouTube\b/i,
    /\bAsk\s+Studio\b/i,
    /\bAsk\s+Advis[eo]r\b/i,
    /\bSide\s+Panel\s+Chat\b/i,
    /\bCode\s+Explain\b/i,
    /\bSearch\s+Summaries?\b/i
  ]);
  const LABEL_ATTRIBUTES = Object.freeze([
    "aria-label",
    "title",
    "data-tooltip",
    "data-original-title",
    "data-tooltip-text"
  ]);
  const INTERACTIVE_ROLES = new Set([
    "button",
    "link",
    "menuitem",
    "menuitemcheckbox",
    "tab"
  ]);

  function readAttribute(element, name) {
    if (!element || typeof element.getAttribute !== "function") {
      return null;
    }
    return element.getAttribute(name);
  }

  function containsHiddenFeature(value) {
    const text = String(value == null ? "" : value).replace(/\s+/g, " ").trim();
    return HIDDEN_FEATURE_PATTERNS.some((pattern) => pattern.test(text));
  }

  function isInteractive(element) {
    const tagName = String(element && element.tagName ? element.tagName : "").toLowerCase();
    const role = String(readAttribute(element, "role") || "").toLowerCase();
    return tagName === "button" || tagName === "a" || INTERACTIVE_ROLES.has(role);
  }

  function shouldHideElement(element) {
    if (!element || typeof element !== "object") {
      return false;
    }

    for (const attribute of LABEL_ATTRIBUTES) {
      if (containsHiddenFeature(readAttribute(element, attribute))) {
        return true;
      }
    }

    return isInteractive(element) && containsHiddenFeature(element.textContent);
  }

  const api = Object.freeze({
    labelAttributes: LABEL_ATTRIBUTES,
    shouldHideElement
  });

  root.HideGeminiMatcher = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(globalThis);
