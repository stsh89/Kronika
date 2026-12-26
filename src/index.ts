import { Webhook } from "./web/webhook";

export default {
  async fetch(request: Request, _env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname !== "/webhook") {
      return new Response(null, { status: 404 });
    }

    try {
      const webhook = await Webhook.fromRequest(request);

      if (webhook) {
        ctx.waitUntil(
          webhook.handle().catch((error: unknown) => {
            console.error("Webhook processing failed:", error);
          }),
        );
      }
    } catch (error) {
      console.error(error);
    }

    return new Response(null, { status: 200 });
  },
} satisfies ExportedHandler;
