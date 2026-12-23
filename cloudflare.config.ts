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
      KV: bindings.kv({ id: "3a9a303276984161ab94f242c6840773" }),
      TELEGRAM_BOT_TOKEN: bindings.secret(),
      GEO_NAMES_USERNAME: bindings.secret(),
      TELEGRAM_WEBHOOK_SECRET_TOKEN: bindings.secret(),
    },
  },
});
