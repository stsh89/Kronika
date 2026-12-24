import type { GetTimezone, Timezone } from "../app/operations/get_timezone_operation";
import { env } from "cloudflare:workers";

export class Repo implements GetTimezone {
  async getTimezone(userID: string): Promise<Timezone | null> {
    const timezoneID = await env.KV.get(key(userID));

    return timezoneID ? { id: timezoneID } : null;
  }
}

function key(userID: string): string {
  return `kronika:telegram:user:${userID}:timezone`;
}
