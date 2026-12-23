import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["engine/**/*.test.ts"],
    exclude: [".worktrees/**", ".saddle/**", "src/**", "node_modules/**"],
  },
});
