import type { WebhookPayload } from "./webhook_payload";

import { GetTimezoneOperation } from "../app/operations/get_timezone_operation";
import { UnsetTimezoneOperation } from "../app/operations/unset_timezone_operation";
import { Chat } from "./clients/chat";
import { Repo } from "./clients/repo";

export class WebhookCommand {
  private command: Command;
  private repo: Repo;
  private chat: Chat;

  constructor(payload: WebhookPayload) {
    this.command = command(payload);
    this.repo = new Repo();
    this.chat = new Chat();
  }

  async execute(): Promise<void> {
    switch (this.command.type) {
      case "GetTimezoneCommand": {
        const operation = new GetTimezoneOperation({
          repo: this.repo,
          chat: this.chat,
        });

        await operation.execute({
          userID: this.command.userID,
          chatID: this.command.chatID,
        });

        break;
      }

      case "UnsetTimezoneCommand": {
        const operation = new UnsetTimezoneOperation({
          repo: this.repo,
          chat: this.chat,
        });

        await operation.execute({
          userID: this.command.userID,
          chatID: this.command.chatID,
        });

        break;
      }

      case "UnknownCommand":
        break;
    }
  }
}

type Command =
  | { type: "GetTimezoneCommand"; chatID: string; userID: string }
  | { type: "UnsetTimezoneCommand"; chatID: string; userID: string }
  | { type: "UnknownCommand" };

function command(payload: WebhookPayload): Command {
  const text = payload.message.text;

  if (/^\/get/.test(text)) {
    return {
      type: "GetTimezoneCommand",
      chatID: payload.message.chat.id,
      userID: payload.message.from.id,
    };
  }

  if (/^\/unset/.test(text)) {
    return {
      type: "UnsetTimezoneCommand",
      chatID: payload.message.chat.id,
      userID: payload.message.from.id,
    };
  }

  return { type: "UnknownCommand" };
}
