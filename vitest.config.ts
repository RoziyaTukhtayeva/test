import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "happy-dom", // jsdom o‘rniga
    setupFiles: "./vitest.setup.ts",
  },
});
