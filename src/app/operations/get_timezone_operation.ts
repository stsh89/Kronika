export interface Timezone {
  id: string;
}

export interface GetTimezone {
  getTimezone: (userID: string) => Promise<Timezone | null>;
}

export interface SendText {
  sendText: (chatID: string, text: string) => Promise<void>;
}

export class GetTimezoneOperation {
  repo: GetTimezone;
  chat: SendText;

  constructor({ repo, chat }: { repo: GetTimezone; chat: SendText }) {
    this.repo = repo;
    this.chat = chat;
  }

  async execute({ userID, chatID }: { userID: string; chatID: string }): Promise<void> {
    const timezone = await this.repo.getTimezone(userID);

    if (timezone) {
      await this.chat.sendText(chatID, `Your time zone is set to ${timezone.id}.`);
    } else {
      await this.chat.sendText(chatID, "You haven't set a time zone yet. Use /set to set it.");
    }
  }
}
