import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const expectedSkills = [
  "payment-idempotency",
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
  for (const skill of expectedSkills) {
    const content = fs.readFileSync(
      new URL(`../skills/${skill}/SKILL.md`, import.meta.url),
      "utf8"
    );

    assert.doesNotMatch(content, /fake|toy|demo|blast radius|v2\.4|2\.4/i);
  }
});
