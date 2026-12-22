import type { GetTimezone, Timezone } from "../app/operations/get_timezone_operation";

export class Repo implements GetTimezone {
  async getTimezone(userID: string): Promise<Timezone | null> {
    return null;
  }
}
