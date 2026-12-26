export interface WebhookPayload {
  message?: Message;
}

interface Message {
  from?: User;
  chat: Chat;
  text?: string;
  location?: Location;
}

interface Location {
  latitude: number;
  longitude: number;
}

interface User {
  id: string;
}

interface Chat {
  id: string;
  type: string;
}
