import eslintJs from "@eslint/js";
import prettierConfig from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

const eslintConfig = defineConfig([
  eslintJs.configs.recommended,
  ...tseslint.configs.recommended,
  globalIgnores(["node_modules/", "dist/", "build/", ".next/"]),
  prettierConfig,
  {
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "error",
    },
  },
]);

export default eslintConfig;
