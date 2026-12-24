import type { SendText } from "../app/operations/get_timezone_operation";
import { env } from "cloudflare:workers";

export class Chat implements SendText {
  async sendText(chatID: string, text: string): Promise<void> {
    await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatID, text }),
      signal: AbortSignal.timeout(3000),
    });
  }
}
