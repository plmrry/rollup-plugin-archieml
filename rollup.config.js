import fs from "node:fs";

const pkg = JSON.parse(fs.readFileSync("./package.json").toString());

export default {
  external: [...Object.keys(pkg.dependencies), "node:path"],
  input: "index.js",
  output: [
    { exports: "auto", file: pkg.main, format: "cjs" },
    { file: pkg.exports["."].import, format: "es" },
  ],
};
