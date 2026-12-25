import type { SendText, SendHTML, SendLocationSharingRequest } from "../../app/operations";

import { env } from "cloudflare:workers";

export class Chat implements SendText, SendHTML, SendLocationSharingRequest {
  async sendText(chatID: string, text: string): Promise<void> {
    await sendMessage(chatID, text);
  }

  async sendHTML(chatID: string, html: string): Promise<void> {
    await sendMessage(chatID, html, { parse_mode: "HTML" });
  }

  async sendLocationSharingRequest(chatID: string, message: string): Promise<void> {
    await sendMessage(chatID, message, {
      reply_markup: {
        keyboard: [
          [
            {
              text: "📍 Share My Location",
              request_location: true,
            },
          ],
        ],
        resize_keyboard: true,
        one_time_keyboard: true,
      },
    });
  }
}

async function sendMessage(
  chatID: string,
  text: string,
  options: SendMessageOptions = {},
): Promise<void> {
  await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatID, text, ...options }),
    signal: AbortSignal.timeout(3000),
  });
}

interface SendMessageOptions {
  parse_mode?: "HTML";
  reply_markup?: ReplyMarkup;
}

interface ReplyMarkup {
  keyboard: [[Keyboard]];
  resize_keyboard: boolean;
  one_time_keyboard: boolean;
}

interface Keyboard {
  text: string;
  request_location: boolean;
}
