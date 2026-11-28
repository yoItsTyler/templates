import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL(".", import.meta.url)) } },
  // tests/rules needs the Firestore emulator: run via `npm run test:rules`.
  test: { include: ["lib/**/*.test.ts", "tests/**/*.test.ts"], exclude: ["node_modules/**", "tests/rules/**"] },
});
