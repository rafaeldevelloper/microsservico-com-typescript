import { randomUUID } from 'crypto';

export class User {
  public id: string;

  constructor(
    public name: string,
    public email: string
  ) {
    this.id = randomUUID();
  }
}