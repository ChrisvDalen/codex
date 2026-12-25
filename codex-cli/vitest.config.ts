import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

/**
 * Vitest configuration for the CLI package.
 * Disables worker threads to avoid pool recursion issues in sandbox.
 */
export default defineConfig({
  resolve: {
    alias: { src: fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    pool: "forks",
    environment: "node",
  },
});
