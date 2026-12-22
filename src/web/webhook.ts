import { GetTimezoneOperation } from "../app/operations/get_timezone_operation";
import { Repo } from "../clients/repo";

export class Webhook {
  private payload: Payload;

  private constructor(payload: Payload) {
    this.payload = payload;
  }

  async handle() {
    const command = this.buildCommand();

    switch (command) {
      case Command.GetTimezoneCommand: {
        const repo = new Repo();
        const operation = new GetTimezoneOperation(repo);

        await operation.execute(this.payload.message.from.id);

        break;
      }

      case Command.Missing:
        break;
    }
  }

  static async fromRequest(request: Request): Promise<Webhook> {
    const payload = await request.json<Payload>();
    return new Webhook(payload);
  }

  private buildCommand(): Command {
    const text = this.payload.message.text;

    if (/get/.test(text)) {
      return Command.GetTimezoneCommand;
    }

    return Command.Missing;
  }
}

enum Command {
  GetTimezoneCommand,
  Missing,
}

interface Payload {
  message: Message;
}

interface Message {
  from: User;
  chat: Chat;
  text: string;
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
