import type { SendHTML, GetTimezone } from "../operations";
import { DateTime } from "luxon";

export class ConvertTimeOperation {
  private repo: GetTimezone;
  private chat: SendHTML;

  constructor({ repo, chat }: { repo: GetTimezone; chat: SendHTML }) {
    this.repo = repo;
    this.chat = chat;
  }

  async execute({
    userID,
    chatID,
    hour,
    minutes,
  }: {
    userID: string;
    chatID: string;
    hour: number;
    minutes: number;
  }): Promise<void> {
    const timezone = await this.repo.getTimezone(userID);

    if (!timezone) {
      return;
    }

    const now = DateTime.local({ zone: timezone.id });
    const time = DateTime.fromObject(
      { year: now.year, month: now.month, day: now.day, hour, minute: minutes },
      { zone: timezone.id },
    );

    await this.chat.sendHTML(
      chatID,
      `<tg-time unix="${time.toUnixInteger()}" format="t">--</tg-time> Local time\n${time.toFormat("HH:mm")} ${time.zoneName}`,
    );
  }
}
