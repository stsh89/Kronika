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

  private constructor(payload: Payload) {
    this.payload = payload;
  }

  async handle() {
    console.log(this.payload);
  }

  static async fromRequest(request: Request): Promise<Webhook> {
    const payload = await request.json<Payload>();
    return new Webhook(payload);
  }
}
