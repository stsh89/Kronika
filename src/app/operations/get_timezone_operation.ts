export interface Timezone {
  id: string;
}

export interface GetTimezone {
  getTimezone: (userID: string) => Promise<Timezone | null>;
}

export class GetTimezoneOperation {
  repo: GetTimezone;

  constructor(repo: GetTimezone) {
    this.repo = repo;
  }

  async execute(userID: string): Promise<void> {
    const timezone = await this.repo.getTimezone(userID);

    console.log(timezone);
  }
}
