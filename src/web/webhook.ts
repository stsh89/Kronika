import { WebhookCommand } from "./webhook_commands";
import type { WebhookPayload } from "./webhook_payload";
import { env } from "cloudflare:workers";

const secretToken = getSecretToken();

export class Webhook {
  private payload: WebhookPayload;

  private constructor(payload: WebhookPayload) {
    this.payload = payload;
  }

  async handle(): Promise<void> {
    const command = new WebhookCommand(this.payload);

    await command.execute();
  }

  static async fromRequest(request: Request): Promise<Webhook | null> {
    authenticateRequest(request.headers);

    const payload = await request.json<WebhookPayload>();

    if (!payload.message || !payload.message.from) {
      return null;
    }

    return new Webhook(payload);
  }
}

function getSecretToken(): string {
  const token = env.TELEGRAM_WEBHOOK_SECRET_TOKEN;

  if (!token) {
    throw new Error(
      "Webhook configuration error: TELEGRAM_WEBHOOK_SECRET_TOKEN environment variable is not set",
    );
  }

  return token;
}

function authenticateRequest(headers: Headers): void {
  const tokenFromHeader = headers.get("x-telegram-bot-api-secret-token");

  if (secretToken !== tokenFromHeader) {
    throw new Error("Unauthenticated webhook request");
  }
}
