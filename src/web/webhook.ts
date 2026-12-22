export interface Payload {
  message: Message;
}

interface Message {
  from: From;
}

interface From {
  id: string;
}

export class Webhook {
  private payload: Payload;

  constructor(payload: Payload) {
    this.payload = payload;
  }

  async handle() {
    console.log(this.payload);
  }
}
