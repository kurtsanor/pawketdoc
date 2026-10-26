import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["src/features/**/*.test.ts"],
    environment: "node",
    setupFiles: ["src/features/test.setup.ts"],
    clearMocks: true,
    restoreMocks: true,
  },
});
