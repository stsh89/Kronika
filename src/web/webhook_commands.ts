import type { WebhookPayload } from "./webhook_payload";
import type { TimezoneInput } from "../app/operations/save_timezone_operation";

import { ConvertTimeOperation } from "../app/operations/convert_time_operation";
import { GetTimezoneOperation } from "../app/operations/get_timezone_operation";
import { SaveTimezoneOperation } from "../app/operations/save_timezone_operation";
import { UnsetTimezoneOperation } from "../app/operations/unset_timezone_operation";
import { Chat } from "./clients/chat";
import { Repo } from "./clients/repo";
import { Geo } from "./clients/geo";

export class WebhookCommand {
  private command: Command;
  private repo: Repo;
  private chat: Chat;
  private geo: Geo;

  constructor(payload: WebhookPayload) {
    this.command = command(payload);
    this.repo = new Repo();
    this.chat = new Chat();
    this.geo = new Geo();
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

      case "SetTimezoneCommand": {
        const operation = new SaveTimezoneOperation({
          repo: this.repo,
          chat: this.chat,
          geo: this.geo,
        });

        await operation.execute({
          userID: this.command.userID,
          chatID: this.command.chatID,
          chatType: this.command.chatType,
          input: this.command.input,
        });

        break;
      }

      case "ConvertTimeCommand": {
        const operation = new ConvertTimeOperation({
          repo: this.repo,
          chat: this.chat,
        });

        await operation.execute({
          userID: this.command.userID,
          chatID: this.command.chatID,
          hour: this.command.hour,
          minutes: this.command.minutes,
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
  | {
      type: "SetTimezoneCommand";
      chatID: string;
      userID: string;
      chatType: string;
      input: TimezoneInput;
    }
  | {
      type: "ConvertTimeCommand";
      chatID: string;
      userID: string;
      hour: number;
      minutes: number;
    }
  | { type: "UnknownCommand" };

function command(payload: WebhookPayload): Command {
  if (!payload.message) {
    return { type: "UnknownCommand" };
  }

  if (!payload.message.from) {
    return { type: "UnknownCommand" };
  }

  if (payload.message.location) {
    return {
      type: "SetTimezoneCommand",
      chatID: payload.message.chat.id,
      userID: payload.message.from.id,
      chatType: payload.message.chat.type,
      input: {
        type: "Location",
        latitude: payload.message.location.latitude,
        longitude: payload.message.location.longitude,
      },
    };
  }

  if (!payload.message.text) {
    return { type: "UnknownCommand" };
  }

  const text = payload.message.text.trim();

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

  if (/^\/set/.test(text)) {
    return {
      type: "SetTimezoneCommand",
      chatID: payload.message.chat.id,
      userID: payload.message.from.id,
      chatType: payload.message.chat.type,
      input: { type: "TimezoneID", timezoneID: text.split(/\s+/)[1] },
    };
  }

  const time_match = text.match(/(\d{1,2}:\d{2})/);

  if (time_match) {
    const time = tryParseTime(time_match[1]);

    if (!time) {
      return { type: "UnknownCommand" };
    }

    return {
      type: "ConvertTimeCommand",
      chatID: payload.message.chat.id,
      userID: payload.message.from.id,
      hour: time.hour,
      minutes: time.minute,
    };
  }

  return { type: "UnknownCommand" };
}

function tryParseTime(time_str: string): Temporal.PlainTime | null {
  try {
    return Temporal.PlainTime.from(time_str.padStart(5, "0"));
  } catch {
    return null;
  }
}
