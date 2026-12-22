class Timezone {
  name: string;
}

interface GetTimezone {
  getTimezone: (accessKey) => Timezone;
}

class GetTimezoneOperation {
  repo: GetTimezone;

  constructor(repo: GetTimezone) {
    this.repo = repo;
  }
}
