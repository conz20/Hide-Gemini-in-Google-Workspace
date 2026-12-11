(function initialiseGeminiMatcher(root) {
  "use strict";

  const GEMINI_WORD = /\bgemini\b/i;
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

  function containsGeminiWord(value) {
    return GEMINI_WORD.test(String(value == null ? "" : value).replace(/\s+/g, " ").trim());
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
      if (containsGeminiWord(readAttribute(element, attribute))) {
        return true;
      }
    }

    return isInteractive(element) && containsGeminiWord(element.textContent);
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
