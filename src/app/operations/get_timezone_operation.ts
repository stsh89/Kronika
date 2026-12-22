class Timezone {
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

interface GetTimezone {
  getTimezone: (accessKey: string) => Timezone;
}

class GetTimezoneOperation {
  repo: GetTimezone;

  constructor(repo: GetTimezone) {
    this.repo = repo;
  }
}
