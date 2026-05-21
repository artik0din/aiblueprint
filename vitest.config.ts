import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    include: ["tests/**/*.test.ts"],
    exclude: ["**/node_modules/**", "**/dist/**"],
    testTimeout: 30000,
    hookTimeout: 30000,
    // isolate:true (vitest default). Required since the vitest v4 upgrade:
    // with isolate:false the shared module registry made module mocks
    // (vi.mock of fs-extra / inquirer) non-deterministic across test files.
    // fs writes within a single test file still persist between its tests.
    isolate: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@tests": path.resolve(__dirname, "./tests"),
    },
  },
});
