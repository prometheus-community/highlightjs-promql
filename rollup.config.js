import commonjs from "@rollup/plugin-commonjs";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";

const input = "src/languages/promql.js";
const plugins = [nodeResolve(), commonjs(), terser()];

export default [
  {
    input,
    plugins,
    output: {
      file: "dist/promql.js",
      format: "es",
      sourcemap: true
    }
  },
  {
    input,
    plugins,
    output: {
      file: "dist/promql.cjs",
      format: "cjs",
      exports: "default",
      sourcemap: true
    }
  }
];
