"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const matcher = require("../src/gemini-matcher.js");

function makeElement({ tagName = "DIV", role = null, attributes = {}, textContent = "" } = {}) {
  return {
    tagName,
    textContent,
    getAttribute(name) {
      if (name === "role" && role !== null) return role;
      return Object.prototype.hasOwnProperty.call(attributes, name) ? attributes[name] : null;
    }
  };
}

test("hides a button whose visible label says Gemini", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "Ask Gemini" })), true);
});

test("hides an icon button identified by its accessible name", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", attributes: { "aria-label": "Open Gemini" } })), true);
});

test("hides a control identified by its title", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", attributes: { title: "Gemini" } })), true);
});

test("hides a control identified by Google's tooltip attribute", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ attributes: { "data-tooltip": "Open Gemini panel" } })), true);
});

test("hides menu items and tabs whose accessible names mention Gemini", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ role: "menuitem", attributes: { "aria-label": "Gemini options" } })), true);
  assert.equal(matcher.shouldHideElement(makeElement({ role: "tab", attributes: { "aria-label": "Gemini" } })), true);
});

test("hides links whose visible label says Gemini", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "A", textContent: "Open Gemini" })), true);
});

test("matches Gemini regardless of letter case and extra whitespace", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "  ASK   GEMINI  " })), true);
});

test("hides Google Search AI Mode and AI Overview controls", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "AI Mode" })), true);
  assert.equal(matcher.shouldHideElement(makeElement({ role: "tab", attributes: { "aria-label": "AI Overview" } })), true);
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "AI Overviews" })), true);
});

test("hides the Gemini-powered Ask YouTube control", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "Ask YouTube" })), true);
  assert.equal(matcher.shouldHideElement(makeElement({ attributes: { "aria-label": "Ask YouTube about this video" } })), true);
});

test("hides Ask Studio and the Google Ads and Analytics Ask Advisor controls", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "Ask Studio" })), true);
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "Ask Advisor" })), true);
  assert.equal(matcher.shouldHideElement(makeElement({ attributes: { "aria-label": "Ask Adviser Beta" } })), true);
});

test("hides documented Google for Developers AI controls", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "Side Panel Chat" })), true);
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "Code Explain" })), true);
  assert.equal(matcher.shouldHideElement(makeElement({ role: "menuitem", attributes: { "aria-label": "Search Summaries" } })), true);
});

test("does not hide generic AI, Ask, or Search controls", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "AI tools" })), false);
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "Ask" })), false);
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "Search" })), false);
});

test("does not hide ordinary page text that mentions Gemini", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "P", textContent: "Our meeting notes mention Gemini." })), false);
});

test("does not hide buttons unrelated to Gemini", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "Search" })), false);
});

test("does not match a longer unrelated word containing gemini letters", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "BUTTON", textContent: "Geminified" })), false);
});

test("does not hide an unlabeled non-interactive container based only on its text", () => {
  assert.equal(matcher.shouldHideElement(makeElement({ tagName: "DIV", textContent: "Gemini" })), false);
});

test("handles missing elements and empty labels safely", () => {
  assert.equal(matcher.shouldHideElement(null), false);
  assert.equal(matcher.shouldHideElement(makeElement()), false);
});
