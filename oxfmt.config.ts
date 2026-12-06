import { defineConfig } from "oxfmt";

export default defineConfig({
  overrides: [
    {
      excludes: ["**/*.json", "**/*.jsonc"],
      files: [
        "**/*.cjs",
        "**/*.cts",
        "**/*.js",
        "**/*.jsx",
        "**/*.mjs",
        "**/*.mts",
        "**/*.ts",
        "**/*.tsx",
      ],
      options: { trailingComma: "all" },
    },
  ],
  printWidth: 80,
  sortImports: {
    internalPattern: ["#/"],
    newlinesBetween: false,
  },
  sortPackageJson: {
    sortScripts: true,
  },
  tabWidth: 2,
  trailingComma: "none",
});
