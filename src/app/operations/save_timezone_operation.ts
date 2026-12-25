import type { Timezone, SendText, SendHTML, SendLocationSharingRequest } from "../operations";
import { rawTimeZones } from "@vvo/tzdb";

export interface SaveTimezone {
  saveTimezone: (userID: string, timezone: Timezone) => Promise<void>;
}

export class SaveTimezoneOperation {
  repo: SaveTimezone;
  chat: SendText & SendHTML & SendLocationSharingRequest;

  constructor({
    repo,
    chat,
  }: {
    repo: SaveTimezone;
    chat: SendText & SendHTML & SendLocationSharingRequest;
  }) {
    this.repo = repo;
    this.chat = chat;
  }

  async execute({
    userID,
    chatID,
    chatType,
    timezoneID,
  }: {
    userID: string;
    chatID: string;
    chatType: string;
    timezoneID?: string;
  }): Promise<void> {
    if (!timezoneID && chatType === "private") {
      await this.sendLocationSharingMessage(chatID);

      return;
    }

    if (!timezoneID) {
      await this.sendHelpMessage(chatID);

      return;
    }

    const timezone = { id: timezoneID };

    if (!isValidTimezone(timezone)) {
      await this.chat.sendText(
        chatID,
        `Invalid time zone identifier: ${timezone.id}. Please provide a valid time zone.`,
      );

      return;
    }

    await this.repo.saveTimezone(userID, timezone);
    await this.chat.sendText(chatID, `Your time zone has been set to ${timezone.id}.`);
  }

  private async sendLocationSharingMessage(chatID: string): Promise<void> {
    await this.chat.sendLocationSharingRequest(
      chatID,
      "Please share your location. I will try to determine your time zone.",
    );
  }

  private async sendHelpMessage(chatID: string): Promise<void> {
    await this.chat.sendHTML(
      chatID,
      "Please provide a time zone identifier " +
        "(e.g., /set Europe/London). " +
        "Alternatively, you can use the /set command " +
        'in our <a href="https://t.me/KronikaFembot">private chat</a>, ' +
        "and I'll try to automatically detect your time zone based on your location.",
    );
  }
}

const validTimezones = new Set(rawTimeZones.map(({ name }) => name));

function isValidTimezone(timezone: Timezone): boolean {
  return validTimezones.has(timezone.id);
}
