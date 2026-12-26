import type { Timezone, SendText, SendHTML, SendLocationSharingRequest } from "../operations";
import { rawTimeZones } from "@vvo/tzdb";

export type TimezoneInput =
  | { type: "TimezoneID"; timezoneID: string }
  | { type: "Location"; latitude: number; longitude: number };

export interface GetTimezoneByLocation {
  getTimezoneByLocation: (attrs: {
    latitude: number;
    longitude: number;
  }) => Promise<Timezone | null>;
}

export interface SaveTimezone {
  saveTimezone: (userID: string, timezone: Timezone) => Promise<void>;
}

export class SaveTimezoneOperation {
  private repo: SaveTimezone;
  private chat: SendText & SendHTML & SendLocationSharingRequest;
  private geo: GetTimezoneByLocation;

  constructor({
    repo,
    chat,
    geo,
  }: {
    repo: SaveTimezone;
    chat: SendText & SendHTML & SendLocationSharingRequest;
    geo: GetTimezoneByLocation;
  }) {
    this.repo = repo;
    this.chat = chat;
    this.geo = geo;
  }

  async execute({
    userID,
    chatID,
    chatType,
    input,
  }: {
    userID: string;
    chatID: string;
    chatType: string;
    input: TimezoneInput;
  }): Promise<void> {
    switch (input.type) {
      case "Location": {
        const timezone = await this.geo.getTimezoneByLocation({
          latitude: input.latitude,
          longitude: input.longitude,
        });

        if (timezone) {
          await this.saveTimezone({ userID, chatID, timezone });
        } else {
          await this.chat.sendText(chatID, "Could not find time zone based on your location.");
        }

        break;
      }
      case "TimezoneID": {
        if (!input.timezoneID && chatType === "private") {
          await this.sendLocationSharingMessage(chatID);

          break;
        }

        if (!input.timezoneID) {
          await this.sendHelpMessage(chatID);

          break;
        }

        await this.saveTimezone({ userID, chatID, timezone: { id: input.timezoneID } });

        break;
      }
    }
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

  private async saveTimezone({
    userID,
    chatID,
    timezone,
  }: {
    userID: string;
    chatID: string;
    timezone: Timezone;
  }): Promise<void> {
    if (isValidTimezone(timezone)) {
      await this.repo.saveTimezone(userID, timezone);
      await this.chat.sendText(chatID, `Your time zone has been set to ${timezone.id}.`);
    } else {
      await this.chat.sendText(
        chatID,
        `Invalid time zone identifier: ${timezone.id}. Please provide a valid time zone.`,
      );
    }
  }
}

const validTimezones = new Set(rawTimeZones.map(({ name }) => name));

function isValidTimezone(timezone: Timezone): boolean {
  return validTimezones.has(timezone.id);
}
