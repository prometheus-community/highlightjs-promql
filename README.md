# PromQL - a language grammar for Highlight.js

PromQL grammar for [Highlight.js](https://highlightjs.org/).

## Usage

### Browser (ES module)

```html
<script type="module">
  import hljs from "https://cdn.jsdelivr.net/npm/highlight.js@11.13.0/es/core.min.js";
  import promql from "https://unpkg.com/highlightjs-promql/dist/promql.min.js";

  hljs.registerLanguage("promql", promql);
  hljs.highlightAll();
</script>
```

### Node.js or a bundler

```js
import hljs from "highlight.js";
import promql from "highlightjs-promql";

hljs.registerLanguage("promql", promql);
```

The CommonJS entry registers against an existing global `hljs` object:

```js
const hljs = require("highlight.js");
global.hljs = hljs;
require("highlightjs-promql");
```

The package provides ESM and CommonJS builds. The CommonJS build returns an
empty object after registering the language.

## Publishing

Releases are published by GitHub Actions when a `v*` tag matching the package
version is pushed. Before the first release, configure npm trusted publishing
for `prometheus-community/highlightjs-promql` with the `release.yml` workflow
and allow `npm publish`. The workflow uses OIDC and does not require an npm
token.

## Development

```sh
npm ci
npm test
npm run build
```

The markup tests run against the built ESM grammar. Both formats are built in
readable and minified forms.