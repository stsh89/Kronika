import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "kronika",
    compatibilityDate: "2026-12-16",
    entrypoint,
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.05 },
      issues: { enabled: true },
    },
    env: {
      WORLD: bindings.text("World"),
      TELEGRAM_BOT_TOKEN: bindings.text(""),
      GEO_NAMES_USERNAME: bindings.text(""),
      TELEGRAM_WEBHOOK_SECRET_TOKEN: bindings.text(""),
    },
  },
});
