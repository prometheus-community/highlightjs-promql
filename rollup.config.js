import commonjs from "@rollup/plugin-commonjs";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";

const banner = "/*! `promql` grammar for Highlight.js */\n";
const MINIFY = Boolean(process.env.MINIFY);
const ext = MINIFY ? ".min" : "";
const plugins = [
  nodeResolve(),
  commonjs(),
  ...(MINIFY ? [terser()] : [])
];

export default [
  {
    input: "src/languages/promql.js",
    plugins,
    output: {
      file: `dist/promql${ext}.js`,
      format: "es",
      banner
    }
  },
  {
    input: "src/cjs-entry.js",
    plugins,
    output: {
      file: `dist/promql${ext}.cjs`,
      format: "cjs",
      exports: "none",
      banner
    },
  }
];
