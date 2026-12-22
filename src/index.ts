import { Webhook } from "./web/webhook";
import type { Payload } from "./web/webhook";

export default {
  async fetch(request: Request, env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/webhook") {
      await handleWebhookRequest(request, ctx);

      return new Response(null, {
        status: 200,
      });
    }

    return new Response(null, {
      status: 404,
    });
  },
} satisfies ExportedHandler;

async function handleWebhookRequest(request: Request, ctx: ExecutionContext): Promise<void> {
  try {
    const payload = await request.json<Payload>();
    const webhook = new Webhook(payload);

    ctx.waitUntil(
      webhook.handle().catch((error: unknown) => {
        console.error("Webhook processing failed:", error);
      }),
    );
  } catch (error) {
    console.error(error);
  }
}
