import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", "dist/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    rules: {
      "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]" }],
      // Plain <img> keeps the exact markup and sizing of the original UI.
      "@next/next/no-img-element": "off",
      // False positive for App Router layouts (the rule targets pages/_document).
      "@next/next/no-page-custom-font": "off",
    },
  },
]);
