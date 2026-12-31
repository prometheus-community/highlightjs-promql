import assert from "node:assert/strict";
import test from "node:test";
import hljs from "highlight.js/lib/core";
import promql from "../src/languages/promql.js";

test("registers and highlights PromQL with Highlight.js", () => {
  hljs.registerLanguage("promql", promql);

  const result = hljs.highlight(
    'rate(http_requests_total[5m]) # requests per second',
    { language: "promql" }
  );

  assert.equal(result.language, "promql");
  assert.match(result.value, /<span class="hljs-keyword">rate<\/span>/);
  assert.match(result.value, /<span class="hljs-number">5m<\/span>/);
  assert.match(result.value, /<span class="hljs-comment"># requests per second<\/span>/);
});
