import type { SendHTML, GetTimezone } from "../operations";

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

    const now = Temporal.Now.zonedDateTimeISO(timezone.id);
    const time = Temporal.ZonedDateTime.from({
      year: now.year,
      month: now.month,
      day: now.day,
      hour,
      minute: minutes,
      timeZone: timezone.id,
    });

    const unix = time.epochMilliseconds / 1000;
    const label = time.toPlainTime().toString({ smallestUnit: "minute" });

    await this.chat.sendHTML(
      chatID,
      `<tg-time unix="${unix}" format="t">--</tg-time> Local time\n${label} ${time.timeZoneId}`,
    );
  }
}
