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

GitHub release tags are the source of the npm version. When a `v*` tag is
pushed, the `release.yml` workflow sets the package version from the tag,
tests the package, and publishes it using OIDC. It can also be manually
dispatched to retry an existing release tag. The version update is temporary
to the workflow; no npm token is stored in this repository.

Before the first release, an npm package owner must configure trusted
publishing for `prometheus-community/highlightjs-promql` with the `release.yml`
workflow and allow `npm publish`.

## Development

```sh
npm ci
npm test
npm run build
```

The markup tests run against the built ESM grammar. Both formats are built in
readable and minified forms.