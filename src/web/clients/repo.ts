import type { DeleteTimezone } from "../../app/operations/unset_timezone_operation";
import type { GetTimezone } from "../../app/operations/get_timezone_operation";
import type { SaveTimezone } from "../../app/operations/save_timezone_operation";
import type { Timezone } from "../../app/operations";

import { env } from "cloudflare:workers";

export class Repo implements GetTimezone, DeleteTimezone, SaveTimezone {
  async deleteTimezone(userID: string): Promise<void> {
    const key = getKey(userID);

    await env.KV.delete(key);
  }

  async getTimezone(userID: string): Promise<Timezone | null> {
    const key = getKey(userID);
    const timezoneID = await env.KV.get(key);

    return timezoneID ? { id: timezoneID } : null;
  }

  async saveTimezone(userID: string, timezone: Timezone): Promise<void> {
    const key = getKey(userID);

    await env.KV.put(key, timezone.id);
  }
}

function getKey(userID: string): string {
  return `kronika:telegram:user:${userID}:timezone`;
}
