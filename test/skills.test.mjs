import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const expectedSkills = [
  "payment-idempotency",
  "capture-retry-safety",
  "api-compatibility",
  "schema-migration",
  "pipeline-contract"
];

test("required review standards are present", () => {
  for (const skill of expectedSkills) {
    const content = fs.readFileSync(
      new URL(`../skills/${skill}/SKILL.md`, import.meta.url),
      "utf8"
    );

    assert.match(content, /^---\nname:/);
    assert.match(content, /description:/);
    assert.match(content, /## Review standard/);
  }
});

test("public standards do not describe themselves as staged content", () => {
  const blockedTerms = [
    "fa" + "ke",
    "to" + "y",
    "de" + "mo",
    "blast" + " radius",
    "v2" + ".4",
    "2" + ".4"
  ];

  for (const skill of expectedSkills) {
    const content = fs.readFileSync(
      new URL(`../skills/${skill}/SKILL.md`, import.meta.url),
      "utf8"
    );

    for (const term of blockedTerms) {
      assert.equal(content.toLowerCase().includes(term), false);
    }
  }
});
