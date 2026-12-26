export interface Timezone {
  id: string;
}

export interface SendText {
  sendText: (chatID: string, text: string) => Promise<void>;
}

export interface SendHTML {
  sendHTML: (chatID: string, html: string) => Promise<void>;
}

export interface SendLocationSharingRequest {
  sendLocationSharingRequest: (chatID: string, message: string) => Promise<void>;
}

export interface GetTimezone {
  getTimezone: (userID: string) => Promise<Timezone | null>;
}
