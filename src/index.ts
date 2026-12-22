import { Webhook } from "./web/webhook";

export default {
  async fetch(request: Request, env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/webhook") {
      try {
        const webhook = await Webhook.fromRequest(request);

        ctx.waitUntil(
          webhook.handle().catch((error: unknown) => {
            console.error("Webhook processing failed:", error);
          }),
        );
      } catch (error) {
        console.error(error);
      }

      return new Response(null, {
        status: 200,
      });
    }

    return new Response(null, {
      status: 404,
    });
  },
} satisfies ExportedHandler;
