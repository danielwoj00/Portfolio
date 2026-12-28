const js = require("@eslint/js");
const tseslint = require("typescript-eslint");

module.exports = [
  {
    ignores: [
      "**/playwright-report/**",
      "**/test-results/**",
      "**/node_modules/**",
    ],
  },
  {
    languageOptions: { globals: { require: "readonly", module: "readonly" } },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["eslint.config.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
];
