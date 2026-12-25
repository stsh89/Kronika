export interface SendText {
  sendText: (chatID: string, text: string) => Promise<void>;
}
