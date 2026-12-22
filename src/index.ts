import { Webhook } from "./web/webhook";
import { env } from "cloudflare:workers";

export default {
  async fetch(request: Request, _env, ctx: ExecutionContext): Promise<Response> {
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

    return new Response(`Hello ${env.WORLD}!`, {
      status: 200,
    });
  },
} satisfies ExportedHandler;
