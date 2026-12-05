import {
  defaultConfig,
  designPlugin,
  designRules,
} from "@caido/eslint-config";

/** @type {import('eslint').Linter.Config } */
export default [
  ...defaultConfig(),
  {
    rules: {
      "compat/compat": "off",
    },
  },
  {
    files: ["packages/frontend/src/**/*.{ts,vue}"],
    plugins: { design: designPlugin },
    rules: designRules,
  },
];
