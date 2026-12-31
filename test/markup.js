import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "path";
import test from "node:test";
import { fileURLToPath } from "url";
import hljs from "highlight.js/lib/core";
import promql from "../dist/promql.js";

hljs.registerLanguage("promql", promql);

const here = path.dirname(fileURLToPath(import.meta.url));
const fixtures = path.join(here, "markup/promql");
const expects = readdirSync(fixtures).filter((filename) => filename.endsWith(".expect.txt"));

expects.forEach((filename) => {
  const name = path.basename(filename, ".expect.txt");

  test(`should markup ${name}`, () => {
    const source = readFileSync(path.join(fixtures, name + ".txt"), "utf8");
    const expected = readFileSync(path.join(fixtures, filename), "utf8");
    const actual = hljs.highlight(source, { language: "promql" }).value;

    assert.equal(actual.trim(), expected.trim());
  });
});
