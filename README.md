# PromQL - a language grammar for Highlight.js

PromQL language definition for [Highlight.js](https://highlightjs.org/).

## Usage

```js
import hljs from "highlight.js";
import promql from "highlightjs-promql";

hljs.registerLanguage("promql", promql);
```

The package provides ESM and CommonJS builds. It supports Highlight.js 11 and
is tested against the latest published 11.x release.

## Development

```sh
npm install
npm test
npm run build
```

![](./docs/img_light.png)
![](./docs/img_dark.png)