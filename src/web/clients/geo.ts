import type { GetTimezoneByLocation } from "../../app/operations/save_timezone_operation";
import type { Timezone } from "../../app/operations";

import { env } from "cloudflare:workers";

export class Geo implements GetTimezoneByLocation {
  async getTimezoneByLocation({
    latitude,
    longitude,
  }: {
    latitude: number;
    longitude: number;
  }): Promise<Timezone | null> {
    const params = `lat=${latitude}&lng=${longitude}&username=${env.GEO_NAMES_USERNAME}`;

    const timezone = await fetch(`https://secure.geonames.org/timezoneJSON?${params}`, {
      signal: AbortSignal.timeout(5000),
    })
      .then((response) => response.json<GeonamesTimezone>())
      .then((data) => {
        if (data && data.timezoneId) {
          return { id: data.timezoneId };
        }

        return null;
      });

    return timezone;
  }
}

interface GeonamesTimezone {
  timezoneId?: string;
}
