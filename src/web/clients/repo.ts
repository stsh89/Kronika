import type { DeleteTimezone } from "../../app/operations/unset_timezone_operation";
import type { GetTimezone, Timezone } from "../../app/operations/get_timezone_operation";

import { env } from "cloudflare:workers";

export class Repo implements GetTimezone, DeleteTimezone {
  async getTimezone(userID: string): Promise<Timezone | null> {
    const key = getKey(userID);
    const timezoneID = await env.KV.get(key);

    return timezoneID ? { id: timezoneID } : null;
  }

  async deleteTimezone(userID: string): Promise<void> {
    const key = getKey(userID);

    await env.KV.delete(key);
  }
}

function getKey(userID: string): string {
  return `kronika:telegram:user:${userID}:timezone`;
}
