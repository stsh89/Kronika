import type { SendText } from "../operations";

export interface DeleteTimezone {
  deleteTimezone: (userID: string) => Promise<void>;
}

export class UnsetTimezoneOperation {
  private repo: DeleteTimezone;
  private chat: SendText;

  constructor({ repo, chat }: { repo: DeleteTimezone; chat: SendText }) {
    this.repo = repo;
    this.chat = chat;
  }

  async execute({ userID, chatID }: { userID: string; chatID: string }): Promise<void> {
    await this.repo.deleteTimezone(userID);
    await this.chat.sendText(chatID, "Your time zone has been removed.");
  }
}
