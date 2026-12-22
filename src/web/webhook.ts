import { GetTimezoneOperation } from "../app/operations/get_timezone_operation";
import { Repo } from "../clients/repo";
import { env } from "cloudflare:workers";

const webhookEnv = {
  TELEGRAM_WEBHOOK_SECRET_TOKEN: env.TELEGRAM_WEBHOOK_SECRET_TOKEN,
  TELEGRAM_BOT_TOKEN: env.TELEGRAM_BOT_TOKEN,
  GEO_NAMES_USERNAME: env.GEO_NAMES_USERNAME,
};

export class Webhook {
  private payload: Payload;

  private constructor(payload: Payload) {
    this.payload = payload;
  }

  async handle() {
    const command = this.buildCommand();

    switch (command) {
      case Command.GetTimezoneCommand: {
        const operation = new GetTimezoneOperation({
          repo: this.repo(),
        });

        await operation.execute(this.userID());

        break;
      }

      case Command.Missing:
        break;
    }
  }

  static async fromRequest(request: Request): Promise<Webhook> {
    const got = request.headers.get("x-telegram-bot-api-secret-token");
    const want = webhookEnv.TELEGRAM_WEBHOOK_SECRET_TOKEN;

    if (!want) {
      throw new Error(
        "Webhook configuration error: TELEGRAM_WEBHOOK_SECRET_TOKEN environment variable is not set",
      );
    }

    if (got !== want) {
      throw new Error("Unauthenticated webhook request");
    }

    const payload = await request.json<Payload>();

    return new Webhook(payload);
  }

  private buildCommand(): Command {
    const text = this.payload.message.text;

    if (/get/.test(text)) {
      return Command.GetTimezoneCommand;
    }

    return Command.Missing;
  }

  private userID(): string {
    return this.payload.message.from.id;
  }

  private repo(): Repo {
    return new Repo();
  }
}

enum Command {
  GetTimezoneCommand,
  Missing,
}

interface Payload {
  message: Message;
}

interface Message {
  from: User;
  chat: Chat;
  text: string;
  location?: Location;
}

interface Location {
  latitude: number;
  longitude: number;
}

interface User {
  id: string;
}

interface Chat {
  id: string;
  type: string;
}
